import { siteLink } from '../routes';
import React from 'react';

interface PageBannerProps {
  title: string;
  breadcrumbs: { label: string; path?: string }[];
  onNavigate: (path: string) => void;
}

export const PageBanner: React.FC<PageBannerProps> = ({ title, breadcrumbs, onNavigate }) => {
  return (
    <section className="bg-page-banner border-b-[5px] border-[#c4161c] min-h-[175px] md:min-h-[210px] flex items-center">
      <div className="max-w-[1400px] w-full mx-auto px-5 md:px-10 py-10">
        <nav aria-label="Навигационная цепочка" className="text-[14px] font-jura text-white/80 mb-2">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={`${crumb.label}-${idx}`}>
              {idx > 0 && (
                <span className="mx-2 text-[#c4161c] font-bold" aria-hidden="true">
                  /
                </span>
              )}
              {crumb.path ? (
                <a
                  href={siteLink(crumb.path)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(crumb.path!);
                  }}
                  className="text-white/85 hover:text-white transition-colors"
                >
                  {crumb.label}
                </a>
              ) : (
                <span className="text-white">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
        <h1 className="font-condensed font-bold uppercase text-white text-[32px] sm:text-[40px] md:text-[48px] leading-tight m-0">
          {title}
        </h1>
      </div>
    </section>
  );
};
