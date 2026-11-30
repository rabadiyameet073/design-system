import React from 'react';

export type StudioLoaderSize = 'xs' | 'sm' | 'md' | 'lg';

interface StudioLoaderProps {
  size?: StudioLoaderSize;
  className?: string;
  label?: string;
}

const SIZE_MAP: Record<StudioLoaderSize, number> = {
  xs: 18,
  sm: 36,
  md: 64,
  lg: 80
};

/**
 * Animated landscape & rising-sun loader used across all loading states.
 * Preserves the exact 64x64 coordinate geometry and scales proportionally.
 */
export const StudioLoader: React.FC<StudioLoaderProps> = ({
  size = 'md',
  className = '',
  label = 'Loading'
}) => {
  const px = SIZE_MAP[size];
  const scale = px / 64;

  return (
    <span
      role="status"
      aria-label={label}
      className={`inline-block relative shrink-0 align-middle select-none ${className}`}
      style={{ width: `${px}px`, height: `${px}px` }}
    >
      <span
        aria-hidden="true"
        className="dss-landscape-loader studio-preserve-light block"
        style={
          scale === 1
            ? undefined
            : {
                transform: `scale(${scale})`,
                transformOrigin: 'top left'
              }
        }
      />
    </span>
  );
};
