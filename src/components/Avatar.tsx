import React from 'react';

interface AvatarProps {
  initials: string;
  color?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  illustrated?: boolean;
  className?: string;
}

const SIZE_MAP = {
  xs: 'w-6 h-6 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-9 h-9 text-xs',
  lg: 'w-12 h-12 text-sm',
  xl: 'w-16 h-16 text-lg',
};

export const Avatar: React.FC<AvatarProps> = ({
  initials,
  color = '#12ccd8',
  size = 'sm',
  illustrated = false,
  className = '',
}) => {
  if (illustrated) {
    return (
      <div
        className={`${SIZE_MAP[size]} rounded-full overflow-hidden shrink-0 ring-1 ring-black/10 ${className}`}
        style={{ backgroundColor: '#1ad1dc' }}
        aria-label={initials}
      >
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <circle cx="32" cy="32" r="32" fill="#1ad1dc" />
          {/* Shoulders / shirt */}
          <path d="M12 64 C14 48 22 44 32 44 C42 44 50 48 52 64 Z" fill="#0d4f8b" />
          <path d="M27 44 L32 53 L37 44 Z" fill="#e8eef5" />
          {/* Neck */}
          <rect x="27" y="38" width="10" height="9" rx="3" fill="#f1c29b" />
          {/* Head */}
          <circle cx="32" cy="28" r="12" fill="#f6cca6" />
          {/* Hair */}
          <path
            d="M19 28 C19 16 25 12 34 12 C42 12 45 18 44 26 C42 20 35 19 28 21 C23 22 21 26 20 30 Z"
            fill="#1f2429"
          />
          {/* Eyes & smile */}
          <circle cx="28" cy="28" r="1.4" fill="#1f2429" />
          <circle cx="36" cy="28" r="1.4" fill="#1f2429" />
          <path
            d="M28 33.5 Q32 36.5 36 33.5"
            stroke="#a8684b"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`${SIZE_MAP[size]} rounded-full flex items-center justify-center font-semibold text-white shrink-0 select-none ${className}`}
      style={{ backgroundColor: color }}
      aria-label={initials}
    >
      {initials.slice(0, 2).toUpperCase()}
    </div>
  );
};
