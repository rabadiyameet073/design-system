import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  Palette,
  Type,
  Sliders,
  Layers,
  Image as ImageIcon,
  ShieldCheck,
  Sparkles,
  Check,
  Search,
  Workflow,
  GitBranch,
  Boxes,
  FileCode2,
  FileText,
  FileJson,
  Monitor,
  Smartphone,
  Play,
  Zap,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Flag,
  TrendingUp,
  Cpu,
  LayoutGrid,
  Network,
  Compass,
  Users,
  Download,
  ShoppingBag,
  GraduationCap,
  Building2,
  Landmark,
  UtensilsCrossed,
  BookOpen
} from 'lucide-react';

import { DesignProject } from '../../types/designSystem';
import { CategoryId } from '../../tokens/types';
import { LiveWebsitePreview } from '../preview/LiveWebsitePreview';
import { ALL_SHOWCASE_PRESETS, ShowcasePreset } from '../../data/showcasePresets';
import { WIZARD_STEPS } from '../common/WizardNav';
import { importProjectFromJson } from '../../utils/storage';
import { DesignSystemAnatomy } from './DesignSystemAnatomy';
import { StudioFooter } from './StudioFooter';

interface LandingPageProps {
  onStartNew: () => void;
  onExploreSample: (project: DesignProject) => void;
  onImportProject?: (project: DesignProject) => void;
  onOpenLegal?: (tab: 'privacy' | 'terms') => void;
}

/* ------------------------------------------------------------------ */
/*  Content model                                                      */
/* ------------------------------------------------------------------ */

const DECISIONS = [
  {
    id: 'colour',
    label: 'Colour',
    icon: Palette,
    accent: 'from-rose-500/10 to-amber-500/10 text-rose-600 border-rose-200/60',
    iconColor: 'text-rose-600',
    title: '14 curated palettes',
    badge: '50 to 900 ramps',
  },
  {
    id: 'type',
    label: 'Type',
    icon: Type,
    accent: 'from-blue-500/10 to-indigo-500/10 text-indigo-600 border-indigo-200/60',
    iconColor: 'text-indigo-600',
    title: '14 modular pairings',
    badge: 'modular scale',
  },
  {
    id: 'spacing',
    label: 'Spacing',
    icon: Sliders,
    accent: 'from-emerald-500/10 to-teal-500/10 text-teal-600 border-teal-200/60',
    iconColor: 'text-teal-600',
    title: '8pt rhythmic grid',
    badge: 'density · radius',
  },
  {
    id: 'components',
    label: 'Components',
    icon: Layers,
    accent: 'from-purple-500/10 to-violet-500/10 text-purple-600 border-purple-200/60',
    iconColor: 'text-purple-600',
    title: 'Production UI kit',
    badge: 'buttons · cards · nav',
  },
  {
    id: 'imagery',
    label: 'Imagery',
    icon: ImageIcon,
    accent: 'from-amber-500/10 to-orange-500/10 text-amber-600 border-amber-200/60',
    iconColor: 'text-amber-600',
    title: 'Art direction rules',
    badge: 'ratios · filters',
  },
  {
    id: 'accessibility',
    label: 'Accessibility',
    icon: ShieldCheck,
    accent: 'from-emerald-500/10 to-green-500/10 text-emerald-600 border-emerald-200/60',
    iconColor: 'text-emerald-600',
    title: 'WCAG 2.2 AA verified',
    badge: 'dark mode audit',
  },
];



