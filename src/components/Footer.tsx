import { siteLink } from '../routes';
import React, { useEffect, useState } from 'react';
import { ChevronUp, ShieldCheck } from 'lucide-react';
import { COMPANY } from '../data/siteData';
import {
  FaEnvelope,
  FaGoogle,
  FaInstagram,
  FaMapPin,
  FaPhoneAlt,
  FaWhatsapp,
  TwoGisPin,
} from './Icons';
import { TrustpilotBadge } from './TrustpilotBadge';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      <footer id="colophon" className="bg-footer-swoosh text-white border-t-[3px] border-[#c4161c]">
        {/* Основной футер */}
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-[45px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 items-start">
            {/* Колонка 1: ЗАПИСАТЬСЯ */}
            <div>
              <h2 className="font-jura text-[21px] font-semibold uppercase text-white pb-2 mb-5 border-b border-[#c4161c]">
                ЗАПИСЬ И КОНТАКТЫ
              </h2>
              <div className="space-y-3 font-jura text-[17px] font-light">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-3 text-white hover:text-[#c4161c] transition-colors"
                >
                  <FaPhoneAlt className="w-[15px] h-[15px] text-[#c4161c] shrink-0" />
                  <span className="tabular-nums">{COMPANY.phoneDisplay}</span>
                </a>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white hover:text-[#1fa84f] transition-colors"
                >
                  <FaWhatsapp className="w-[16px] h-[16px] text-[#1fa84f] shrink-0" />
                  <span>WhatsApp консультация</span>
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3 text-white hover:text-[#c4161c] transition-colors break-all"
                >
                  <FaEnvelope className="w-[15px] h-[15px] text-[#c4161c] shrink-0" />
                  <span>{COMPANY.email}</span>
                </a>
                <a
                  href={siteLink('/contact#bishkek-location')}
                  onClick={(e) => handleNav(e, '/contact#bishkek-location')}
                  className="flex items-start gap-3 text-white hover:text-[#c4161c] transition-colors"
                >
                  <FaMapPin className="w-[15px] h-[15px] text-[#c4161c] shrink-0 mt-1.5" />
                  <span className="leading-snug">
                    {COMPANY.addressLine1},
                    <br />
                    {COMPANY.addressLine2}
                  </span>
                </a>
              </div>

              <div className="flex items-center gap-4 mt-6">
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 inline-flex items-center justify-center text-[#25d366] hover:text-white transition-colors"
                >
                  <FaWhatsapp className="w-[20px] h-[20px]" />
                </a>
                <a
                  href={COMPANY.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 inline-flex items-center justify-center text-[#e1306c] hover:text-white transition-colors"
                >
                  <FaInstagram className="w-[19px] h-[19px]" />
                </a>
                <a
                  href="https://2gis.kg/bishkek"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="2ГИС"
                  className="w-9 h-9 inline-flex items-center justify-center hover:opacity-80 transition-opacity"
                >
                  <TwoGisPin className="w-[20px] h-[20px]" />
                </a>
                <a
                  href="https://www.google.com/maps/search/Бишкек+ул+Льва+Толстого+102Б"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Карты"
                  className="w-9 h-9 inline-flex items-center justify-center text-[#8ab4f8] hover:text-white transition-colors"
                >
                  <FaGoogle className="w-[17px] h-[17px]" />
                </a>
              </div>
            </div>

            {/* Колонка 2: ГРАФИК РАБОТЫ */}
            <div>
              <h2 className="font-jura text-[21px] font-semibold uppercase text-white pb-2 mb-5 border-b border-[#c4161c]">
                ГРАФИК РАБОТЫ
              </h2>
              <div className="space-y-4 font-jura text-[16px] text-white/95 leading-relaxed">
                <p>
                  <strong className="font-bold text-white">Понедельник – Пятница:</strong>
                  <br />
                  <span className="tabular-nums">{COMPANY.hoursWeekdays}</span>
                </p>
                <p>
                  <strong className="font-bold text-white">Суббота:</strong>
                  <br />
                  <span className="tabular-nums">{COMPANY.hoursSaturday}</span>
                </p>
                <p>
                  <strong className="font-bold text-white">Воскресенье:</strong>
                  <br />
                  {COMPANY.hoursSunday}
                </p>
              </div>
            </div>

            {/* Колонка 3: ПОЛЕЗНОЕ */}
            <div>
              <h2 className="font-jura text-[21px] font-semibold uppercase text-white pb-2 mb-5 border-b border-[#c4161c]">
                ИНФОРМАЦИЯ
              </h2>
              <nav aria-label="Полезные ссылки">
                <ul className="space-y-2.5 list-none m-0 p-0 font-jura text-[16px]">
                  {[
                    { label: 'Обслуживание по маркам', path: '/servicing' },
                    { label: 'Диагностика авто', path: '/diagnostics' },
                    { label: 'База знаний', path: '/blog' },
                    { label: 'Политика конфиденциальности', path: '/privacy-policy' },
                    { label: 'Политика cookies', path: '/cookies-policy' },
                    { label: 'Контакты', path: '/contact' },
                  ].map((link) => (
                    <li key={link.label}>
                      <a
                        href={siteLink(link.path)}
                        onClick={(e) => handleNav(e, link.path)}
                        className="text-white/90 hover:text-[#c4161c] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Колонка 4: Лого и 2ГИС */}
            <div className="flex flex-col items-center text-center">
              <a href={siteLink('/')} onClick={(e) => handleNav(e, '/')} className="block">
                <img
                  src={import.meta.env.BASE_URL + 'images/logo-footer.svg'}
                  alt="AutoDeutsche Бишкек"
                  width={301}
                  height={94}
                  className="w-[260px] xl:w-[301px] max-w-full h-auto mx-auto"
                />
              </a>
              <p className="mt-3 font-jura text-[15px] text-white/90 leading-snug max-w-[290px]">
                Ведущий автосервис немецких автомобилей в{' '}
                <a
                  href={siteLink('/contact#bishkek-location')}
                  onClick={(e) => handleNav(e, '/contact#bishkek-location')}
                  className="text-white underline decoration-[#c4161c] underline-offset-4 hover:text-[#c4161c] transition-colors"
                >
                  Бишкеке
                </a>
                .
              </p>
              <div className="mt-5">
                <TrustpilotBadge variant="dark" />
              </div>
            </div>
          </div>
        </div>

        {/* Нижняя полоса */}
        <div className="bg-[#010101] border-t border-white/10">
          <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-5 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            <p className="text-[13px] font-jura text-white/75 leading-relaxed text-center lg:text-left m-0">
              &copy; 2026 AutoDeutsche Бишкек. {COMPANY.legalName}. {COMPANY.addressLine2},{' '}
              {COMPANY.addressLine1}. Все права защищены. Оплата наличными, картой (Элкарт / Visa /
              Mastercard) и по QR (ELQR / MBank).
            </p>

            {/* Знаки качества для рынка КР */}
            <div className="flex items-center justify-center lg:justify-end gap-5 flex-wrap font-condensed uppercase text-white">
              <div className="flex items-center gap-2 border border-white/25 px-3.5 py-2">
                <TwoGisPin className="w-6 h-6 shrink-0" />
                <div className="leading-none">
                  <div className="text-[14px] font-bold tracking-wide">2ГИС 4.8</div>
                  <div className="text-[10px] font-jura text-white/70 mt-0.5">186 отзывов</div>
                </div>
              </div>
              <div className="flex items-center gap-2 border border-white/25 px-3.5 py-2">
                <ShieldCheck className="w-6 h-6 text-[#c4161c] shrink-0" />
                <div className="leading-none">
                  <div className="text-[14px] font-bold tracking-wide">Гарантия</div>
                  <div className="text-[10px] font-jura text-white/70 mt-0.5">До 12 месяцев</div>
                </div>
              </div>
              <div className="flex items-center gap-2 border border-white/25 px-3.5 py-2">
                <div className="w-6 h-6 bg-[#c4161c] text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                  OEM
                </div>
                <div className="leading-none">
                  <div className="text-[14px] font-bold tracking-wide">100% Оригинал</div>
                  <div className="text-[10px] font-jura text-white/70 mt-0.5">Запчасти и масла</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Наверх */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Наверх"
        className={`fixed right-5 bottom-5 z-40 w-10 h-10 bg-[#c4161c] hover:bg-black text-white inline-flex items-center justify-center shadow-md transition-all duration-200 ${
          showTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ChevronUp className="w-5 h-5" />
      </button>
    </>
  );
};
