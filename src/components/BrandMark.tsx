import { useState } from 'react';
import zydLogo from '../assets/images/zyd_tv_logo_1797869512192.jpg';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export function BrandMark({ size = 'md', showWordmark = true }: BrandMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const boxClass =
    size === 'sm'
      ? 'h-8 w-8 rounded-lg'
      : size === 'lg'
        ? 'h-16 w-16 rounded-2xl'
        : 'h-9 w-9 rounded-[10px]';

  const textClass =
    size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap">
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-[#0A0D14] ring-1 ring-white/10 ${boxClass}`}
      >
        {!imgFailed ? (
          <img
            src={zydLogo}
            alt="شعار ZYD TV"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover scale-[1.18]"
          />
        ) : (
          <svg
            viewBox="0 0 36 36"
            className="h-2/3 w-2/3 text-amber-500"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 9h20l-9 9 9 9H8"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M18 13l7 5-7 5V13z" fill="currentColor" />
          </svg>
        )}
      </span>
      {showWordmark && (
        <span
          dir="ltr"
          className={`font-display font-bold tracking-tight text-[#F4F5F7] ${textClass}`}
        >
          ZYD <span className="text-amber-500">TV</span>
        </span>
      )}
    </span>
  );
}
