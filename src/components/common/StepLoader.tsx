import React from 'react';
import { StudioLoader } from './StudioLoader';

interface StepLoaderProps {
  label?: string;
}

export const StepLoader: React.FC<StepLoaderProps> = ({
  label = 'Loading design studio...'
}) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="w-full h-full min-h-[360px] flex flex-col items-center justify-center p-8 gap-4 select-none"
    >
      <StudioLoader size="md" label={label} />

      <div className="text-center space-y-1">
        <p className="text-xs font-semibold text-neutral-800 tracking-wide uppercase">
          {label}
        </p>
        <p className="text-[11px] text-neutral-500">
          Preparing responsive tokens &amp; preview modules
        </p>
      </div>
    </div>
  );
};
