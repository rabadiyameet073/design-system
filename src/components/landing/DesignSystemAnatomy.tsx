import React, { useState, useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion
} from 'motion/react';
import {
  Palette,
  Type,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Compass,
  Code2
} from 'lucide-react';

interface DesignSystemAnatomyProps {
  onStartNew: () => void;
}

export const DesignSystemAnatomy: React.FC<DesignSystemAnatomyProps> = ({ onStartNew }) => {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activePillar, setActivePillar] = useState<number>(1);
  const lastProgressPillarRef = useRef<number>(1);

  // Scroll tracking across the pinned multi-viewport scroll container
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end']
  });

  const ambientGlowScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.15, 1]);

  // Sequential 1 -> 2 -> 3 -> 4 scroll progression (never locked out by stationary hover)
  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    const nextPillar =
      progress < 0.24 ? 1 : progress < 0.52 ? 2 : progress < 0.78 ? 3 : 4;
    if (nextPillar !== lastProgressPillarRef.current) {
      lastProgressPillarRef.current = nextPillar;
      setActivePillar(nextPillar);
    } else {
      setActivePillar(nextPillar);
    }
  });

  // Smooth scroll to a specific pillar step when clicked or focused
  const scrollToPillar = (id: number) => {
    setActivePillar(id);
    if (!sectionRef.current || window.innerWidth < 1024) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const scrollTop = window.scrollY + rect.top;
    const totalScroll = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
    // Target the center of each pillar's scroll band [0.12, 0.38, 0.65, 0.9]
    const bandCenters = [0.12, 0.38, 0.65, 0.9];
    const targetProgress = bandCenters[Math.min(3, Math.max(0, id - 1))];
    const targetScroll = scrollTop + totalScroll * targetProgress;
    window.scrollTo({ top: targetScroll, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const handleMouseEnter = (id: number) => {
    setActivePillar(id);
  };

  const handleTrackMouseLeave = () => {
    const progress = scrollYProgress.get();
    const scrollPillar =
      progress < 0.24 ? 1 : progress < 0.52 ? 2 : progress < 0.78 ? 3 : 4;
    setActivePillar(scrollPillar);
  };

  const pillars = [
    {
      id: 1,
      numStr: '01',
      badge: 'Reflective Soul',
      title: 'Brand Soul & Visual Direction',
      subtitle: 'Energy, emotional tone & artistic personality',
      summary:
        'A website’s emotional tone is felt in the first 50 milliseconds. Studio captures brand energy, temperament, and artistic intent first—so colors, type scale, and micro-interactions never fight each other.',
      pills: ['Warm Editorial', 'High-Velocity Tech', 'Architectural Minimal'],
      metricLabel: 'Craft & Materiality: 90% Organic Artisanal',
      icon: Compass,
      activeColor: 'var(--color-clay, #B7410E)',
      activeGradient: 'from-amber-600 via-rose-500 to-indigo-600'
    },
    {
      id: 2,
      numStr: '02',
      badge: 'Visceral Depth',
      title: 'Color Science & Contrast Audit',
      subtitle: 'Mathematical harmony & verified WCAG 2.2 AA',
      summary:
        'Mathematical lightness curves with guaranteed WCAG AA. Studio maps your primary and accent hues across calibrated lightness ramps, verifying 4.5:1 (normal text) and 7:1 (AAA) ratios automatically.',
      pills: ['OKLCH Curves', '4.5:1 AA Verified', 'Zero Pure Grey'],
      metricLabel: 'Contrast Verification: 4.5:1 AA Passed',
      icon: Palette,
      activeColor: '#2563EB',
      activeGradient: 'from-blue-600 via-indigo-500 to-cyan-500'
    },
    {
      id: 3,
      numStr: '03',
      badge: 'Cognitive Rhythm',
      title: 'Fluid Typographic Hierarchy',
      subtitle: 'Editorial font pairing & modular scale clamp()',
      summary:
        'Arbitrary font sizes cause visual friction. Studio calculates headline and body scales using proven musical intervals (Major Third, Golden Ratio) paired with fluid clamp() formulas that adapt smoothly from phone to monitor.',
      pills: ['Cormorant + Lato', 'Major Third 1.250', '8px Spatial Grid'],
      metricLabel: 'Harmonic Scale Interval: 1.250 Major Third',
      icon: Type,
      activeColor: '#9333EA',
      activeGradient: 'from-purple-600 via-fuchsia-500 to-pink-500'
    },
    {
      id: 4,
      numStr: '04',
      badge: 'Instant Delivery',
      title: 'Single Source of Truth Exports',
      subtitle: 'Direct export to CSS, Tailwind & Design Tokens',
      summary:
        'One single source of truth. Design specifications that live in slide decks get forgotten. Studio outputs every decision into ready-to-use style sheets, token files, and component definitions.',
      pills: ['Tailwind Styles', ':root CSS Vars', 'W3C JSON Spec', 'TypeScript'],
      metricLabel: '13 Production Export Targets Ready',
      icon: Code2,
      activeColor: '#059669',
      activeGradient: 'from-emerald-600 via-teal-500 to-cyan-600'
    }
  ];

  const headlineLead = 'Four foundational pillars.'.split(' ');
  const headlineAccent = 'Zero guesswork.'.split(' ');

  return (
    <section
      ref={sectionRef}
      id="anatomy"
      aria-label="Four foundational pillars"
      className="relative w-full h-auto lg:h-[260vh] bg-paper text-ink border-b border-rule"
    >
      {/* Pinned Sticky Viewport right below Sticky Glass Navbar (64px) on >= 1024px */}
      <div className="relative lg:sticky lg:top-16 lg:h-[calc(100dvh-4rem)] w-full overflow-x-clip lg:overflow-hidden bg-paper flex flex-col justify-between">
        {/* Ambient Warm Atmosphere Glow */}
        <motion.div
          style={{ scale: reduceMotion ? 1 : ambientGlowScale }}
          className="absolute -top-32 -right-20 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(251,239,233,0.65),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(223,93,39,0.14),transparent_70%)] blur-3xl pointer-events-none"
        />

        {/* ======================= SECTION HEADER ======================= */}
        <div className="relative z-20 py-5 lg:py-4 xl:py-6 px-4 sm:px-6 flex flex-col items-center text-center max-w-4xl mx-auto shrink-0">
          <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-clay mb-1.5">
            End-to-End Design Workflow
          </div>

          <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-tight text-ink leading-[1.12] text-balance">
            {headlineLead.map((word, idx) => (
              <span key={`lead-${idx}`} className="inline-block mr-[0.25em]">
                {word}
              </span>
            ))}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-clay via-rose-600 to-indigo-600">
              {headlineAccent.map((word, idx) => (
                <span key={`accent-${idx}`} className="inline-block mr-[0.25em]">
                  {word}
                </span>
              ))}
            </span>
          </h2>

          <p className="mt-1.5 text-xs sm:text-sm text-ink/70 font-light leading-relaxed max-w-2xl text-pretty hidden sm:block">
            Studio connects brand personality, accessible color scales, spatial rhythm, and exports into one unbroken system.
          </p>

          {/* Compact 1-4 Scroll Step Progress Rail */}
          <div className="mt-2.5 hidden lg:flex items-center gap-1.5" role="tablist" aria-label="Pillar steps">
            {pillars.map((p) => {
              const active = activePillar === p.id;
              return (
                <button
                  key={`dot-${p.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => scrollToPillar(p.id)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    active ? 'w-7 bg-clay' : 'w-2.5 bg-ink/15 hover:bg-ink/35'
                  }`}
                  title={`Jump to ${p.numStr}: ${p.title}`}
                  aria-label={`Pillar ${p.numStr}: ${p.title}`}
                />
              );
            })}
          </div>
        </div>

        {/* ======================= ACCORDION PANELS TRACK ======================= */}
        <div
          onMouseLeave={handleTrackMouseLeave}
          className="dss-accordion-track border-t border-rule"
        >
          {pillars.map((pillar) => {
            const isActive = activePillar === pillar.id;
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                onMouseEnter={() => handleMouseEnter(pillar.id)}
                onClick={() => scrollToPillar(pillar.id)}
                tabIndex={0}
                onFocus={() => scrollToPillar(pillar.id)}
                aria-label={`Pillar ${pillar.id}: ${pillar.title}`}
                className={`dss-accordion-panel ${isActive ? 'is-active' : ''}`}
              >
                {/* Active Left Vertical Indicator Strip */}
                <div
                  className={`absolute top-0 bottom-0 left-0 w-1 sm:w-1.5 bg-gradient-to-b ${pillar.activeGradient} transition-opacity duration-500 z-10 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {/* Collapsed Vertical Architectural Label */}
                <div className="dss-vertical-label">
                  Pillar 0{pillar.id} · {pillar.badge}
                </div>

                {/* Collapsed Panel Bottom Step Number */}
                <div className="dss-collapsed-num">
                  0{pillar.id}
                </div>

                {/* Internal Content */}
                <div className="dss-panel-in">
                  {/* Left Column: Step Description */}
                  <div className="dss-step">
                    <div className="flex items-center gap-3.5 mb-2.5">
                      <span
                        className="dss-num-badge"
                        style={{ color: pillar.activeColor }}
                      >
                        0{pillar.id}
                      </span>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 text-neutral-800 border border-stone-200 font-mono text-[10px] font-bold uppercase tracking-wider">
                        <Icon className="w-3.5 h-3.5" />
                        <span>
                          Pillar 0{pillar.id} · {pillar.badge}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl lg:text-[28px] font-bold tracking-tight text-ink leading-snug mb-2">
                      {pillar.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-ink/75 font-light leading-relaxed mb-3.5 line-clamp-3">
                      {pillar.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {pillar.pills.map((p) => (
                        <span
                          key={p}
                          className="px-2.5 py-1 rounded-lg bg-stone-100 border border-stone-200/60 font-mono text-[10px] font-bold text-ink/80 shadow-2xs"
                        >
                          {p}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      <motion.button
                        whileHover={reduceMotion ? {} : { scale: 1.02 }}
                        whileTap={reduceMotion ? {} : { scale: 0.97 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onStartNew();
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ink hover:bg-black text-white font-sans text-xs font-bold shadow-sm transition-all cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-white/90" />
                        <span>Start Studio Flow</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </motion.button>
                      <span className="font-mono text-[10px] text-ink/75 hidden sm:inline">
                        {pillar.metricLabel}
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Visual Specimen Card */}
                  <div className="dss-specimen">
                    {/* Pillar 01 Specimen */}
                    {pillar.id === 1 && (
                      <div className="p-5 sm:p-6 rounded-2xl bg-stone-50/80 border border-rule shadow-xs space-y-4 backdrop-blur-md">
                        <div className="pb-3 border-b border-rule">
                          <div className="font-mono text-[10px] uppercase font-bold text-clay tracking-wider">
                            Active System Blueprint
                          </div>
                          <div className="font-display text-base font-bold text-ink mt-0.5">
                            Mediterranean Terracotta &amp; Heritage Serif
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between text-xs font-mono mb-1">
                              <span className="text-ink/75">Brand Energy</span>
                              <span className="font-bold text-ink">Calm &amp; Contemplative (35%)</span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-stone-200/60 overflow-hidden">
                              <div className="h-full rounded-full bg-clay w-[35%]" />
                            </div>
                          </div>

                          <div>
                            <div className="flex justify-between text-xs font-mono mb-1">
                              <span className="text-ink/75">Craft &amp; Materiality</span>
                              <span className="font-bold text-ink">Organic Artisanal (90%)</span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-stone-200/60 overflow-hidden">
                              <div className="h-full rounded-full bg-clay w-[90%]" />
                            </div>
                          </div>

                          <div>
                            <div className="flex justify-between text-xs font-mono mb-1">
                              <span className="text-ink/75">Voice &amp; Copywriting</span>
                              <span className="font-bold text-ink">Poetic Editorial (80%)</span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-stone-200/60 overflow-hidden">
                              <div className="h-full rounded-full bg-clay w-[80%]" />
                            </div>
                          </div>
                        </div>

                        <div className="text-[11px] font-mono text-ink/75 bg-white/70 p-2.5 rounded-xl border border-rule">
                          In Studio, these dials govern corner radius, typography scale ratios, and primary saturation.
                        </div>
                      </div>
                    )}

                    {/* Pillar 02 Specimen */}
                    {pillar.id === 2 && (
                      <div className="p-5 sm:p-6 rounded-2xl bg-stone-50/80 border border-rule shadow-xs space-y-4 backdrop-blur-md">
                        <div className="flex items-center justify-between pb-3 border-b border-rule gap-2 flex-wrap">
                          <div>
                            <div className="font-mono text-[10px] uppercase font-bold text-blue-700 tracking-wider">
                              Luminance Verification Matrix
                            </div>
                            <div className="font-display text-base font-bold text-ink mt-0.5">
                              Primary Token Ramp: #2563EB
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                            <span>4.5:1 AA Verified</span>
                          </span>
                        </div>

                        <div className="grid grid-cols-6 gap-1.5">
                          {[
                            { shade: '100', hex: '#DBEAFE', text: 'text-blue-950' },
                            { shade: '300', hex: '#93C5FD', text: 'text-blue-950' },
                            { shade: '500', hex: '#3B82F6', text: 'text-slate-950' },
                            { shade: '600', hex: '#2563EB', text: 'text-white' },
                            { shade: '800', hex: '#1E40AF', text: 'text-white' },
                            { shade: '950', hex: '#172554', text: 'text-white' }
                          ].map((step) => (
                            <div key={step.shade} className="flex flex-col items-center">
                              <div
                                className={`w-full h-10 rounded-lg flex items-center justify-center font-mono text-[9px] font-bold ${step.text}`}
                                style={{ backgroundColor: step.hex }}
                              >
                                {step.shade}
                              </div>
                              <span className="font-mono text-[8px] text-neutral-700 mt-1">{step.hex}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center justify-between p-3 rounded-xl bg-white/70 border border-rule">
                          <span className="text-xs font-bold text-ink">Live Component Specimen:</span>
                          <span className="px-3.5 py-1.5 rounded-lg bg-blue-600 text-white font-sans text-xs font-bold shadow-2xs">
                            Confirm Order
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Pillar 03 Specimen */}
                    {pillar.id === 3 && (
                      <div className="p-5 sm:p-6 rounded-2xl bg-stone-50/80 border border-rule shadow-xs space-y-3 backdrop-blur-md">
                        <div className="flex items-center justify-between pb-2.5 border-b border-rule gap-2">
                          <span className="font-mono text-xs text-purple-700 font-bold uppercase tracking-wider">
                            Fluid Scale Ladder (1.250 Major Third)
                          </span>
                          <span className="font-mono text-[10px] bg-purple-50 text-purple-800 px-2 py-0.5 rounded-md font-bold">
                            Fluid clamp()
                          </span>
                        </div>

                        <div className="space-y-2 font-luxury">
                          <div className="flex items-baseline justify-between border-b border-stone-200/40 pb-1.5">
                            <span className="text-2xl font-bold tracking-tight text-ink font-cormorant">
                              Cormorant Garamond Display
                            </span>
                            <span className="font-mono text-[10px] text-ink/75">39px</span>
                          </div>
                          <div className="flex items-baseline justify-between border-b border-stone-200/40 pb-1.5">
                            <span className="text-lg font-bold tracking-tight text-ink">
                              Section Heading Level 1
                            </span>
                            <span className="font-mono text-[10px] text-ink/75">31px</span>
                          </div>
                          <div className="flex items-baseline justify-between border-b border-stone-200/40 pb-1.5">
                            <span className="text-sm font-semibold tracking-tight text-ink">
                              Subheading Level 2 (Lato Body)
                            </span>
                            <span className="font-mono text-[10px] text-ink/75">25px</span>
                          </div>
                          <p className="text-xs text-ink/75 italic pt-0.5">
                            "Premium typography adds lasting value to your brand."
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Pillar 04 Specimen */}
                    {pillar.id === 4 && (
                      <div className="rounded-2xl border border-stone-800 bg-[#0A0D14] text-white shadow-md overflow-hidden font-mono text-xs">
                        <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-rose-500/80" />
                            <span className="w-2 h-2 rounded-full bg-amber-500/80" />
                            <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                            <span className="ml-1 text-[11px] text-white/80">theme.css</span>
                          </div>
                          <span className="text-[10px] text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                            Synced Output
                          </span>
                        </div>
                        <div
                          tabIndex={0}
                          aria-label="theme.css generated token snippet"
                          className="p-4 overflow-x-auto text-emerald-300 text-[11px] leading-relaxed focus:outline-none"
                        >
                          <pre>
                            <code>{`@theme {
  --color-brand-primary: var(--color-clay);
  --color-brand-accent: #F59E0B;
  --font-display: "Fraunces", serif;
  --font-body: "Plus Jakarta Sans", sans-serif;
  --radius-card: 16px;
}`}</code>
                          </pre>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
