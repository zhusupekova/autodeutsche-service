import { siteLink } from '../routes';
import React, { useEffect, useState, useRef } from 'react';
import { HERO_SLIDES } from '../data/siteData';

interface HeroSliderProps {
  onNavigate: (path: string) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onNavigate }) => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 50) {
      setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    } else if (delta < -50) {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }
    touchStartX.current = null;
  };

  const slide = HERO_SLIDES[active];

  return (
    <section
      aria-label="Главный слайдер услуг"
      className="relative w-full h-[calc(100vh-76px)] lg:h-[calc(100vh-90px)] min-h-[580px] max-h-[900px] bg-black overflow-hidden select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Slides */}
      {HERO_SLIDES.map((s, idx) => (
        <div
          key={s.id}
          aria-hidden={idx !== active}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            idx === active ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={s.image}
            alt={s.imageAlt}
            className={`w-full h-full object-cover object-center transition-transform duration-[7500ms] ease-out ${
              idx === active ? 'scale-[1.04]' : 'scale-100'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/15" />
        </div>
      ))}

      {/* Active Slide Content */}
      <div className="relative z-20 h-full max-w-[1240px] mx-auto px-6 md:px-12 flex items-center justify-center sm:justify-start">
        <div key={slide.id} className="max-w-[780px] text-center sm:text-left pb-10">
          <h1 className="animate-hero-title font-condensed font-bold text-white text-[38px] leading-[42px] sm:text-[56px] sm:leading-[60px] md:text-[72px] md:leading-[74px] lg:text-[84px] lg:leading-[84px] tracking-normal [text-shadow:0_2px_14px_rgba(0,0,0,0.45)]">
            {slide.title}
          </h1>
          <p className="animate-hero-subtitle font-jura font-semibold text-white text-[16.5px] sm:text-[18px] leading-[25px] sm:leading-[30px] mt-6 max-w-[720px] [text-shadow:0_1px_10px_rgba(0,0,0,0.5)]">
            {slide.subtitle}
          </p>
          <div className="animate-hero-cta mt-8">
            <a
              href={siteLink(slide.ctaPath)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(slide.ctaPath);
              }}
              className="inline-block bg-[#c4161c] hover:bg-black text-white font-jura font-semibold text-[16px] leading-[50px] px-[45px] transition-colors duration-300"
            >
              {slide.ctaLabel}
            </a>
          </div>
        </div>
      </div>

      {/* Bridge Pagination Bullets */}
      <div
        className="absolute bottom-[40px] md:bottom-[52px] left-1/2 -translate-x-1/2 z-30 flex items-center gap-[22px]"
        role="tablist"
        aria-label="Переключение слайдов"
      >
        {HERO_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={idx === active}
            aria-label={`Перейти к слайду ${idx + 1}: ${s.title}`}
            onClick={() => setActive(idx)}
            className="w-8 h-8 inline-flex items-center justify-center group"
          >
            <span
              className={`block w-[9px] h-[9px] rounded-full border border-white transition-all duration-300 ${
                idx === active ? 'bg-white scale-110' : 'bg-transparent group-hover:bg-white/60'
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
};
