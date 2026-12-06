import React from 'react';

export type BrandColor = 'red' | 'cream' | 'ink';

const COLOR_MAP: Record<BrandColor, string> = {
  red: '#C82E2E',
  cream: '#FFF4E3',
  ink: '#292421',
};

interface BrandMarkProps {
  variant?: 'horizontal' | 'stacked' | 'full';
  color?: BrandColor;
  className?: string;
}

/**
 * Geometric vector wordmark for「左一右二」following v1.1 spec:
 * - Bold angled-cut (斜切) geometric strokes
 * - Horizontal aspect ratio 5.33:1 (320 x 60)
 * - Strictly monochrome per placement (red / cream / ink), never stretched
 */
export const BrandWordmarkSvg: React.FC<{ color: BrandColor; className?: string }> = ({
  color,
  className = 'h-6 w-auto',
}) => {
  const fill = COLOR_MAP[color];
  return (
    <svg
      viewBox="0 0 320 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="左一右二"
    >
      {/* 左 */}
      <g fill={fill}>
        {/* Top horizontal bar with diagonal cut */}
        <polygon points="8,11 68,11 63,20 4,20" />
        {/* Left diagonal sweep */}
        <polygon points="27,5 38,5 21,54 9,54" />
        {/* 工 top */}
        <polygon points="31,26 65,26 61,34 27,34" />
        {/* 工 vertical */}
        <polygon points="43,32 53,32 51,48 41,48" />
        {/* 工 bottom */}
        <polygon points="23,46 69,46 65,55 19,55" />
      </g>

      {/* 一 */}
      <g fill={fill}>
        <polygon points="86,25 148,25 142,36 80,36" />
      </g>

      {/* 右 */}
      <g fill={fill}>
        {/* Top horizontal bar */}
        <polygon points="164,11 224,11 219,20 160,20" />
        {/* Diagonal sweep */}
        <polygon points="184,5 195,5 177,54 165,54" />
        {/* 口 frame */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M185 26H222L218 55H181L185 26ZM193 34L191 47H209L211 34H193Z"
        />
      </g>

      {/* 二 */}
      <g fill={fill}>
        {/* Upper shorter bar */}
        <polygon points="246,15 304,15 299,25 241,25" />
        {/* Lower wider bar */}
        <polygon points="239,40 314,40 308,51 233,51" />
      </g>
    </svg>
  );
};

export const BrandStackedSvg: React.FC<{ color: BrandColor; className?: string }> = ({
  color,
  className = 'w-12 h-12',
}) => {
  const fill = COLOR_MAP[color];
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="左一右二"
    >
      {/* Top row: 左 一 */}
      <g transform="translate(8, 12) scale(0.72)" fill={fill}>
        <polygon points="8,11 68,11 63,20 4,20" />
        <polygon points="27,5 38,5 21,54 9,54" />
        <polygon points="31,26 65,26 61,34 27,34" />
        <polygon points="43,32 53,32 51,48 41,48" />
        <polygon points="23,46 69,46 65,55 19,55" />
        <polygon points="84,25 144,25 138,36 78,36" />
      </g>
      {/* Bottom row: 右 二 */}
      <g transform="translate(8, 62) scale(0.72)" fill={fill}>
        <polygon points="8,11 68,11 63,20 4,20" />
        <polygon points="28,5 39,5 21,54 9,54" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M29 26H66L62 55H25L29 26ZM37 34L35 47H53L55 34H37Z"
        />
        <polygon points="88,15 142,15 137,25 83,25" />
        <polygon points="81,40 148,40 142,51 75,51" />
      </g>
    </svg>
  );
};

export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'horizontal',
  color = 'red',
  className = '',
}) => {
  const textColor = COLOR_MAP[color];

  if (variant === 'stacked') {
    return <BrandStackedSvg color={color} className={className || 'w-11 h-11'} />;
  }

  if (variant === 'horizontal') {
    return <BrandWordmarkSvg color={color} className={className || 'h-5 w-auto'} />;
  }

  return (
    <div
      className={`inline-flex flex-col items-center gap-1 select-none ${className}`}
      style={{ color: textColor }}
    >
      <div
        className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.14em]"
        style={{ fontFamily: 'var(--font-display-en)' }}
      >
        <span aria-hidden="true">★</span>
        <span>Fresh is best</span>
        <span aria-hidden="true">★</span>
      </div>
      <BrandWordmarkSvg color={color} className="h-[22px] w-auto" />
      <div className="text-[11px] font-medium tracking-[0.22em] opacity-90">
        烘焙 · 咖啡 · 甜品
      </div>
    </div>
  );
};