const DELIVERABLES = [
  {
    id: 'pdf-spec',
    numStr: '01',
    kicker: 'PDF · 4 pages',
    title: 'Design System Specification',
    category: 'Specification',
    detail: '4 Pages · WCAG 2.2 AA Audit',
    year: '2025',
    format: 'PDF Vector Document',
    body: 'A typeset document with exact hex values, shade ramps, the type hierarchy, spacing rules and a WCAG AA contrast audit.',
    badge: 'Standard Handoff',
    specimens: ['Color Ramps & Contrast', 'Typography Scale Ratio', 'Border Radii & Shadows', 'Spacing 4px Baseline'],
  },
  {
    id: 'png-board',
    numStr: '02',
    kicker: 'PNG · 1600 x 1000',
    title: 'Visual Design Board',
    category: 'Visual Board',
    detail: '1600 × 1000 High-Res',
    year: '2025',
    format: 'PNG High-Res Board',
    body: 'A single shareable board with your palette, type pairing and every button and card state side by side.',
    badge: 'Figma & Pitch Ready',
    specimens: ['Light / Dark Switcher', 'Component Sandbox States', 'Interactive Hover States', 'Hero Layout Specimens'],
  },
  {
    id: 'ai-prompt',
    numStr: '03',
    kicker: 'Markdown',
    title: 'AI Website-Builder Prompt',
    category: 'AI System Prompt',
    detail: 'Cursor · Claude · v0 · ChatGPT',
    year: '2025',
    format: 'Markdown Prompt File',
    body: 'A system prompt for Claude, ChatGPT, Cursor or v0 that holds the build to your tokens instead of inventing new styles.',
    badge: 'LLM Orchestration',
    specimens: ['Token Strictness Guardrails', 'Component Hierarchy', 'Context Window Injection', 'Deterministic Theming'],
  },
  {
    id: 'tokens-pkg',
    numStr: '04',
    kicker: 'ZIP · 13 formats',
    title: 'Developer Token Package',
    category: 'Token Package',
    detail: 'DTCG + CSS + Tailwind + TS + Figma',
    year: '2025',
    format: 'Multi-Format Token ZIP',
    body: 'W3C DTCG JSON design tokens, CSS custom properties, Tailwind v3/v4 configs, Figma Variables, and TypeScript constants.',
    badge: 'Developer Handoff',
    specimens: ['tokens.json (Design Tokens)', 'theme.css (Tailwind)', 'tokens.scss & CSS vars', 'tokens.ts (Typed Constants)'],
  },
  {
    id: 'vite-starter',
    numStr: '05',
    kicker: 'ZIP · Full Starter Kit',
    title: 'Website Starter Kit',
    category: 'UI & Code Starter',
    detail: 'Components · Styles · Fonts',
    year: '2025',
    format: 'Production Starter ZIP',
    body: 'A complete starter bundle with all 13 token formats, self-hosted fonts CSS, accessible UI components (Button, Card, Input, Badge), and a contrast verification report.',
    badge: 'Ready to Launch',
    specimens: ['All 13 Token Formats', 'Accessible UI Components', 'Self-Hosted Fonts CSS', 'Contrast Audit Report'],
  },
];

/* ------------------------------------------------------------------ */
/*  Motion helper                                                      */
/* ------------------------------------------------------------------ */

