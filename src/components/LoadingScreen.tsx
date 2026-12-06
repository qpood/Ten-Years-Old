import React from 'react';
import { BrandMark } from './BrandMark';

interface LoadingScreenProps {
  fadingOut: boolean;
}

/**
 * Minimalist「左一右二」brand loading screen:
 * - Ink Black (#292421) rotating minimalist cake outline SVG (top-down 6-inch cake contour)
 * - Clean double-line editorial framing on Cream White (#FFF4E3) paper surface
 * - Exact copy "十年陪伴，正在装载..." centered directly beneath
 */
export const LoadingScreen: React.FC<LoadingScreenProps> = ({ fadingOut }) => {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="十年陪伴，正在装载"
      data-testid="loading-screen"
      className={`paper-surface absolute inset-0 z-40 flex flex-col items-center justify-between px-8 py-12 transition-opacity duration-300 ease-out ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Top quiet school hairline */}
      <div className="w-full max-w-[220px] pt-[env(safe-area-inset-top)] text-center">
        <div className="double-rule-top pt-2.5 text-[11px] font-bold tracking-[0.16em] text-[#756B63]">
          平阳新纪元学校 · 蓝田校区
        </div>
      </div>

      {/* Center rotating ink-black minimalist cake outline & copy */}
      <div className="flex flex-col items-center">
        <div className="relative flex h-28 w-28 items-center justify-center">
          <svg
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="animate-cake-spin h-24 w-24"
            aria-hidden="true"
          >
            {/* Outer delicate bakery turntable ring */}
            <circle
              cx="60"
              cy="60"
              r="52"
              stroke="#292421"
              strokeWidth="1.2"
              strokeDasharray="3 5"
              opacity="0.55"
            />

            {/* Minimalist scalloped 6-inch cake cream outline (8 petals) */}
            <path
              d="
                M 60 18
                C 69 18, 74 22, 77 27
                C 83 26, 90 29, 93 36
                C 96 42, 95 48, 93 53
                C 99 57, 102 64, 99 72
                C 97 78, 92 82, 86 83
                C 87 89, 83 96, 76 98
                C 70 100, 64 98, 60 95
                C 56 98, 50 100, 44 98
                C 37 96, 33 89, 34 83
                C 28 82, 23 78, 21 72
                C 18 64, 21 57, 27 53
                C 25 48, 24 42, 27 36
                C 30 29, 37 26, 43 27
                C 46 22, 51 18, 60 18
                Z
              "
              stroke="#292421"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* Inner smooth cake top contour */}
            <circle cx="60" cy="60" r="28" stroke="#292421" strokeWidth="1.6" />

            {/* 8 minimalist cream piping dots around the cake rim */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const cx = 60 + Math.cos(rad) * 35;
              const cy = 60 + Math.sin(rad) * 35;
              return (
                <circle
                  key={deg}
                  cx={cx.toFixed(1)}
                  cy={cy.toFixed(1)}
                  r="2.2"
                  stroke="#292421"
                  strokeWidth="1.6"
                  fill="none"
                />
              );
            })}

            {/* Minimalist cake slice guide & center candle circle */}
            <line x1="60" y1="38" x2="60" y2="47" stroke="#292421" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="60" y1="73" x2="60" y2="82" stroke="#292421" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="38" y1="60" x2="47" y2="60" stroke="#292421" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="73" y1="60" x2="82" y2="60" stroke="#292421" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="60" cy="60" r="8" stroke="#292421" strokeWidth="1.8" />
            <circle cx="60" cy="60" r="2" fill="#292421" />
          </svg>
        </div>

        {/* Exact requested loading copy directly below the SVG */}
        <p className="mt-5 text-[15px] font-medium tracking-[0.16em] text-[#292421]">
          十年陪伴，正在装载...
        </p>

        {/* Signature「一 / 二」minimal double rule beneath copy */}
        <div className="mt-4 w-24 double-rule-top" aria-hidden="true" />
      </div>

      {/* Restrained monochrome ink brand wordmark at bottom */}
      <div className="flex flex-col items-center gap-1.5 pb-[env(safe-area-inset-bottom)]">
        <BrandMark variant="horizontal" color="ink" className="h-[18px] w-auto opacity-85" />
        <span className="text-[10.5px] font-medium tracking-[0.22em] text-[#756B63]">
          烘焙 · 咖啡 · 甜品
        </span>
      </div>
    </div>
  );
};
