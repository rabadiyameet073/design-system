import React from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  ShieldCheck,
  Zap,
  Layers,
  FileCode2,
  FileJson,
  FileText,
  Image as ImageIcon,
  CheckCircle2,
  Terminal,
  Cpu,
  ArrowRight
} from 'lucide-react';

interface StudioFooterProps {
  onStartNew: () => void;
  onExploreSample?: () => void;
  onOpenLegal?: (tab: 'privacy' | 'terms') => void;
}

export const StudioFooter: React.FC<StudioFooterProps> = ({ onStartNew, onExploreSample, onOpenLegal }) => {
  return (
    <footer className="relative bg-[#090C15] text-white border-t border-white/10 overflow-hidden font-sans">
      {/* Dynamic Ambient Background Sheen */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[300px] rounded-full bg-gradient-to-r from-clay/15 via-rose-500/10 to-indigo-600/10 blur-3xl" />
        <div className="absolute -bottom-20 right-10 w-[500px] h-[300px] rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      {/* ==================== ZONE 2: MAIN MULTI-COLUMN DIRECTORY ==================== */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Brand Anchor Column (4 Cols) */}
          <div className="lg:col-span-4 space-y-5">
            {/* Brand Header */}
            <div className="inline-flex items-center gap-3">
              <img
                src="/icon-transparent.png"
                alt="Design System Studio"
                className="w-8 h-8 object-contain drop-shadow-sm"
              />
              <div className="flex flex-col">
                <span className="font-display text-sm font-bold tracking-tight text-white leading-tight">
                  Design System Studio
                </span>
                <span className="font-mono text-[10px] text-orange-300 uppercase tracking-widest font-bold">
                  End-to-End Design Builder
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-[13px] leading-relaxed text-white/70 font-light max-w-sm">
              Everything you need to craft a cohesive brand and website system—from personality, color palettes, and typography scales to live previews and ready-to-use exports.
            </p>

            {/* Direct Quick Launch Button */}
            <div className="pt-1">
              <button
                onClick={onStartNew}
                className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-clay hover:bg-clay-deep text-white text-xs font-bold font-sans transition-all shadow-md hover:shadow-clay/30 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-white/90" />
                <span>Start 11-Step Studio</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Col 2: The 11 Decisions (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-orange-300">
              The 11 Decisions
            </h4>
            <ul className="space-y-2 text-xs text-white/70 font-light">
              <li
                onClick={onStartNew}
                className="hover:text-white transition-colors cursor-pointer flex items-center justify-between group"
              >
                <span>01. Category & Genre</span>
                <span className="font-mono text-[10px] text-white/75 group-hover:text-orange-300">Q01</span>
              </li>
              <li
                onClick={onStartNew}
                className="hover:text-white transition-colors cursor-pointer flex items-center justify-between group"
              >
                <span>02. Project Scope</span>
                <span className="font-mono text-[10px] text-white/75 group-hover:text-orange-300">Q02</span>
              </li>
              <li
                onClick={onStartNew}
                className="hover:text-white transition-colors cursor-pointer flex items-center justify-between group"
              >
                <span>03. Brand Personality</span>
                <span className="font-mono text-[10px] text-white/75 group-hover:text-orange-300">Q03</span>
              </li>
              <li
                onClick={onStartNew}
                className="hover:text-white transition-colors cursor-pointer flex items-center justify-between group"
              >
                <span>04. Visual Direction</span>
                <span className="font-mono text-[10px] text-white/75 group-hover:text-orange-300">Q04</span>
              </li>
              <li
                onClick={onStartNew}
                className="hover:text-white transition-colors cursor-pointer flex items-center justify-between group"
              >
                <span>05. Color Studio</span>
                <span className="font-mono text-[10px] text-white/75 group-hover:text-orange-300">Q05</span>
              </li>
              <li
                onClick={onStartNew}
                className="hover:text-white transition-colors cursor-pointer flex items-center justify-between group"
              >
                <span>06. Typography</span>
                <span className="font-mono text-[10px] text-white/75 group-hover:text-orange-300">Q06</span>
              </li>
              <li
                onClick={onStartNew}
                className="hover:text-white transition-colors cursor-pointer flex items-center justify-between group"
              >
                <span>07. Shape & Spacing</span>
                <span className="font-mono text-[10px] text-white/75 group-hover:text-orange-300">Q07</span>
              </li>
              <li
                onClick={onStartNew}
                className="hover:text-white transition-colors cursor-pointer flex items-center justify-between group"
              >
                <span>08. Components</span>
                <span className="font-mono text-[10px] text-white/75 group-hover:text-orange-300">Q08</span>
              </li>
              <li
                onClick={onStartNew}
                className="hover:text-white transition-colors cursor-pointer flex items-center justify-between group"
              >
                <span>09. Imagery & Motion</span>
                <span className="font-mono text-[10px] text-white/75 group-hover:text-orange-300">Q09</span>
              </li>
              <li
                onClick={onStartNew}
                className="hover:text-white transition-colors cursor-pointer flex items-center justify-between group"
              >
                <span>10. Review & Audit</span>
                <span className="font-mono text-[10px] text-white/75 group-hover:text-orange-300">Q10</span>
              </li>
              <li
                onClick={onStartNew}
                className="hover:text-white transition-colors cursor-pointer flex items-center justify-between group"
              >
                <span>11. Export Center</span>
                <span className="font-mono text-[10px] text-white/75 group-hover:text-orange-300">Q11</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Export Formats (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-orange-300">
              Deliverables
            </h4>
            <ul className="space-y-2 text-xs text-white/70 font-light">
              <li className="flex items-center gap-2 hover:text-white transition-colors">
                <FileCode2 className="w-3.5 h-3.5 text-orange-300" />
                <span>Tailwind 4 (@theme)</span>
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors">
                <FileCode2 className="w-3.5 h-3.5 text-blue-400" />
                <span>CSS Variables (:root)</span>
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors">
                <FileJson className="w-3.5 h-3.5 text-amber-400" />
                <span>W3C Tokens JSON</span>
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors">
                <FileText className="w-3.5 h-3.5 text-emerald-400" />
                <span>TypeScript Theme</span>
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors">
                <FileText className="w-3.5 h-3.5 text-purple-400" />
                <span>4-Page PDF Spec</span>
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors">
                <ImageIcon className="w-3.5 h-3.5 text-rose-400" />
                <span>PNG Design Board</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Curated Presets (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-orange-300">
              Presets & Genres
            </h4>
            <ul className="space-y-2 text-xs text-white/70 font-light">
              <li
                onClick={onExploreSample}
                className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-clay" />
                <span>Ceramics & Craft</span>
              </li>
              <li
                onClick={onStartNew}
                className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                <span>SaaS & Metrics</span>
              </li>
              <li
                onClick={onStartNew}
                className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-stone-400" />
                <span>Atelier Fashion</span>
              </li>
              <li
                onClick={onStartNew}
                className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                <span>Audio Labs DAC</span>
              </li>
              <li
                onClick={onStartNew}
                className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Agency Portfolio</span>
              </li>
            </ul>
          </div>

          {/* Col 5: Core Standards (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-orange-300">
              Built-In Quality
            </h4>
            <ul className="space-y-2 text-xs text-white/70 font-light">
              <li className="hover:text-white transition-colors">WCAG 2.2 AA Contrast</li>
              <li className="hover:text-white transition-colors">11-Step Color Scales</li>
              <li className="hover:text-white transition-colors">8px Spacing Grid</li>
              <li className="hover:text-white transition-colors">Modular Type Ratios</li>
              <li className="hover:text-white transition-colors">Smooth Motion Presets</li>
              <li className="hover:text-white transition-colors">Responsive Sizing</li>
            </ul>
          </div>

        </div>
      </div>

      {/* ==================== ZONE 3: BOTTOM BAR ==================== */}
      <div className="relative z-10 border-t border-white/10 bg-black/40 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/75 font-light">
            <span>© {new Date().getFullYear()} Design System Studio.</span>
            <span className="hidden sm:inline">•</span>
            <button
              onClick={() => onOpenLegal?.('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              onClick={() => onOpenLegal?.('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <span className="hidden sm:inline">•</span>
            <span>Built for founders, designers &amp; product teams.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

