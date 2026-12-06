import { expect, test } from '@playwright/test';
import { openLanding, PREVIEW_IFRAME_SELECTOR, startNewProjectFromLanding } from './helpers';

const VIEWPORTS = [
  { name: 'small-mobile', width: 320, height: 568 },
  { name: 'mobile', width: 390, height: 844 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'compact-laptop', width: 1024, height: 768 },
  { name: 'macbook-1280x720', width: 1280, height: 720 },
  { name: 'macbook-1440x900', width: 1440, height: 900 },
];

test.describe('Cross-device responsiveness and visibility', () => {
  for (const vp of VIEWPORTS) {
    test(`${vp.name} (${vp.width}x${vp.height}): header, anatomy, and wizard stay within viewport with visible content`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await openLanding(page);

      // Primary hero CTA must remain visible and within the viewport at every device size.
      await expect(page.getByRole('button', { name: 'Start designing' })).toBeVisible();

      if (vp.width >= 768) {
        await expect(page.getByRole('button', { name: 'Overview' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Projects' })).toBeVisible();
      }

      if (vp.width >= 1024) {
        const headerRightOverflow = await page.evaluate(() => {
          const vw = window.innerWidth;
          const header = document.querySelector('header');
          if (!header) return ['missing header'];
          const bad: string[] = [];
          header.querySelectorAll('button, a').forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.width > 0 && r.height > 0 && r.right > vw + 1) {
              bad.push(`${el.textContent?.trim() || el.getAttribute('aria-label') || 'button'} (${Math.round(r.right)} > ${vw})`);
            }
          });
          return bad;
        });
        expect(headerRightOverflow).toEqual([]);
      }

      // Live Render showcase preview iframe must remain visible when scrolled into view.
      const liveRender = page.locator('#live-render');
      await liveRender.scrollIntoViewIfNeeded();
      await expect(liveRender.locator('iframe[title="Live website preview"]')).toBeVisible();

      // Anatomy section: on stacked viewports (< 1024px), all 4 pillar specimens must be visible (opacity: 1).
      const anatomy = page.locator('#anatomy');
      await anatomy.scrollIntoViewIfNeeded();
      if (vp.width < 1024) {
        const hiddenSpecimens = await anatomy.evaluate((el) => {
          const list: number[] = [];
          el.querySelectorAll('.dss-accordion-panel .dss-specimen').forEach((spec, idx) => {
            if (getComputedStyle(spec).opacity === '0') list.push(idx + 1);
          });
          return list;
        });
        expect(hiddenSpecimens).toEqual([]);
      }

      // Enter Wizard and verify layout & header fit cleanly.
      await startNewProjectFromLanding(page);

      if (vp.width >= 1280) {
        const wizardHeaderOverflow = await page.evaluate(() => {
          const vw = window.innerWidth;
          const header = document.querySelector('header');
          if (!header) return ['missing header'];
          const bad: string[] = [];
          header.querySelectorAll('button, a').forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.width > 0 && r.height > 0 && r.right > vw + 1) {
              bad.push(`${el.textContent?.trim() || el.getAttribute('aria-label') || 'button'} (${Math.round(r.right)} > ${vw})`);
            }
          });
          return bad;
        });
        expect(wizardHeaderOverflow).toEqual([]);
      }

      // On MacBook / Desktop (>= 1024px), split workbench panes stay locked within viewport height.
      if (vp.width >= 1024) {
        const iframe = page.locator(PREVIEW_IFRAME_SELECTOR);
        await expect(iframe).toBeVisible();
        const paneHeight = await page.evaluate(() => {
          const aside = document.querySelector('main aside');
          return aside ? Math.round(aside.getBoundingClientRect().height) : 0;
        });
        expect(paneHeight).toBeGreaterThan(250);
        expect(paneHeight).toBeLessThanOrEqual(vp.height);
      }

      const horizontalOverflow = await page.evaluate(() => {
        const doc = document.documentElement;
        return Math.max(doc.scrollWidth, document.body.scrollWidth) - doc.clientWidth;
      });
      expect(horizontalOverflow).toBeLessThanOrEqual(1);
    });
  }
});
