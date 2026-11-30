import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

interface IntroCurtainProps {
  /** Whether the intro curtain should play on initial mount */
  enabled?: boolean;
}

const INTRO_STRIPS = [
  { color: '#542f24', delay: '520ms' },
  { color: '#a85837', delay: '660ms' },
  { color: '#ce936f', delay: '800ms' },
  { color: '#eee2c9', delay: '940ms' },
  { color: '#f9f2dc', delay: '1080ms' }
];

const INTRO_HOLD_MS = 2950;
const INTRO_EXIT_MS = 960;

export const IntroCurtain: React.FC<IntroCurtainProps> = ({ enabled = true }) => {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => Boolean(enabled && !reduceMotion));
  const [isExiting, setIsExiting] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const dismiss = useCallback(() => {
    if (isExiting || !visible) return;
    clearTimers();
    setIsExiting(true);
    const hideId = window.setTimeout(() => {
      setVisible(false);
    }, INTRO_EXIT_MS);
    timersRef.current.push(hideId);
  }, [clearTimers, isExiting, visible]);

  useEffect(() => {
    if (reduceMotion) {
      clearTimers();
      setVisible(false);
      return;
    }
    if (!enabled) return;

    const autoExitId = window.setTimeout(() => {
      setIsExiting(true);
      const hideId = window.setTimeout(() => {
        setVisible(false);
      }, INTRO_EXIT_MS);
      timersRef.current.push(hideId);
    }, INTRO_HOLD_MS);

    timersRef.current.push(autoExitId);
    return clearTimers;
  }, [clearTimers, enabled, reduceMotion]);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dismiss, visible]);

  if (!visible || reduceMotion) return null;

  return (
    <div
      className={`dss-intro ${isExiting ? 'dss-intro-exit' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Design System Studio introduction"
    >
      <div className="dss-intro-content">
        <b className="dss-intro-word">Design System Studio</b>
        <div className="dss-intro-strips" aria-hidden="true">
          {INTRO_STRIPS.map((strip) => (
            <i
              key={strip.color}
              style={{
                backgroundColor: strip.color,
                ['--d' as string]: strip.delay
              }}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={dismiss}
        className="dss-intro-skip"
      >
        Skip intro ↗
      </button>
    </div>
  );
};
