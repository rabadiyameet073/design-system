import { expect, test } from '@playwright/test';
import { openLanding } from './helpers';

test.describe('Landing Live Render Showcase & Header Layout', () => {
  test('header CTAs stay within viewport at tablet width (862px)', async ({ page }) => {
    await page.setViewportSize({ width: 862, height: 760 });
    await openLanding(page);

    const createBtn = page.getByRole('button', { name: /Create (Design )?System/i });
    await expect(createBtn).toBeVisible();
    const box = await createBtn.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x + box!.width).toBeLessThanOrEqual(862);
  });

  test('Education tab aligns callout, dropdown, and preview header without clipping or mojibake', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await openLanding(page);

    const liveRender = page.locator('#live-render');
    await liveRender.scrollIntoViewIfNeeded();

    await liveRender.getByRole('button', { name: 'Education', exact: true }).click();

    // Dropdown pill and meta callout must show the same flagship brand (Praxis Systems Academy)
    await expect(liveRender.getByRole('button', { name: /Praxis Systems Academy/i })).toBeVisible();
    await expect(liveRender.getByText('Praxis Systems Academy', { exact: true }).nth(1)).toBeVisible();
    await expect(liveRender.getByText('AURELIA Research Scholar Institute')).toHaveCount(0);

    const iframe = liveRender.frameLocator('iframe[title="Live website preview"]');
    const previewHeader = iframe.locator('header').first();
    await expect(previewHeader).toContainText('Praxis Systems Academy');

    // No UTF-8 mojibake inside the Education preview
    const bodyText = await iframe.locator('body').innerText();
    expect(bodyText).not.toMatch(/Â·|â€“|â€”|â€™|â€˜|Â©/);

    // Brand text must stay strictly inside the header container (no vertical spill below border)
    const headerBox = await previewHeader.boundingBox();
    const brandSpan = previewHeader.locator('span', { hasText: 'Praxis Systems Academy' }).first();
    const brandBox = await brandSpan.boundingBox();
    expect(headerBox).not.toBeNull();
    expect(brandBox).not.toBeNull();
    expect(brandBox!.y + brandBox!.height).toBeLessThanOrEqual(headerBox!.y + headerBox!.height + 1);
  });

  test('all 8 category tabs render coherent headers without vertical overflow', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await openLanding(page);

    const liveRender = page.locator('#live-render');
    const categories = [
      { tab: 'Commerce', brand: 'Komorebi Ceramics' },
      { tab: 'Education', brand: 'Praxis Systems Academy' },
      { tab: 'SaaS', brand: 'Synapse Data Flow' },
      { tab: 'Architecture', brand: 'Aura Luxury Properties' },
      { tab: 'Finance', brand: 'Moneta API Pay' },
      { tab: 'Hospitality', brand: 'Savor & Embers Hearth' },
      { tab: 'Portfolio', brand: 'Studio Vektor' },
      { tab: 'Publishing', brand: 'The Monograph' },
    ];

    const iframe = liveRender.frameLocator('iframe[title="Live website preview"]');

    for (const { tab, brand } of categories) {
      await liveRender.getByRole('button', { name: tab, exact: true }).click();
      await expect(liveRender.getByRole('button', { name: new RegExp(brand, 'i') })).toBeVisible();

      const header = iframe.locator('header').first();
      await expect(header).toContainText(brand, { timeout: 10_000 });
      const headerBox = await header.boundingBox();
      const navOverflow = await header.evaluate((el) => {
        const children = Array.from(el.querySelectorAll('a, button, span'));
        const rect = el.getBoundingClientRect();
        return children.some((child) => {
          const cr = child.getBoundingClientRect();
          return cr.width > 0 && cr.height > 0 && cr.bottom > rect.bottom + 2;
        });
      });
      expect(headerBox).not.toBeNull();
      expect(navOverflow, `${tab} preview header overflowed vertically`).toBe(false);
    }
  });

  test('DesignSystemAnatomy scroll-travel accordion expands all 4 pillars cleanly without overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await openLanding(page);

    const anatomy = page.locator('#anatomy');
    await anatomy.evaluate((el) => el.scrollIntoView({ block: 'start', behavior: 'instant' }));

    const panels = anatomy.locator('.dss-accordion-panel');
    await expect(panels).toHaveCount(4);
    await expect(panels.nth(0)).toHaveClass(/is-active/);

    await panels.nth(1).hover();
    await expect(panels.nth(1)).toHaveClass(/is-active/);

    await panels.nth(2).hover();
    await expect(panels.nth(2)).toHaveClass(/is-active/);

    await panels.nth(3).hover();
    await expect(panels.nth(3)).toHaveClass(/is-active/);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);
  });

  test('LiveRender preview toggles cleanly between Light (white) and Dark modes across categories', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await openLanding(page);

    const liveRender = page.locator('#live-render');
    await liveRender.scrollIntoViewIfNeeded();

    // Switch to Education tab (Praxis Systems Academy)
    await liveRender.getByRole('button', { name: 'Education', exact: true }).click();
    const iframeEl = liveRender.locator('iframe[title="Live website preview"]');
    await expect(iframeEl).toBeVisible();

    const getFrame = () => page.frames().find((f) => f.url().includes('/preview-frame'))!;
    await expect
      .poll(() => getFrame()?.locator('body').innerText() ?? '')
      .toContain('Praxis Systems Academy');

    // Starts in light mode with a light background
    const lightBg = await getFrame().evaluate(() => {
      const html = document.documentElement;
      const body = document.body;
      return {
        hasDarkClass: html.classList.contains('dark'),
        bg: getComputedStyle(body).backgroundColor,
      };
    });
    expect(lightBg.hasDarkClass).toBe(false);

    // Click Dark mode button in preview toolbar
    const darkBtn = liveRender.getByRole('button', { name: 'Dark mode preview' });
    await darkBtn.click();
    await expect(darkBtn).toHaveAttribute('aria-pressed', 'true');

    // Iframe documentElement and computed body background must turn dark and stay dark
    await expect
      .poll(async () =>
        getFrame().evaluate(() => ({
          hasDarkClass: document.documentElement.classList.contains('dark'),
          dataTheme: document.documentElement.getAttribute('data-theme'),
          bg: getComputedStyle(document.body).backgroundColor,
        }))
      )
      .toMatchObject({ hasDarkClass: true, dataTheme: 'dark' });

    const darkRgb = await getFrame().evaluate(() => {
      const m = getComputedStyle(document.body).backgroundColor.match(/\d+/g) || [];
      return m.slice(0, 3).map(Number);
    });
    expect(darkRgb[0]).toBeLessThan(60);
    expect(darkRgb[1]).toBeLessThan(60);
    expect(darkRgb[2]).toBeLessThan(60);

    // Switching category while in Dark mode keeps Dark mode applied
    await liveRender.getByRole('button', { name: 'SaaS', exact: true }).click();
    await expect
      .poll(() => getFrame()?.locator('body').innerText() ?? '')
      .toContain('Synapse Data Flow');
    await page.waitForTimeout(150);
    const saasDarkClass = await getFrame().evaluate(() =>
      document.documentElement.classList.contains('dark')
    );
    expect(saasDarkClass).toBe(true);

    // Click Light mode button and confirm bright/white surface returns
    const lightBtn = liveRender.getByRole('button', { name: 'Light mode preview' });
    await lightBtn.click();
    await expect(lightBtn).toHaveAttribute('aria-pressed', 'true');
    await expect
      .poll(async () =>
        getFrame().evaluate(() => document.documentElement.classList.contains('dark'))
      )
      .toBe(false);

    const restoredLightRgb = await getFrame().evaluate(() => {
      const m = getComputedStyle(document.body).backgroundColor.match(/\d+/g) || [];
      return m.slice(0, 3).map(Number);
    });
    expect(restoredLightRgb[0]).toBeGreaterThan(200);
    expect(restoredLightRgb[1]).toBeGreaterThan(200);
    expect(restoredLightRgb[2]).toBeGreaterThan(200);
  });
});
