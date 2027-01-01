import React from 'react';

interface TrustpilotBadgeProps {
  variant?: 'light' | 'dark';
}

export const TrustpilotBadge: React.FC<TrustpilotBadgeProps> = ({ variant = 'light' }) => {
  return (
    <a
      href="https://2gis.kg/bishkek"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Оставьте отзыв о нас в 2ГИС"
      className={`inline-flex items-center justify-center gap-2 h-[44px] px-5 border border-[#1fa84f] rounded-[3px] font-roboto text-[14px] transition-colors whitespace-nowrap ${
        variant === 'light'
          ? 'bg-white text-[#191919] hover:bg-[#1fa84f]/10'
          : 'bg-white text-[#191919] hover:bg-[#f3f4f6]'
      }`}
    >
      <span className="font-normal">Оцените нас в</span>
      <span className="inline-flex items-center gap-1">
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="#1fa84f" />
          <path
            d="M12 5.5c-2.6 0-4.7 2-4.7 4.6 0 3.4 4.7 8.4 4.7 8.4s4.7-5 4.7-8.4c0-2.6-2.1-4.6-4.7-4.6zm0 6.3a1.8 1.8 0 110-3.6 1.8 1.8 0 010 3.6z"
            fill="#ffffff"
          />
        </svg>
        <span className="font-bold tracking-tight text-[15px] text-[#111111]">2ГИС</span>
      </span>
      <span className="text-[13px] font-semibold text-[#1fa84f] tabular-nums">4.8 ★</span>
    </a>
  );
};
