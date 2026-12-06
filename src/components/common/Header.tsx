import React, { useState } from 'react';
import { Keyboard, Moon, Sun } from 'lucide-react';
import { DesignProject } from '../../types/designSystem';
import { useAuth } from '../../context/auth-context';
import { useStudioTheme } from '../../context/StudioThemeContext';
import { StudioView } from '../../utils/router';
import { UserProfileModal } from '../auth/UserProfileModal';

interface HeaderProps {
  currentView: StudioView;
  onNavigate: (view: StudioView) => void;
  activeProject?: DesignProject;
  onTogglePreviewDrawer?: () => void;
  isPreviewDrawerOpen?: boolean;
  onOpenShortcuts?: () => void;
  projectsCount?: number;
  onStartNewDesign?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  activeProject,
  onTogglePreviewDrawer,
  isPreviewDrawerOpen,
  onOpenShortcuts,
  projectsCount = 0,
  onStartNewDesign
}) => {
  const { user, setIsOAuthModalOpen, logout } = useAuth();
  const { theme, toggleTheme, isTransitioning } = useStudioTheme();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const navLink = (active: boolean) =>
    `relative whitespace-nowrap shrink-0 transition-all font-sans text-[11.5px] lg:text-xs xl:text-[13px] font-semibold tracking-tight px-2 lg:px-2.5 xl:px-3.5 py-1.5 rounded-full cursor-pointer ${
      active
        ? 'text-ink font-bold bg-white/30 dark:bg-white/[0.12] border border-black/[0.06] dark:border-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]'
        : 'text-ink/75 hover:text-ink hover:bg-white/20 dark:hover:bg-white/[0.07] border border-transparent'
    }`;

  return (
    <header role="banner" className="sticky top-0 z-40 studio-glass-header font-sans transition-colors duration-300 w-full">
      <div className="max-w-7xl mx-auto px-3 md:px-4 lg:px-6 h-16 sm:h-17 flex items-center justify-between gap-2 lg:gap-3 xl:gap-6">
        {/* Zone 1: transparent brand mark + adaptive wordmark */}
        <button
          onClick={() => onNavigate('landing')}
          className="group hover:opacity-95 transition-opacity text-left flex items-center gap-2 xl:gap-2.5 shrink-0 cursor-pointer py-1 bg-transparent"
          title="Design System Studio Home"
        >
          <img
            src="/icon-transparent.png"
            alt=""
            aria-hidden="true"
            className="h-6 min-[375px]:h-7 lg:h-8 xl:h-9 w-auto object-contain shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.14)] transition-transform duration-300 group-hover:scale-[1.03] select-none"
          />
          <span className="flex flex-col leading-none select-none">
            <span className="font-display text-[11.5px] min-[375px]:text-[14px] sm:text-[16px] font-extrabold tracking-[-0.03em] leading-[1.05] whitespace-nowrap">
              <span className="text-ink">Design </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-fuchsia-500 to-amber-500">
                System
              </span>
            </span>{' '}
            <span className="mt-0.5 font-mono text-[7px] min-[375px]:text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.22em] min-[375px]:tracking-[0.3em] sm:tracking-[0.34em] text-ink/70 whitespace-nowrap">
              STUDIO
            </span>
          </span>
          <span className="sr-only"> Home</span>
        </button>

        {/* Zone 2: centered Apple-glass segmented navigation rail */}
        <nav
          aria-label="Main studio navigation"
          className="hidden md:flex items-center gap-0.5 p-1 rounded-full bg-black/[0.025] dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.11] shrink-0"
        >
          <button
            onClick={() => onNavigate('landing')}
            className={navLink(currentView === 'landing')}
          >
            Overview
          </button>
          <button
            onClick={() => onNavigate('dashboard')}
            className={navLink(currentView === 'dashboard')}
          >
            Projects
          </button>
          {activeProject && (
            <button
              onClick={() => onNavigate('wizard')}
              className={navLink(currentView === 'wizard')}
            >
              Design Wizard
            </button>
          )}
          {activeProject && (
            <button
              onClick={() => onNavigate('workspace')}
              className={navLink(currentView === 'workspace')}
            >
              Workspace
            </button>
          )}
        </nav>

        {/* Zone 3: account + primary CTA + far-right utility controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Real-Time Google Auth User State */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="studio-preserve-light group flex items-stretch rounded-xl border border-black/[0.09] dark:border-white/[0.15] hover:border-black/20 dark:hover:border-white/25 bg-white/15 dark:bg-white/[0.04] hover:bg-white/35 dark:hover:bg-white/[0.12] backdrop-blur-md transition-all text-xs text-ink overflow-hidden shrink-0 cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                title="Account Settings"
              >
                {/* Left Chamber: User Avatar */}
                <div className="flex items-center justify-center px-2 sm:px-2.5 py-1.5 bg-black/[0.02] dark:bg-white/[0.03] sm:border-r md:border-r-0 lg:border-r border-black/[0.08] dark:border-white/[0.12]">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-5 h-5 rounded-full object-cover border border-ink/15"
                  />
                </div>
                {/* Right Chamber: User Name & Dropdown Arrow */}
                <div className="hidden sm:flex md:hidden lg:flex items-center gap-2 px-3 py-1.5">
                  <span className="font-semibold max-w-[120px] truncate hidden sm:inline">
                    {user.name}
                  </span>
                  <svg
                    className="w-3.5 h-3.5 text-ink/40 group-hover:text-ink transition-colors"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </button>

              {/* User Dropdown */}
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-60 bg-white/88 dark:bg-[#14161e]/90 backdrop-blur-2xl rounded-2xl shadow-2xl border border-black/[0.09] dark:border-white/[0.12] p-2 z-50 text-xs">
                  <div className="px-3 py-2 border-b border-rule mb-1">
                    <p className="font-bold text-ink truncate">{user.name}</p>
                    <p className="text-ink/50 text-[11px] truncate">{user.email}</p>
                  </div>

                  <button
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      setIsProfileModalOpen(true);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-ink hover:bg-neutral-50 rounded-lg transition-colors text-left font-medium cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5 text-neutral-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="8" r="5" />
                      <path d="M20 21a8 8 0 0 0-16 0" />
                    </svg>
                    <span>View Profile & Account</span>
                  </button>

                  <button
                    onClick={() => {
                      logout();
                      setIsUserMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-rose-700 hover:bg-rose-50 rounded-lg transition-colors text-left font-medium cursor-pointer"
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                      <polyline points="16 17 21 12 16 7" />
                      <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Split-Chamber Google Sign In Button */
            <button
              onClick={() => setIsOAuthModalOpen(true)}
              className="studio-preserve-light group flex items-stretch rounded-xl bg-white/15 dark:bg-white/[0.04] hover:bg-white/35 dark:hover:bg-white/[0.12] backdrop-blur-md text-ink border border-black/[0.09] dark:border-white/[0.15] hover:border-black/20 dark:hover:border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-all active:scale-[0.98] overflow-hidden shrink-0 cursor-pointer text-xs font-bold font-sans"
              title="Sign in with Google"
            >
              {/* Left Chamber: Google 4-Color SVG */}
              <div className="flex items-center justify-center px-1.5 min-[375px]:px-2 sm:px-3 py-2 bg-black/[0.02] dark:bg-white/[0.03] group-hover:bg-black/[0.04] dark:group-hover:bg-white/[0.06] sm:border-r md:border-r-0 lg:border-r border-black/[0.08] dark:border-white/[0.12] transition-colors">
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
              </div>
              {/* Right Chamber: Label */}
              <div className="hidden sm:flex md:hidden lg:flex items-center justify-center px-3 sm:px-3.5 py-2 tracking-wide whitespace-nowrap">
                <span className="hidden xl:inline">Sign In with Google</span>
                <span className="xl:hidden">Sign In</span>
              </div>
            </button>
          )}

          {currentView === 'wizard' && onTogglePreviewDrawer && (
            <button
              onClick={onTogglePreviewDrawer}
                className={`studio-preserve-light group hidden xl:flex items-stretch rounded-xl border transition-all active:scale-[0.98] overflow-hidden shrink-0 cursor-pointer text-xs font-medium backdrop-blur-md ${
                isPreviewDrawerOpen
                  ? 'bg-ink text-white border-ink'
                  : 'bg-white/15 dark:bg-white/[0.04] hover:bg-white/35 dark:hover:bg-white/[0.12] text-ink border-black/[0.09] dark:border-white/[0.15] hover:border-black/20 dark:hover:border-white/25'
              }`}
              title="Toggle Live Website Preview"
            >
              <div
                className={`flex items-center justify-center px-2.5 py-2 border-r transition-colors ${
                  isPreviewDrawerOpen ? 'border-white/20 bg-white/10' : 'border-ink/15 bg-ink/[0.03]'
                }`}
              >
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <div className="flex items-center justify-center px-3 py-2 whitespace-nowrap">
                {isPreviewDrawerOpen ? 'Hide' : 'Preview'}
              </div>
            </button>
          )}

          {currentView !== 'wizard' ? (
            /* Split-Chamber "Create Design System" with + SVG */
            <button
              onClick={onStartNewDesign || (() => onNavigate('wizard'))}
              className="group flex items-stretch rounded-xl bg-clay hover:bg-clay-deep text-white shadow-sm hover:shadow-md transition-all active:scale-[0.98] overflow-hidden shrink-0 cursor-pointer text-xs font-bold font-sans"
              title="Create a new website design system"
            >
              {/* Left Chamber: + SVG */}
              <div className="flex items-center justify-center px-2 sm:px-3 py-2 bg-black/10 group-hover:bg-black/15 border-r border-white/25 transition-colors">
                <svg
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:rotate-90"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </div>
              {/* Right Chamber: Label */}
              <div className="flex items-center justify-center px-2 md:px-2.5 lg:px-3 xl:px-4 py-2 tracking-wide whitespace-nowrap">
                <span className="hidden xl:inline">Create Design System</span>
                <span className="hidden sm:inline xl:hidden">Create System</span>
                <span className="sm:hidden">Create<span className="sr-only"> System</span></span>
              </div>
            </button>
          ) : (
            /* Split-Chamber "Review & Export" with Export SVG */
            <button
              onClick={() => onNavigate('workspace')}
              className="group flex items-stretch rounded-xl bg-clay hover:bg-clay-deep text-white shadow-sm hover:shadow-md transition-all active:scale-[0.98] overflow-hidden shrink-0 cursor-pointer text-xs font-bold font-sans"
            >
              <div className="flex items-center justify-center px-2 lg:px-3 py-2 bg-black/10 group-hover:bg-black/15 border-r border-white/25 transition-colors">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </div>
              <div className="flex items-center justify-center px-2.5 lg:px-3 xl:px-4 py-2 tracking-wide whitespace-nowrap">
                <span className="hidden sm:inline">Review &amp; Export</span>
                <span className="sm:hidden">Export</span>
              </div>
            </button>
          )}

          {/* Far-Right Utility Controls (Shortcuts + Theme Switch) */}
          <div className="flex items-center gap-1.5 pl-1.5 ml-0.5 border-l border-black/[0.09] dark:border-white/[0.14] shrink-0">
            {onOpenShortcuts && (
              <button
                type="button"
                onClick={onOpenShortcuts}
                className="studio-preserve-light group hidden lg:inline-flex items-center justify-center gap-1.5 h-9 px-2.5 xl:px-3 rounded-full border border-black/[0.09] dark:border-white/[0.15] hover:border-black/20 dark:hover:border-white/25 bg-white/15 dark:bg-white/[0.04] hover:bg-white/35 dark:hover:bg-white/[0.12] backdrop-blur-md text-xs font-semibold text-ink/85 hover:text-ink transition-all active:scale-[0.98] cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] shrink-0"
                title="Keyboard Shortcuts"
                aria-label="Keyboard Shortcuts"
              >
                <Keyboard
                  className="w-4 h-4 text-ink/75 group-hover:text-clay transition-colors shrink-0"
                  aria-hidden="true"
                />
                <span className="hidden xl:inline">Shortcuts</span>
              </button>
            )}

            {/* Icon-only Light / Dark Mode Switch */}
            <button
              type="button"
              onClick={toggleTheme}
              disabled={isTransitioning}
              aria-pressed={theme === 'dark'}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="studio-preserve-light group inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/[0.09] dark:border-white/[0.15] hover:border-black/20 dark:hover:border-white/25 bg-white/15 dark:bg-white/[0.04] hover:bg-white/35 dark:hover:bg-white/[0.12] backdrop-blur-md text-ink/85 hover:text-ink transition-all active:scale-[0.96] cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] shrink-0 disabled:opacity-75"
            >
              {theme === 'dark' ? (
                <Sun
                  className="w-4 h-4 text-amber-400 transition-transform duration-300 group-hover:rotate-45 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <Moon
                  className="w-4 h-4 text-ink/75 group-hover:text-clay transition-transform duration-300 group-hover:-rotate-12 shrink-0"
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </div>
      </div>

      <UserProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        projectsCount={projectsCount}
        onNavigateToProjects={() => onNavigate('dashboard')}
        onStartNewDesign={onStartNewDesign}
      />
    </header>
  );
};
