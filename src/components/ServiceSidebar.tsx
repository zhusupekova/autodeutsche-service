import { siteLink } from '../routes';
import React from 'react';
import { Check } from 'lucide-react';
import { COMPANY } from '../data/siteData';
import { FaPhoneAlt, FaWhatsapp } from './Icons';

interface ServiceSidebarProps {
  onNavigate: (path: string) => void;
}

export const ServiceSidebar: React.FC<ServiceSidebarProps> = ({ onNavigate }) => {
  const items = [
    { icon: import.meta.env.BASE_URL + 'images/serv-icon-originalparts.svg', label: '100% оригинальные запчасти' },
    { icon: import.meta.env.BASE_URL + 'images/serv-icon-servicing.svg', label: `ТО и сервис от ${COMPANY.serviceFrom}` },
    { icon: import.meta.env.BASE_URL + 'images/serv-icon-guaranteed.svg', label: 'Гарантия на все работы' },
    { icon: import.meta.env.BASE_URL + 'images/serv-icon-mot.svg', label: `Диагностика от ${COMPANY.diagnosticsFrom}` },
  ];

  return (
    <aside className="space-y-6">
      <div className="bg-sidebar-services text-white p-6 md:p-7 border-t-[4px] border-[#c4161c]">
        <ul className="space-y-5 list-none m-0 p-0">
          {items.map((item) => (
            <li key={item.label} className="flex items-center gap-4">
              <img
                src={item.icon}
                alt=""
                aria-hidden="true"
                className="w-10 h-10 object-contain shrink-0"
              />
              <span className="font-condensed font-semibold uppercase text-[17px] leading-snug text-white">
                {item.label}
              </span>
            </li>
          ))}
        </ul>

        <a
          href={siteLink('/contact#book')}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/contact#book');
          }}
          className="mt-7 block w-full text-center bg-[#c4161c] hover:bg-black text-white font-jura font-semibold text-[16px] py-3.5 transition-colors duration-200"
        >
          Записаться
        </a>

        <ul className="mt-6 pt-5 border-t border-white/20 space-y-2.5 list-none m-0 p-0 font-jura text-[15px] text-white/95">
          {[
            { label: 'Сервис и ремонт', path: '/servicing' },
            { label: 'Чип-тюнинг и дооснащение', path: '/performance' },
            { label: 'Помощь в продаже авто', path: '/about/selling-your-car' },
          ].map((link) => (
            <li key={link.label} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#c4161c] shrink-0" />
              <a
                href={siteLink(link.path)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.path);
                }}
                className="text-white/95 hover:text-[#c4161c] transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-[#eeeeee] p-6 border-t-[3px] border-black">
        <h3 className="font-condensed font-bold uppercase text-[22px] text-black mb-2">
          Связаться с нами
        </h3>
        <p className="font-jura text-[15px] text-[#333333] mb-4">
          Позвоните в рабочее время для быстрой консультации или записи автомобиля на сервис.
        </p>
        <a
          href={COMPANY.phoneHref}
          className="inline-flex items-center gap-2.5 font-condensed font-bold text-[24px] text-[#c4161c] hover:text-black transition-colors tabular-nums"
        >
          <FaPhoneAlt className="w-5 h-5" />
          <span>{COMPANY.phoneDisplay}</span>
        </a>
        <div className="mt-3">
          <a
            href={COMPANY.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1fa84f] hover:bg-black text-white font-jura font-semibold text-[14px] px-4 py-2 transition-colors"
          >
            <FaWhatsapp className="w-4 h-4" />
            <span>Написать в WhatsApp</span>
          </a>
        </div>
        <div className="mt-4 pt-4 border-t border-neutral-300 text-[14px] font-jura text-[#333333] space-y-1">
          <p className="m-0">
            <strong className="text-black">Пн – Пт:</strong> {COMPANY.hoursWeekdays}
          </p>
          <p className="m-0">
            <strong className="text-black">Суббота:</strong> {COMPANY.hoursSaturday}
          </p>
          <p className="m-0">
            <strong className="text-black">Воскресенье:</strong> {COMPANY.hoursSunday}
          </p>
        </div>
      </div>
    </aside>
  );
};
