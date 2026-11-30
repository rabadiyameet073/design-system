import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState
} from 'react';

export type StudioTheme = 'light' | 'dark';

interface TransitionSnapshot {
  outgoing: StudioTheme;
  incoming: StudioTheme;
  phase: 'entering' | 'parting';
  width: number;
  height: number;
  key: number;
}

interface StudioThemeContextValue {
  theme: StudioTheme;
  toggleTheme: () => void;
  setTheme: (next: StudioTheme) => void;
  isTransitioning: boolean;
}

const STORAGE_KEY = 'dss-studio-theme-v1';

const StudioThemeContext = createContext<StudioThemeContextValue>({
  theme: 'light',
  toggleTheme: () => {},
  setTheme: () => {},
  isTransitioning: false
});

export const useStudioTheme = () => useContext(StudioThemeContext);

function applyDocumentTheme(theme: StudioTheme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-studio-theme', theme);
  root.style.colorScheme = theme;
}

export const StudioThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<StudioTheme>(() => {
    if (typeof window === 'undefined') return 'light';
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Storage restricted
    }
    return 'light';
  });

  const [transition, setTransition] = useState<TransitionSnapshot | null>(null);
  const timersRef = useRef<number[]>([]);
  const transitionIdRef = useRef(0);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    applyDocumentTheme(theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Storage restricted
    }
  }, [theme]);

  useEffect(() => clearTimers, [clearTimers]);

  const startThemeSwitch = useCallback(
    (nextTheme: StudioTheme) => {
      if (nextTheme === theme) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion || typeof window === 'undefined') {
        clearTimers();
        setTransition(null);
        setThemeState(nextTheme);
        return;
      }

      clearTimers();
      transitionIdRef.current += 1;
      const runKey = transitionIdRef.current;

      const width = window.innerWidth || 1440;
      const height = window.innerHeight || 900;

      // 1. Cut-line + staggered diagonal partitions wipe in from bottom-left -> upper-right
      setTransition({
        outgoing: theme,
        incoming: nextTheme,
        phase: 'entering',
        width,
        height,
        key: runKey
      });

      // 2. Flip real document theme once diagonal partitions lock across screen
      const swapTimer = window.setTimeout(() => {
        setThemeState(nextTheme);
      }, 370);

      // 3. Part both halves diagonally outward from the bottom-left -> upper-right seam
      const partTimer = window.setTimeout(() => {
        setTransition((prev) =>
          prev && prev.key === runKey ? { ...prev, phase: 'parting' } : prev
        );
      }, 410);

      // 4. Clean unmount after partition reveal finishes
      const doneTimer = window.setTimeout(() => {
        setTransition((prev) => (prev && prev.key === runKey ? null : prev));
      }, 1060);

      timersRef.current.push(swapTimer, partTimer, doneTimer);
    },
    [clearTimers, theme]
  );

  const toggleTheme = useCallback(() => {
    startThemeSwitch(theme === 'light' ? 'dark' : 'light');
  }, [startThemeSwitch, theme]);

  // Exact bottom-left (0, H) -> upper-right (W, 0) angle in screen coordinates
  const angleDeg = transition
    ? -((Math.atan2(transition.height, transition.width) * 180) / Math.PI)
    : -32;
  const bandSize = transition
    ? Math.ceil(Math.hypot(transition.width, transition.height) * 1.45)
    : 2600;

  const isEnteringDark = transition?.incoming === 'dark';
  const partitionBg = isEnteringDark ? '#0B0C0F' : '#F6F4EE';
  const partitionAltBg = isEnteringDark ? '#111319' : '#ECE8DD';
  const hairlineColor = isEnteringDark
    ? 'rgba(243, 241, 236, 0.14)'
    : 'rgba(10, 10, 10, 0.12)';
  const beamCore = isEnteringDark ? '#F3F1EC' : '#0A0A0A';
  const beamAccent = isEnteringDark ? '#DF5D27' : '#B7410E';

  const upperStrips = [
    { delay: 90, alt: false },
    { delay: 45, alt: true },
    { delay: 0, alt: false }
  ];
  const lowerStrips = [
    { delay: 0, alt: true },
    { delay: 45, alt: false },
    { delay: 90, alt: true }
  ];

  return (
    <StudioThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme: startThemeSwitch,
        isTransitioning: Boolean(transition)
      }}
    >
      {children}

      {/* Kairn-Inspired Diagonal Cut-Line & Partition Theme Transition (Bottom-Left -> Upper-Right) */}
      {transition && (
        <div
          key={transition.key}
          aria-hidden="true"
          className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden select-none"
        >
          {/* Rotated Architectural Stage aligned strictly along Bottom-Left -> Upper-Right */}
          <div
            className="absolute left-1/2 top-1/2 flex flex-col"
            style={{
              width: `${bandSize}px`,
              height: `${bandSize}px`,
              transform: `translate(-50%, -50%) rotate(${angleDeg}deg)`
            }}
          >
            {/* Upper Diagonal Half (3 staggered partitions that peel up-left perpendicular to the cut) */}
            <div
              className="relative w-full h-1/2 flex flex-col justify-end overflow-visible will-change-transform"
              style={{
                transform:
                  transition.phase === 'parting'
                    ? 'translate3d(0, -108%, 0)'
                    : 'translate3d(0, 0, 0)',
                transition:
                  transition.phase === 'parting'
                    ? 'transform 600ms cubic-bezier(0.77, 0, 0.175, 1)'
                    : 'none',
                filter:
                  transition.phase === 'parting'
                    ? 'drop-shadow(0 18px 34px rgba(0, 0, 0, 0.28))'
                    : 'none'
              }}
            >
              {upperStrips.map((strip, idx) => (
                <div
                  key={`u-${idx}`}
                  className="w-full flex-1 will-change-transform"
                  style={{
                    backgroundColor: strip.alt ? partitionAltBg : partitionBg,
                    borderBottom: `1px solid ${
                      idx === upperStrips.length - 1 ? beamAccent : hairlineColor
                    }`,
                    transformOrigin: 'left center',
                    transform:
                      transition.phase === 'parting'
                        ? `translate3d(0, -${(2 - idx) * 14}px, 0) scaleX(1)`
                        : undefined,
                    transition:
                      transition.phase === 'parting'
                        ? `transform 520ms cubic-bezier(0.77, 0, 0.175, 1) ${strip.delay}ms`
                        : undefined,
                    animation:
                      transition.phase === 'entering'
                        ? `dssDiagonalWipeIn 270ms cubic-bezier(0.22, 1, 0.36, 1) ${strip.delay}ms both`
                        : 'none'
                  }}
                />
              ))}
            </div>

            {/* Central Bottom-Left -> Upper-Right Razor Cut-Line Beam */}
            <div
              className="relative w-full h-0 z-20 pointer-events-none"
              style={{
                opacity: transition.phase === 'parting' ? 0 : 1,
                transition: 'opacity 140ms ease-out'
              }}
            >
              {/* Soft luminous glow track */}
              <div
                className="absolute inset-x-0 -top-[3px] h-[6px]"
                style={{
                  background: beamAccent,
                  opacity: 0.28,
                  filter: 'blur(3px)',
                  transformOrigin: 'left center',
                  animation:
                    'dssDiagonalWipeIn 230ms cubic-bezier(0.16, 1, 0.3, 1) forwards'
                }}
              />
              {/* Crisp 2px core cut line */}
              <div
                className="absolute inset-x-0 -top-[1px] h-[2px]"
                style={{
                  background: `linear-gradient(90deg, ${beamAccent} 0%, ${beamCore} 55%, ${beamAccent} 100%)`,
                  transformOrigin: 'left center',
                  animation:
                    'dssDiagonalWipeIn 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards'
                }}
              />
            </div>

            {/* Lower Diagonal Half (3 staggered partitions that peel down-right perpendicular to the cut) */}
            <div
              className="relative w-full h-1/2 flex flex-col justify-start overflow-visible will-change-transform"
              style={{
                transform:
                  transition.phase === 'parting'
                    ? 'translate3d(0, 108%, 0)'
                    : 'translate3d(0, 0, 0)',
                transition:
                  transition.phase === 'parting'
                    ? 'transform 600ms cubic-bezier(0.77, 0, 0.175, 1)'
                    : 'none',
                filter:
                  transition.phase === 'parting'
                    ? 'drop-shadow(0 -18px 34px rgba(0, 0, 0, 0.28))'
                    : 'none'
              }}
            >
              {lowerStrips.map((strip, idx) => (
                <div
                  key={`l-${idx}`}
                  className="w-full flex-1 will-change-transform"
                  style={{
                    backgroundColor: strip.alt ? partitionAltBg : partitionBg,
                    borderTop: `1px solid ${idx === 0 ? beamCore : hairlineColor}`,
                    transformOrigin: 'left center',
                    transform:
                      transition.phase === 'parting'
                        ? `translate3d(0, ${idx * 14}px, 0) scaleX(1)`
                        : undefined,
                    transition:
                      transition.phase === 'parting'
                        ? `transform 520ms cubic-bezier(0.77, 0, 0.175, 1) ${strip.delay}ms`
                        : undefined,
                    animation:
                      transition.phase === 'entering'
                        ? `dssDiagonalWipeIn 270ms cubic-bezier(0.22, 1, 0.36, 1) ${strip.delay}ms both`
                        : 'none'
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </StudioThemeContext.Provider>
  );
};
