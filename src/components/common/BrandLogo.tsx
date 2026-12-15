import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showTagline?: boolean;
  showBadge?: boolean;
  variant?: 'light' | 'dark';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showTagline = true,
  showBadge = true,
  variant = 'dark',
  className = '',
}) => {
  const isLight = variant === 'light';

  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
    hero: 'w-16 h-16',
  };

  const titleSizes = {
    sm: 'text-sm font-bold',
    md: 'text-base sm:text-lg font-bold tracking-tight',
    lg: 'text-2xl sm:text-3xl font-extrabold tracking-tight',
    hero: 'text-3xl sm:text-4xl font-extrabold tracking-tight',
  };

  const taglineSizes = {
    sm: 'text-[10px]',
    md: 'text-xs',
    lg: 'text-sm',
    hero: 'text-base',
  };

  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      <div className="flex items-center gap-2.5">
        <div
          className={`${iconSizes[size]} rounded-lg ${
            isLight
              ? 'bg-slate-900 border border-slate-900'
              : 'bg-slate-900 border border-slate-800'
          } p-1.5 flex items-center justify-center flex-shrink-0`}
        >
          <img
            src="/icons/icon-auto.svg"
            alt="Dad's Auto & Cab"
            className="w-full h-full object-contain"
          />
        </div>

        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className={`${titleSizes[size]} leading-tight`}>
              <span className={isLight ? 'font-bold text-slate-900' : 'font-semibold text-slate-100'}>
                Dad&apos;s
              </span>{' '}
              <span className={isLight ? 'text-amber-600 font-extrabold' : 'text-amber-400 font-extrabold'}>
                Auto &amp; Cab
              </span>
            </span>
          </div>

          {showTagline && (
            <p
              className={`${taglineSizes[size]} ${
                isLight ? 'text-slate-500' : 'text-slate-400'
              } font-medium tracking-normal flex items-center gap-1.5 mt-0.5`}
            >
              <span>Tirunelveli City Auto</span>
              <span className="opacity-50">•</span>
              <span>Metered Fares</span>
            </p>
          )}
        </div>
      </div>

      {showBadge && (
        <div
          className={`hidden sm:flex items-center gap-2 px-3 py-1 rounded-full text-xs border ${
            isLight
              ? 'bg-slate-50 border-slate-200 text-slate-700'
              : 'bg-slate-900/90 border-slate-800 text-slate-300'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
          <span className="font-semibold">Tirunelveli (TN 72)</span>
        </div>
      )}
    </div>
  );
};
