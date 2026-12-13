import React from 'react';

interface LogoMarkProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export const LogoMark: React.FC<LogoMarkProps> = ({ variant = 'dark', size = 'md' }) => {
  const strokeColor = variant === 'light' ? '#FAF8F4' : '#253439';
  const dim = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';

  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={dim}
      aria-hidden="true"
    >
      {/* Outer architectural frame */}
      <rect x="3" y="3" width="38" height="38" stroke="#C5A059" strokeWidth="1.5" />
      {/* Inner engineering corner ticks */}
      <path d="M9 9H15M9 9V15" stroke={strokeColor} strokeWidth="1.5" />
      <path d="M35 35H29M35 35V29" stroke={strokeColor} strokeWidth="1.5" />
      {/* Central geometric M */}
      <path
        d="M12.5 30V15L22 24.5L31.5 15V30"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Gold apex dot */}
      <circle cx="22" cy="12" r="1.75" fill="#C5A059" />
    </svg>
  );
};
