import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  stacked?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  stacked = false,
  className = '',
}) => {
  const iconSize = size === 'lg' ? 54 : size === 'sm' ? 32 : 40;

  return (
    <div
      className={`inline-flex items-center select-none ${
        stacked ? 'flex-col gap-1' : 'gap-2'
      } ${className}`}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Piramal Learning University Emblem"
        className="shrink-0"
      >
        {/* Overlapping slate-navy circle (left/top) */}
        <circle cx="27" cy="29" r="22" fill="#4f5b66" fillOpacity="0.92" />
        {/* Overlapping coral-terracotta circle (right/bottom) */}
        <circle cx="38" cy="35" r="21" fill="#e45c44" fillOpacity="0.86" />
        {/* Overlap blend lens for authentic Piramal LU aesthetic */}
        <clipPath id="plu-overlap-clip">
          <circle cx="27" cy="29" r="22" />
        </clipPath>
        <circle
          cx="38"
          cy="35"
          r="21"
          fill="#6d3a3b"
          fillOpacity="0.55"
          clipPath="url(#plu-overlap-clip)"
        />
        {/* White sprouting tree/leaf motif */}
        <path
          d="M23 50 C25 40 31 30 43 18"
          stroke="#ffffff"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M30 37 C23 36 18 31 18 25 C25 25 30 30 30 37 Z"
          fill="#ffffff"
          fillOpacity="0.95"
        />
        <path
          d="M34 30 C29 24 30 16 35 12 C39 17 39 24 34 30 Z"
          fill="#ffffff"
          fillOpacity="0.92"
        />
        <path
          d="M35 33 C42 33 48 29 50 23 C43 22 37 26 35 33 Z"
          fill="#ffffff"
          fillOpacity="0.95"
        />
        <path
          d="M27 44 C20 44 15 41 13 36 C19 35 25 38 27 44 Z"
          fill="#ffffff"
          fillOpacity="0.88"
        />
        <circle cx="44" cy="17" r="2.2" fill="#ffffff" />
      </svg>

      <div className={`leading-tight ${stacked ? 'text-center' : 'text-left'}`}>
        <div
          className={`font-bold tracking-tight text-[#333333] dark:text-white ${
            size === 'lg'
              ? 'text-[24px] leading-[1.05]'
              : size === 'sm'
              ? 'text-[15px] leading-[1.05]'
              : 'text-[19px] leading-[1.02]'
          }`}
        >
          Piramal
        </div>
        <div
          className={`font-normal text-[#525d69] dark:text-gray-300 whitespace-nowrap ${
            size === 'lg'
              ? 'text-[14px]'
              : size === 'sm'
              ? 'text-[10px]'
              : 'text-[12px]'
          }`}
        >
          Learning University
        </div>
      </div>
    </div>
  );
};
