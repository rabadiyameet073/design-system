import React, { useEffect, useState, useRef } from 'react';
import { DesignTokens, CategoryId } from '../tokens/types';
import { DEFAULT_DESIGN_TOKENS } from '../tokens/defaultTokens';
import { applyTokens } from './tokens/applyTokens';
import { TEMPLATE_REGISTRY } from './templates';
import { getGenreById, GENRE_CONFIGS } from './genres';
import { resolveGenreContent } from './genres/genreContent';
import { auditSemanticContrast } from '../tokens/contrastEngine';
import { localizeGenreContent, getScriptMeta } from './i18n/localizeContent';
import { Globe } from 'lucide-react';

export const PreviewFrame: React.FC = () => {
  const [tokens, setTokens] = useState<DesignTokens>(DEFAULT_DESIGN_TOKENS);
  const [genreId, setGenreId] = useState<string>('');
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [projectMeta, setProjectMeta] = useState<any>({});
  const [isReady, setIsReady] = useState(false);

  const tokensRef = useRef<DesignTokens>(DEFAULT_DESIGN_TOKENS);
  const modeRef = useRef<'light' | 'dark'>('light');
  const tokensRafRef = useRef<number | null>(null);

  // Apply initial tokens on load
  useEffect(() => {
    applyTokens(tokensRef.current, modeRef.current);
    setIsReady(true);

    // Notify parent studio window that iframe is ready
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'READY' }, window.location.origin);
    }

    return () => {
      if (tokensRafRef.current !== null) {
        cancelAnimationFrame(tokensRafRef.current);
      }
    };
  }, []);

  // Handle incoming postMessages from studio
  useEffect(() => {
    const postAuditResult = (targetTokens: DesignTokens, targetMode: 'light' | 'dark') => {
      const semantic =
        targetTokens.color?.semantic?.[targetMode] || targetTokens.color?.semantic?.light;
      if (semantic && window.parent && window.parent !== window) {
        const audit = auditSemanticContrast(semantic);
        window.parent.postMessage(
          {
            type: 'A11Y_RESULT',
            pass: audit.passCount,
            fail: audit.failCount,
            issues: audit.issues
          },
          window.location.origin
        );
      }
    };

    const handleMessage = (event: MessageEvent) => {
      // Validate origin: accept same-origin
      if (event.origin !== window.location.origin) {
        return;
      }

      const data = event.data;
      if (!data || typeof data !== 'object') return;

      switch (data.type) {
        case 'INIT': {
          if (data.genreId) setGenreId(data.genreId);
          if (data.project) setProjectMeta(data.project);
          const activeMode: 'light' | 'dark' =
            data.mode === 'dark' ? 'dark' : data.mode === 'light' ? 'light' : modeRef.current;
          if (data.mode === 'dark' || data.mode === 'light') {
            modeRef.current = activeMode;
            setMode(activeMode);
          }
          if (data.tokens) {
            tokensRef.current = data.tokens;
            setTokens(data.tokens);
            if (data.tokens.meta?.activeScript) {
              setActiveScriptOverride(null);
            }
            applyTokens(data.tokens, activeMode);
            postAuditResult(data.tokens, activeMode);
          }
          break;
        }

        case 'TOKENS': {
          if (data.project) {
            setProjectMeta(data.project);
          }
          const incomingMode: 'light' | 'dark' =
            data.mode === 'dark' ? 'dark' : data.mode === 'light' ? 'light' : modeRef.current;
          if (data.mode === 'dark' || data.mode === 'light') {
            modeRef.current = incomingMode;
            setMode(incomingMode);
          }
          if (data.tokens) {
            tokensRef.current = data.tokens;
            setTokens(data.tokens);
            if (data.tokens.meta?.activeScript) {
              setActiveScriptOverride(null);
            }
            const nextGenre = data.genreId || data.tokens.meta?.genreId;
            if (nextGenre) {
              setGenreId(nextGenre);
            }
            if (tokensRafRef.current !== null) {
              cancelAnimationFrame(tokensRafRef.current);
            }
            tokensRafRef.current = requestAnimationFrame(() => {
              applyTokens(data.tokens, modeRef.current);
              tokensRafRef.current = null;
            });
            postAuditResult(data.tokens, incomingMode);
          }
          break;
        }

        case 'MODE': {
          const nextMode: 'light' | 'dark' = data.mode === 'dark' ? 'dark' : 'light';
          modeRef.current = nextMode;
          setMode(nextMode);
          if (tokensRafRef.current !== null) {
            cancelAnimationFrame(tokensRafRef.current);
            tokensRafRef.current = null;
          }
          applyTokens(tokensRef.current, nextMode);
          postAuditResult(tokensRef.current, nextMode);
          break;
        }

        case 'SCROLL_TO': {
          if (data.sectionId) {
            let el = document.getElementById(data.sectionId);
            if (!el) {
              const aliases: Record<string, string> = {
                'components': 'components-showcase',
                'components-showcase': 'components-showcase',
                'type': 'type-specimen',
                'type-specimen': 'type-specimen',
                'pricing': 'pricing',
                'pricing-table': 'pricing',
                'features': 'features',
                'feature-grid': 'features',
                'products': 'products',
                'product-grid': 'products',
                'booking': 'booking',
                'booking-widget': 'booking',
                'courses': 'courses',
                'course-cards': 'courses',
                'projects': 'projects',
                'project-grid': 'projects',
                'gallery': 'gallery',
                'hero': 'hero'
              };
              const resolved = aliases[data.sectionId];
              if (resolved) el = document.getElementById(resolved);
            }
            if (!el && data.sectionId !== 'hero') {
              el = document.getElementById('hero');
            }
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }
          break;
        }

        default:
          break;
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // 1. Determine active genre ID candidate from most explicit current inputs
  const genreCandidate = (
    projectMeta.websiteType?.id ||
    genreId ||
    tokens.meta?.genreId ||
    ''
  ).toString().trim();

  const candidateGenreObj = genreCandidate ? getGenreById(genreCandidate) : null;

  // 2. Determine active category candidate: projectMeta category/websiteType take top priority
  const rawCatCandidate = (
    projectMeta.category ||
    projectMeta.websiteType?.category ||
    (candidateGenreObj?.category) ||
    tokens.meta?.category ||
    genreCandidate ||
    ''
  ).toString().toLowerCase().trim();

  let matchedCategory: CategoryId | null = null;
  if (rawCatCandidate in TEMPLATE_REGISTRY) {
    matchedCategory = rawCatCandidate as CategoryId;
  } else if (candidateGenreObj && candidateGenreObj.category in TEMPLATE_REGISTRY) {
    matchedCategory = candidateGenreObj.category;
  } else {
    for (const catKey of Object.keys(TEMPLATE_REGISTRY) as CategoryId[]) {
      if (rawCatCandidate.includes(catKey)) {
        matchedCategory = catKey;
        break;
      }
    }
  }

  // 3. Resolve Genre (ensuring genre belongs to matched category if matchedCategory exists)
  const resolvedGenreId = (
    (candidateGenreObj && (!matchedCategory || candidateGenreObj.category === matchedCategory) ? candidateGenreObj.id : '') ||
    (matchedCategory ? Object.values(GENRE_CONFIGS).find(g => g.category === matchedCategory)?.id : '') ||
    'ceramics-atelier'
  );

  const genre = getGenreById(resolvedGenreId);
  const canonicalGenreId = genre.id;
  const category: CategoryId = matchedCategory || genre.category || 'commerce';
  const TemplateComponent = TEMPLATE_REGISTRY[category] || TEMPLATE_REGISTRY.commerce;

  // 3. Resolve genre content. Explicit project metadata wins over genre defaults.
  //    Every genre (not just its category) now contributes brand, copy and items.
  const isSampleCeramicsName = (n?: string) =>
    n === 'Ceramics Atelier' || n === 'Komorebi Ceramics' || n === 'Komorebi Studio & Ceramics';

  const isGenericDefault = (n?: string) =>
    !n ||
    n === 'My New Website' ||
    n === 'Untitled Project' ||
    n === 'New Design System' ||
    // Preset/wizard sample residue must not override a different genre's brand.
    (isSampleCeramicsName(n) && canonicalGenreId !== 'ceramics-atelier');

  const customName =
    (!isGenericDefault(projectMeta.business?.name) ? projectMeta.business?.name : null) ||
    (!isGenericDefault(projectMeta.name) ? projectMeta.name : null) ||
    (!isGenericDefault(tokens.meta?.projectName) ? tokens.meta?.projectName : null);

  const isSamplePotteryOffering =
    projectMeta.business?.offering?.includes('Hand-thrown stoneware') ||
    projectMeta.business?.offering?.includes('tactile tea sets');

  const customHeadline = (projectMeta.business?.offering && (!isSamplePotteryOffering || canonicalGenreId === 'ceramics-atelier'))
    ? projectMeta.business.offering
    : undefined;

  const customSubtitle = (projectMeta.business?.audience && (!isSamplePotteryOffering || canonicalGenreId === 'ceramics-atelier'))
    ? `Crafted for ${projectMeta.business.audience}.`
    : undefined;

  const content = resolveGenreContent(canonicalGenreId, {
    brandName: customName || undefined,
    headline: customHeadline || undefined,
    subtitle: customSubtitle || undefined,
    badge: projectMeta.visualDirection?.archetype || projectMeta.visualDirection?.name || undefined
  });

  // Multi-script & Writing System Detection (Gujarati, Devanagari, Arabic, Cyrillic, Latin)
  const selectedScripts: string[] = tokens.meta?.scripts || ['latin'];
  const [activeScriptOverride, setActiveScriptOverride] = useState<string | null>(null);

  const activeScript = (
    activeScriptOverride ||
    tokens.meta?.activeScript ||
    selectedScripts.find(s => s.toLowerCase() !== 'latin') ||
    selectedScripts[0] ||
    'latin'
  ).toLowerCase();

  const localizedContent = localizeGenreContent(
    content,
    activeScript,
    category,
    customName
  );

  const { brandName, headline, subtitle, badge, scriptMeta } = localizedContent;
  const isRtl = scriptMeta.dir === 'rtl';

  useEffect(() => {
    document.documentElement.dir = scriptMeta.dir;
    document.documentElement.lang = scriptMeta.lang;

    // Dynamically apply native typography for non-latin scripts
    if (activeScript !== 'latin' && scriptMeta.fonts) {
      document.documentElement.style.setProperty('--font-display', `"${scriptMeta.fonts.display}", serif`);
      document.documentElement.style.setProperty('--font-heading', `"${scriptMeta.fonts.heading}", sans-serif`);
      document.documentElement.style.setProperty('--font-body', `"${scriptMeta.fonts.body}", sans-serif`);
    } else {
      document.documentElement.style.removeProperty('--font-display');
      document.documentElement.style.removeProperty('--font-heading');
      document.documentElement.style.removeProperty('--font-body');
    }

    // Ensure Google Fonts for the active script are loaded in preview iframe
    applyTokens({
      ...tokens,
      meta: {
        ...tokens.meta,
        activeScript
      }
    }, mode);
  }, [scriptMeta, activeScript, tokens, mode]);

  const effectiveComponents = {
    ...tokens.component,
    ...projectMeta.components,
    buttonStyle: projectMeta.components?.buttonStyle || tokens.component?.buttonStyle,
    cardStyle: projectMeta.components?.cardStyle || (tokens.component as any)?.cardStyle,
    enabledComponents: projectMeta.components?.enabledComponents || (tokens.component as any)?.enabledComponents
  };

  return (
    <div
      className="w-full min-h-screen overflow-x-hidden relative transition-colors duration-200"
      dir={scriptMeta.dir}
      style={{
        backgroundColor: 'var(--color-bg-default)',
        color: 'var(--color-fg-default)'
      }}
    >
      {/* Floating Language Script Switcher Pill when multi-script is configured */}
      {selectedScripts.length > 1 && (
        <aside
          aria-label="Language script switcher"
          className="fixed top-3 right-4 z-50 flex items-center gap-1.5 p-1 rounded-full bg-[var(--color-bg-elevated)]/95 border border-[var(--color-border-default)] shadow-lg backdrop-blur-md text-[11px] font-bold"
        >
          <Globe className="w-3.5 h-3.5 ml-1.5 text-[var(--color-fg-muted)]" />
          {selectedScripts.map((s) => {
            const meta = getScriptMeta(s);
            const isActive = activeScript === s.toLowerCase();
            return (
              <button
                key={s}
                type="button"
                onClick={() => setActiveScriptOverride(s.toLowerCase())}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[var(--color-action-primary)] text-[var(--color-action-primary-fg)] shadow-2xs font-bold'
                    : 'text-[var(--color-fg-muted)] hover:text-[var(--color-fg-default)]'
                }`}
              >
                {meta.nativeLabel || s}
              </button>
            );
          })}
        </aside>
      )}

      <TemplateComponent
        content={localizedContent}
        brandName={brandName}
        headline={headline}
        subtitle={subtitle}
        badge={badge}
        heroImage={localizedContent.heroImage}
        genreId={canonicalGenreId}
        components={effectiveComponents}
        buttonStyle={effectiveComponents.buttonStyle}
      />
    </div>
  );
};

export default PreviewFrame;