const Reveal: React.FC<{ children: React.ReactNode; className?: string; delay?: number; reduceMotion?: boolean }> = ({
  children,
  className,
  delay = 0,
  reduceMotion = false,
}) => {
  if (reduceMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/*  Landing page                                                       */
/* ------------------------------------------------------------------ */

export interface CategoryTabItem {
  id: CategoryId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  flagshipId: string;
  brand: string;
  tagline: string;
  description: string;
}

export const CATEGORY_TABS: CategoryTabItem[] = [
  {
    id: 'commerce',
    label: 'Commerce',
    icon: ShoppingBag,
    flagshipId: 'ecommerce',
    brand: 'Komorebi Ceramics',
    tagline: 'Hand-thrown stoneware & tactile pottery',
    description: 'Dynamic shopping cart, lookbooks, tactile merchandise matrices, and responsive checkout.'
  },
  {
    id: 'education',
    label: 'Education',
    icon: GraduationCap,
    flagshipId: 'education-platform',
    brand: 'Praxis Systems Academy',
    tagline: 'Cohort-based systems engineering & distributed architecture',
    description: 'Curriculum disciplines, research fellowship tracks, faculty directory, and admissions FAQ.'
  },
  {
    id: 'saas',
    label: 'SaaS',
    icon: Cpu,
    flagshipId: 'saas-product',
    brand: 'Synapse Data Flow',
    tagline: 'Zero-downtime telemetry & schema pipelines',
    description: 'Interactive code telemetry, real-time metrics row, API documentation tabs, and pricing tiers.'
  },
  {
    id: 'architecture',
    label: 'Architecture',
    icon: Building2,
    flagshipId: 'real-estate',
    brand: 'Aura Luxury Properties',
    tagline: 'Architectural estates & mid-century icons',
    description: 'Spatial proportions, architectural grid systems, project case studies, and material palettes.'
  },
  {
    id: 'finance',
    label: 'Finance',
    icon: Landmark,
    flagshipId: 'fintech',
    brand: 'Moneta API Pay',
    tagline: 'Programmable multi-currency settlement & treasury',
    description: 'Live treasury yield indicators, multi-asset security proofs, cryptographic audits, and compliance.'
  },
  {
    id: 'hospitality',
    label: 'Hospitality',
    icon: UtensilsCrossed,
    flagshipId: 'restaurant',
    brand: 'Savor & Embers Hearth',
    tagline: 'Wood-fired gastronomy & natural wines',
    description: 'Seasonal tasting menus, concierge table booking, estate amenities, and sommelier cellars.'
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    icon: LayoutGrid,
    flagshipId: 'creative-portfolio',
    brand: 'Studio Vektor',
    tagline: 'Generative 3D art direction & brand identities',
    description: 'Full-bleed project galleries, creative direction archives, client rosters, and interactive reels.'
  },
  {
    id: 'publishing',
    label: 'Publishing',
    icon: BookOpen,
    flagshipId: 'blog-editorial',
    brand: 'The Monograph',
    tagline: 'Critical essays on computing & calm tech',
    description: 'Optimal 65ch reading rhythms, author monographs, curated issue releases, and newsletter archives.'
  }
];

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartNew,
  onExploreSample,
  onImportProject,
  onOpenLegal
}) => {
  const [selectedTypeId, setSelectedTypeId] = useState<string>('ecommerce');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'All'>('commerce');
  const [hoveredDeliverableId, setHoveredDeliverableId] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [importError, setImportError] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    if (reduceMotion) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Autoplay policy fallback
      });
    }
  }, [reduceMotion]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDropdownOpen]);

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = event => {
        try {
          const content = event.target?.result as string;
          const imported = importProjectFromJson(content);
          if (onImportProject) {
            onImportProject(imported);
          } else {
            onExploreSample(imported);
          }
        } catch (err) {
          setImportError('Could not import design system JSON file. Please ensure it is a valid tokens JSON package.');
        }
      };
      reader.readAsText(file);
    }
  };

  const activePreset: ShowcasePreset =
    ALL_SHOWCASE_PRESETS.find((preset) => preset.id === selectedTypeId) ??
    ALL_SHOWCASE_PRESETS[0];

  const activeSample = activePreset.project;
  const activeSampleMeta = `${activePreset.category} · ${activePreset.typeName}`;

  const activeCategoryTab =
    CATEGORY_TABS.find((tab) => tab.id === activeCategory) ||
    CATEGORY_TABS.find((tab) => tab.id === activePreset.canonicalCategory) ||
    CATEGORY_TABS[0];

  const handleSelectCategory = (catId: CategoryId) => {
    setActiveCategory(catId);
    const tab = CATEGORY_TABS.find((t) => t.id === catId);
    if (tab) {
      setSelectedTypeId(tab.flagshipId);
    }
  };

  const handleSelectPreset = (preset: ShowcasePreset) => {
    setSelectedTypeId(preset.id);
    if (preset.canonicalCategory) {
      setActiveCategory(preset.canonicalCategory);
    }
    setIsDropdownOpen(false);
    setSearchQuery('');
  };

  const filteredPresets = ALL_SHOWCASE_PRESETS.filter((preset) => {
    const matchesSearch =
      searchQuery === '' ||
      preset.typeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      preset.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      preset.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      preset.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === 'All' ||
      preset.canonicalCategory === activeCategory.toLowerCase() ||
      preset.category.toLowerCase().includes(activeCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-paper font-sans text-ink antialiased">
      {/* =============================== HERO =============================== */}
      <section className="relative border-b border-rule overflow-hidden bg-[#ECE8DD] dark:bg-[#0B0C0F] min-h-[540px] lg:min-h-[650px] flex items-center shadow-[0_18px_42px_-24px_rgba(24,22,19,0.22)]">
        {/* Ambient Editorial Hero Background Video (hero 1.mp4) */}
        <video
          ref={heroVideoRef}
          src="/videos/hero-bg.mp4"
          autoPlay={!reduceMotion}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-[78%_34%] lg:object-[72%_32%] scale-[1.03] contrast-[1.09] saturate-[1.18] brightness-[0.96] dark:brightness-[0.72] dark:contrast-[1.15] dark:saturate-[1.1] pointer-events-none select-none transition-[filter] duration-300"
        />

        {/* Mobile Readability Veil */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-[#F6F4EE]/72 dark:bg-[#0B0C0F]/82 lg:bg-transparent lg:dark:bg-transparent"
        />

        {/* Editorial Left-to-Right Scrim (adapts smoothly between Light & Dark Studio themes) */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(92deg, rgba(var(--hero-scrim-rgb), 0.96) 0%, rgba(var(--hero-scrim-rgb), 0.88) 34%, rgba(var(--hero-scrim-rgb), 0.48) 50%, rgba(var(--hero-scrim-rgb), 0.06) 66%, rgba(var(--hero-scrim-rgb), 0) 78%)',
          }}
        />

        {/* Studio Perimeter Vignette & Soft Inner Depth Shadow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(110% 95% at 68% 42%, transparent 45%, rgba(24,22,19,0.14) 100%)',
            boxShadow:
              'inset 0 14px 34px -18px rgba(24,22,19,0.22), inset 0 -28px 46px -22px rgba(24,22,19,0.18)',
          }}
        />

        {/* Subtle Bottom Transition Feather */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 pointer-events-none bg-gradient-to-t from-paper/75 via-paper/20 to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            {/* Copy — Editorial E-Commerce Hero */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              {/* Subtle Product Eyebrow */}
              <div className="inline-flex items-center gap-2 h-6 text-[11px] font-mono font-bold tracking-[0.18em] uppercase text-ink/75 mb-2">
                <img src="/icon-transparent.png" alt="Design System Studio" className="w-4 h-4 object-contain" />
                <span>Design System Studio</span>
              </div>

              {/* Main Headline — Luxury Bold & Editorial Italic Contrast */}
              <h1 className="mt-5 font-sans text-[clamp(2.3rem,4.8vw,4rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink text-balance">
                Every great website starts with an{' '}
                <span className="font-luxury italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-clay via-rose-600 to-indigo-600">
                  editorial design system
                </span>.
              </h1>

              {/* Subtitle in refined prose */}
              <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-ink/85 font-normal text-pretty drop-shadow-[0_1px_1px_rgba(246,244,238,0.85)] dark:drop-shadow-none">
                Transform your brand vision into mathematical design tokens, accessible components, and production-ready code in 11 guided decisions.
              </p>

              {/* CTA Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={onStartNew}
                  className="group relative inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-clay via-clay to-clay-deep px-7 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-8px_rgba(180,83,42,0.38)] hover:shadow-[0_18px_36px_-8px_rgba(180,83,42,0.48)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 cursor-pointer overflow-hidden font-sans tracking-wide"
                >
                  <Sparkles className="w-4 h-4 text-white/90" />
                  <span>Start designing</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                {/* Secondary Action: Split-Chamber Import JSON / Tokens Button */}
                <label
                  className="group relative inline-flex items-stretch rounded-xl border border-ink/20 bg-white/95 hover:bg-stone-50 text-ink shadow-[0_10px_24px_-10px_rgba(24,22,19,0.16)] hover:shadow-[0_14px_28px_-10px_rgba(24,22,19,0.22)] hover:border-ink/35 transition-all duration-200 active:scale-[0.98] cursor-pointer overflow-hidden font-sans text-sm font-bold shrink-0 backdrop-blur-md"
                  title="Upload an existing Design System JSON tokens package"
                >
                  {/* Left Chamber: Upload SVG */}
                  <div className="flex items-center justify-center px-3 sm:px-3.5 py-3.5 bg-ink/[0.03] group-hover:bg-ink/[0.06] border-r border-ink/15 transition-colors">
                    <svg
                      className="w-4 h-4 text-ink/75 group-hover:text-ink transition-transform duration-200 group-hover:-translate-y-0.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                  </div>
                  {/* Right Chamber: Label */}
                  <div className="flex items-center justify-center px-4 sm:px-5 py-3.5 tracking-wide whitespace-nowrap">
                    <span>Import JSON / Tokens</span>
                  </div>
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImportJson}
                    className="hidden"
                  />
                </label>
              </div>
            </motion.div>

            {/* Open Right Showcase Column letting the Hero Video artwork shine */}
            <div className="hidden lg:block lg:col-span-5 min-h-[280px]" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* ==================== WHAT YOU DECIDE ==================== */}
      <section className="border-b border-rule bg-paper py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="relative rounded-2xl border border-ink/10 bg-gradient-to-b from-white via-white to-stone-50/80 dark:from-[#14161c] dark:via-[#14161c] dark:to-[#101217] p-5 sm:p-6 shadow-xl shadow-ink/[0.04] backdrop-blur-md overflow-hidden">
              {/* Ambient Soft Glows */}
              <div
                aria-hidden="true"
                className="absolute -top-16 -right-16 w-56 h-56 bg-gradient-to-br from-amber-400/15 via-rose-400/10 to-transparent rounded-full blur-3xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-16 -left-16 w-48 h-48 bg-gradient-to-tr from-blue-400/15 via-clay/10 to-transparent rounded-full blur-3xl pointer-events-none"
              />

              {/* Card Title & Value Proposition */}
              <div className="relative">
                <h3 className="font-display text-lg sm:text-xl font-bold text-ink tracking-tight">
                  What You Decide
                </h3>
                <p className="mt-1 text-xs text-ink/75 leading-relaxed">
                  Six core dimensions across colour, typography, rhythm, components, imagery, and accessibility.
                </p>
              </div>

              {/* Decision Dimension Rows — Responsive Grid */}
              <div className="relative mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {DECISIONS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      className="group relative flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 sm:gap-3 p-3 rounded-xl border border-rule/70 bg-white/70 dark:bg-[#191b22]/90 hover:bg-white dark:hover:bg-[#20232d] hover:border-ink/20 hover:shadow-xs transition-all duration-200"
                    >
                        {/* Left: Icon + Category + Subtitle */}
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-8 h-8 rounded-lg bg-gradient-to-br ${item.accent} border flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform`}
                          >
                            <Icon className={`w-4 h-4 ${item.iconColor}`} />
                          </div>
                          <div className="min-w-0">
                            <span className="text-xs sm:text-sm font-semibold text-ink tracking-tight block">
                              {item.label}
                            </span>
                            <p className="text-[11px] text-ink/75 truncate">
                              {item.title}
                            </p>
                          </div>
                        </div>

                        {/* Right: Visual Element & Badge */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          {item.id === 'colour' && (
                            <div className="flex items-center -space-x-1 mr-1">
                              {[
                                activeSample.colorPalette.primary,
                                activeSample.colorPalette.secondary,
                                activeSample.colorPalette.accent,
                                activeSample.colorPalette.textPrimary,
                                activeSample.colorPalette.surface
                              ].map((hex, i) => (
                                <span
                                  key={i}
                                  className="w-3.5 h-3.5 rounded-full ring-1 ring-white shadow-2xs"
                                  style={{ backgroundColor: hex }}
                                  title={hex}
                                />
                              ))}
                            </div>
                          )}
                          {item.id === 'type' && (
                            <span className="px-1.5 py-0.5 rounded bg-ink/5 font-mono text-[10px] font-bold text-ink/80 mr-1 max-w-[120px] truncate" title={`${activeSample.typography.headingFont} / ${activeSample.typography.bodyFont}`}>
                              {activeSample.typography.headingFont.split(' ')[0]}
                            </span>
                          )}
                          {item.id === 'accessibility' && (
                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700/50 text-[10px] font-mono font-medium border border-emerald-200/60 mr-1">
                              <Check className="w-2.5 h-2.5 text-emerald-600 dark:text-emerald-400 stroke-[3]" />
                              AA Pass
                            </span>
                          )}
                          <span className="font-mono text-[10px] sm:text-[11px] text-ink/75 bg-stone-100/80 px-2 py-0.5 rounded-md border border-rule/60">
                            {item.badge}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================== LIVE RENDER =========================== */}
      <section id="live-render" className="border-b border-rule scroll-mt-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-12 lg:py-20">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/75">
                Live render
              </p>
              <h2 className="mt-4 max-w-lg font-display text-[clamp(1.7rem,3.3vw,2.4rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-ink text-balance">
                Every website type, running through the same live renderer.
              </h2>
            </Reveal>

            {/* Dropdown Selector & "Create Yours" Action Button */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              {/* Modern Borderless Dropdown Selector */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen((prev) => !prev)}
                  className="group relative flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-stone-100/95 hover:bg-stone-200/80 active:bg-stone-200 text-ink shadow-xs transition-all duration-200 cursor-pointer select-none border border-transparent hover:border-ink/10"
                  aria-haspopup="listbox"
                  aria-expanded={isDropdownOpen}
                  title="Select website type to preview design system"
                >
                  {/* Live Glowing Color Beacon */}
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span
                      className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
                      style={{ backgroundColor: activePreset.project.colorPalette.primary }}
                    />
                    <span
                      className="relative inline-flex rounded-full h-2.5 w-2.5 shadow-2xs"
                      style={{ backgroundColor: activePreset.project.colorPalette.primary }}
                    />
                  </span>

                  {/* Brand & Type Label */}
                  <div className="flex items-center gap-1.5 text-left max-w-[140px] sm:max-w-[200px] truncate">
                    <span className="text-xs sm:text-sm font-bold font-sans text-ink tracking-tight truncate">
                      {activePreset.label}
                    </span>
                  </div>

                  {/* Category Pill */}
                  <span className="hidden sm:inline-flex items-center text-[10px] px-2 py-0.5 rounded-full font-mono font-medium bg-black/[0.06] text-ink/75 shrink-0">
                    {activePreset.category}
                  </span>

                  {/* Chevron */}
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-ink/75 group-hover:text-ink transition-transform duration-200 shrink-0 ${isDropdownOpen ? 'rotate-180' : ''
                      }`}
                  />
                </button>

                {/* Dropdown Popup Panel */}
                {isDropdownOpen && (
                  <div
                    className="absolute left-0 sm:left-auto sm:right-0 mt-2 w-[min(calc(100vw-2rem),24rem)] sm:w-96 rounded-2xl bg-white/95 backdrop-blur-2xl border border-ink/10 shadow-2xl p-2.5 z-50 animate-in fade-in zoom-in-95 duration-150 text-left"
                    style={{
                      boxShadow: '0 20px 40px -15px rgba(0,0,0,0.15), 0 0 1px 1px rgba(0,0,0,0.06)',
                    }}
                  >
                    {/* Search & Header */}
                    <div className="p-1 mb-2">
                      <div className="flex items-center justify-between px-2 pb-2 border-b border-rule/70">
                        <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-ink/75 font-semibold">
                          Website Types ({ALL_SHOWCASE_PRESETS.length})
                        </span>
                        <span className="text-[10px] font-mono text-clay font-bold">
                          Live Auto-Calibrate
                        </span>
                      </div>

                      <div className="relative mt-2">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink/75 pointer-events-none" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search types (e.g. fashion, saas, restaurant)..."
                          className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-stone-100/80 hover:bg-stone-100 focus:bg-white text-xs text-ink placeholder:text-ink/75 border border-transparent focus:border-clay/40 focus:outline-none transition-all"
                          autoFocus
                        />
                      </div>

                      {/* Quick Category Chips */}
                      <div className="mt-2 flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none text-[11px]">
                        {['All', ...CATEGORY_TABS.map((t) => t.label)].map((catLabel) => {
                          const isCatActive =
                            (catLabel === 'All' && activeCategory === 'All') ||
                            activeCategory.toLowerCase() === catLabel.toLowerCase();
                          return (
                            <button
                              key={catLabel}
                              type="button"
                              onClick={() => {
                                if (catLabel === 'All') {
                                  setActiveCategory('All');
                                } else {
                                  const foundTab = CATEGORY_TABS.find(
                                    (t) => t.label.toLowerCase() === catLabel.toLowerCase()
                                  );
                                  if (foundTab) {
                                    handleSelectCategory(foundTab.id);
                                  }
                                }
                              }}
                              className={`px-2.5 py-1 rounded-full whitespace-nowrap font-medium transition-all cursor-pointer ${
                                isCatActive
                                  ? 'bg-ink text-white font-semibold'
                                  : 'bg-stone-100/70 text-ink/75 hover:bg-stone-200/70'
                              }`}
                            >
                              {catLabel}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Presets List */}
                    <div className="max-h-[300px] overflow-y-auto space-y-1 pr-1 overscroll-contain">
                      {filteredPresets.length === 0 ? (
                        <div className="p-6 text-center text-xs text-ink/75">
                          No website types found matching "{searchQuery}"
                        </div>
                      ) : (
                        filteredPresets.map((preset) => {
                          const isSelected = preset.id === activePreset.id;
                          return (
                            <button
                              key={preset.id}
                              type="button"
                              onClick={() => handleSelectPreset(preset)}
                              className={`w-full group flex items-start gap-3 p-2.5 rounded-xl transition-all cursor-pointer text-left ${isSelected
                                  ? 'bg-clay-wash/80 border border-clay/25'
                                  : 'hover:bg-stone-100/80 border border-transparent'
                                }`}
                            >
                              <span
                                className="w-3 h-3 rounded-full shrink-0 mt-0.5 shadow-2xs"
                                style={{ backgroundColor: preset.project.colorPalette.primary }}
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-1.5">
                                  <span className="text-xs font-bold text-ink truncate group-hover:text-clay transition-colors">
                                    {preset.typeName}
                                  </span>
                                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-black/[0.04] text-ink/75 shrink-0">
                                    {preset.category}
                                  </span>
                                </div>
                                <p className="text-[11px] text-ink/75 truncate mt-0.5">
                                  <strong className="text-ink/80 font-medium">{preset.label}</strong> — {preset.description}
                                </p>
                              </div>
                              {isSelected && (
                                <Check className="w-4 h-4 text-clay stroke-[2.5] shrink-0 mt-0.5" />
                              )}
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* High-Converting "Create Yours" Action Button */}
              <button
                type="button"
                onClick={onStartNew}
                className="group relative inline-flex items-center gap-2 px-5 py-2 sm:py-2.5 rounded-full bg-clay hover:bg-clay-deep text-white text-xs sm:text-sm font-bold font-sans shadow-md shadow-clay/25 hover:shadow-lg hover:shadow-clay/35 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 cursor-pointer select-none shrink-0"
                title="Create your own custom website design system"
              >
                <Sparkles className="w-3.5 h-3.5 text-white/90 animate-pulse" />
                <span className="tracking-wide">Create Yours</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          {/* ========================================================= */}
          {/* 8-CATEGORY STUDIO SWITCHER BAR                             */}
          {/* ========================================================= */}
          <div className="mt-8 border-b border-rule/80 pb-4">
            <div className="flex items-center justify-between gap-4 mb-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/75 font-semibold">
                  Select Industry Category
                </span>
              </div>
              <p className="text-xs text-ink/75 hidden md:block">
                Each category renders a custom layout, unique sections, and authentic brand identity
              </p>
            </div>

            {/* Horizontal scrollable category pill tabs on mobile, wrapped/unclipped on desktop */}
            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto lg:overflow-visible lg:flex-wrap pb-2 scrollbar-none -mx-1 px-1">
              {CATEGORY_TABS.map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeCategoryTab.id === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSelectCategory(tab.id)}
                    className={`group relative flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer select-none shrink-0 border ${
                      isSelected
                        ? 'bg-ink text-white border-ink shadow-sm'
                        : 'bg-white/80 hover:bg-stone-100 text-ink/75 border-rule/80 hover:border-ink/20 shadow-2xs'
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 transition-colors ${
                        isSelected ? 'text-clay-wash' : 'text-ink/75 group-hover:text-ink'
                      }`}
                    />
                    <span className="tracking-tight font-semibold">{tab.label}</span>
                    {isSelected && (
                      <span className="w-1.5 h-1.5 rounded-full bg-clay ml-0.5 shadow-2xs" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Category Meta Callout */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-stone-50/90 border border-rule/70">
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs font-bold text-ink truncate">
                      {activePreset.label}
                    </span>
                    <span className="hidden sm:inline-block shrink-0 text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/[0.05] text-ink/75">
                      {activeCategoryTab.label} Homepage
                    </span>
                  </div>
                  <p className="text-[11px] text-ink/75 truncate">
                    {activeSample.business?.offering || activePreset.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-ink/75 font-mono shrink-0 ml-auto">
                <span className="hidden lg:inline text-ink/75">Live Theme</span>
                <span className="px-2 py-0.5 rounded bg-white border border-rule/80 text-ink/80 font-bold shadow-2xs">
                  {activePreset.typeName}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 border border-ink/15 p-2 sm:p-3 bg-white/50 backdrop-blur-xs rounded-xl shadow-xs">
            <div className="h-[460px] sm:h-[540px] lg:h-[620px] w-full">
              <LiveWebsitePreview project={activeSample} initialViewport="desktop" />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/75">
            <span>{activeSampleMeta}</span>
            {(['primary', 'secondary', 'accent'] as const).map((key) => (
              <span key={key} className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-[2px] border border-ink/15"
                  style={{ backgroundColor: activeSample.colorPalette[key] }}
                />
                {activeSample.colorPalette[key]}
              </span>
            ))}
          </div>
        </div>
      </section>


      {/* ======================= THE 4 PILLARS: DESIGN SYSTEM ANATOMY ======================= */}
      <DesignSystemAnatomy onStartNew={onStartNew} />

      {/* ============================ DELIVERABLES INDEX (INFINITE AUTOMATION PROJECT INDEX STYLE) ============================ */}
      <section
        id="exports"
        className="border-b border-rule bg-white relative py-16 sm:py-20 lg:py-28 scroll-mt-18"
        onMouseMove={(e) => {
          setMousePos({ x: e.clientX, y: e.clientY });
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Section Introduction: Editorial Context */}
          <div className="mb-14 lg:mb-16 max-w-3xl">
            <Reveal>
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-clay" />
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-clay font-bold">
                  WHAT YOU EXPORT
                </p>
              </div>
              <h2 className="font-display text-[clamp(2.2rem,4.2vw,3.4rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink text-balance">
                Thirteen formats, one token set.
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-ink/75 max-w-2xl font-light">
                Everything is generated from the same decisions, so the specification, the code
                and the rendered site can never disagree.
              </p>
            </Reveal>
          </div>

          {/* Table Header Row: Exact Infinite Automation Project Index Layout */}
          <Reveal delay={0.05}>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 pb-5 border-b border-ink/80">
              <div className="flex items-baseline gap-2.5">
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                  Deliverables index
                </h3>
                <span className="font-display text-xl sm:text-2xl font-normal text-ink/75">
                  (5)
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-ink/75 font-normal">
                Hover to preview · click to open
              </p>
            </div>
          </Reveal>

          {/* List: Exact IA Micro-Animations and Micro-Interactions */}
          <div className="group/list relative">
            {DELIVERABLES.map((item) => {
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredDeliverableId(item.id)}
                  onMouseLeave={() => setHoveredDeliverableId(null)}
                  onClick={onStartNew}
                  className="group relative flex items-center justify-between py-6 sm:py-7 lg:py-8 border-b border-rule/75 cursor-pointer select-none transition-opacity duration-400 group-hover/list:opacity-35 hover:!opacity-100"
                >
                  {/* Left: 01-05 number + title */}
                  <div className="flex items-center gap-6 sm:gap-10 min-w-0 flex-1 pr-4">
                    <span className="font-mono text-sm sm:text-base font-bold text-clay shrink-0">
                      {item.numStr}
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-display text-xl sm:text-2xl lg:text-[32px] font-bold text-ink leading-tight tracking-[-0.03em] transition-transform duration-600 ease-[0.22,1,0.36,1] group-hover:translate-x-3 truncate">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-ink/75 truncate max-w-xl hidden sm:block">
                        {item.body}
                      </p>
                    </div>
                  </div>

                  {/* Middle Metadata: Category & Detail / Year */}
                  <div className="hidden md:flex items-center gap-8 lg:gap-16 shrink-0 text-left">
                    <span className="text-sm font-medium text-ink/75 min-w-[130px]">
                      {item.category}
                    </span>
                    <span className="text-sm font-mono text-ink/75 min-w-[80px]">
                      {item.year || '2025'}
                    </span>
                  </div>

                  {/* Right: Circular Arrow Button that rotates -45deg and fills with gradient on hover */}
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-ink/20 flex items-center justify-center text-ink/75 group-hover:bg-gradient-to-r group-hover:from-clay group-hover:via-rose-600 group-hover:to-indigo-600 group-hover:border-transparent group-hover:text-white group-hover:-rotate-45 transition-all duration-450 ease-[0.22,1,0.36,1] shadow-2xs shrink-0 ml-4">
                    <ArrowRight className="w-4 h-4 stroke-[2.2] transition-transform duration-300" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Floating Hover Specimen Preview Window Following Cursor */}
          <AnimatePresence>
            {hoveredDeliverableId && (
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 12 }}
                transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                style={{
                  position: 'fixed',
                  left: typeof window !== 'undefined' ? Math.min(mousePos.x + 28, window.innerWidth - 384) : mousePos.x + 28,
                  top: typeof window !== 'undefined' ? Math.max(80, Math.min(mousePos.y - 130, window.innerHeight - 320)) : mousePos.y - 130,
                  pointerEvents: 'none',
                  zIndex: 60,
                }}
                className="hidden lg:block w-[360px] rounded-2xl bg-white/95 backdrop-blur-xl border border-ink/15 shadow-2xl p-5 overflow-hidden"
              >
                {(() => {
                  const item = DELIVERABLES.find((d) => d.id === hoveredDeliverableId);
                  if (!item) return null;
                  return (
                    <div>
                      <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-rule">
                        <span className="font-mono text-[11px] uppercase font-bold text-clay tracking-wider">
                          Deliverable {item.numStr} · {item.category}
                        </span>
                      </div>

                      <div className="font-display text-base font-bold text-ink">
                        {item.title}
                      </div>
                      <p className="mt-1.5 text-xs text-ink/75 leading-relaxed">
                        {item.body}
                      </p>

                      {/* Specimen pill checklist */}
                      <div className="mt-3.5 space-y-1.5">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-ink/75 font-semibold">
                          Includes in package
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {(item.specimens || [item.detail]).map((spec, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 rounded-md bg-stone-100 text-[10px] font-mono text-ink/75 border border-ink/8"
                            >
                              ✓ {spec}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 pt-2.5 border-t border-rule/60 flex items-center justify-between text-[11px] font-mono">
                        <span className="text-ink/75">{item.detail}</span>
                        <span className="text-clay font-bold flex items-center gap-1">
                          Click to open →
                        </span>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ============================== CTA ============================== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#B33912] via-clay to-[#8C2809] text-white py-16 sm:py-20 lg:py-24 border-b border-rule">
        {/* Ambient Grid & Specular Lighting */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <div className="absolute -top-32 right-10 w-[500px] h-[500px] rounded-full bg-white/10 blur-3xl pointer-events-none" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08] tracking-tight text-white text-balance">
                Ready when you are.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-white/85 font-light leading-relaxed max-w-xl text-pretty">
                About thirty minutes, zero signup walls, and every decision saves automatically as you build.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <button
                onClick={onStartNew}
                className="group relative inline-flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-ink shadow-xl hover:bg-stone-50 hover:shadow-2xl hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 cursor-pointer font-sans"
              >
                <Sparkles className="w-4 h-4 text-clay" />
                <span>Create my design system</span>
                <ArrowRight className="h-4 w-4 text-ink transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => onExploreSample(activeSample)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 hover:bg-white/20 backdrop-blur-md px-6 py-4 text-sm font-semibold text-white transition-all hover:border-white/70 active:scale-[0.98] cursor-pointer"
              >
                <span>Open sample demo</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================= STUDIO EDITORIAL FOOTER ============================= */}
      <StudioFooter
        onStartNew={onStartNew}
        onExploreSample={() => onExploreSample(activeSample)}
        onOpenLegal={onOpenLegal}
      />

      {/* Floating Import Error Toast */}
      <AnimatePresence>
        {importError && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 right-6 z-50 bg-neutral-900/95 text-white text-xs font-medium px-4 py-3 rounded-xl shadow-2xl border border-rose-500/50 backdrop-blur-md flex items-center gap-3"
          >
            <span className="text-rose-400 font-bold">Import Notice:</span>
            <span>{importError}</span>
            <button
              onClick={() => setImportError(null)}
              className="text-neutral-400 hover:text-white cursor-pointer font-bold ml-2"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
