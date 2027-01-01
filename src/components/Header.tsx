import { siteLink } from '../routes';
import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { COMPANY, NAV_ITEMS } from '../data/siteData';
import { FaPhoneAlt } from './Icons';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileSub, setOpenMobileSub] = useState<string | null>(null);
  const [openDesktopMenu, setOpenDesktopMenu] = useState<string | null>(null);
  const closeTimeout = useRef<number | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDesktopMenu(null);
  }, [currentPath]);

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    if (path.startsWith('http') || path.startsWith('#demo') || path.startsWith('mailto:')) return;
    e.preventDefault();
    setMobileOpen(false);
    setOpenDesktopMenu(null);
    onNavigate(path);
  };

  const isActive = (path: string, children?: { path: string }[]) => {
    const cleanCurrent = currentPath.replace(/\/$/, '') || '/';
    const cleanPath = path.split('#')[0].replace(/\/$/, '') || '/';
    if (cleanCurrent === cleanPath) return true;
    if (children) {
      return children.some((c) => {
        const cp = c.path.split('#')[0].replace(/\/$/, '') || '/';
        return cp !== '/' && cleanCurrent === cp;
      });
    }
    return false;
  };

  const handleMouseEnter = (label: string) => {
    if (closeTimeout.current) window.clearTimeout(closeTimeout.current);
    setOpenDesktopMenu(label);
  };

  const handleMouseLeave = () => {
    closeTimeout.current = window.setTimeout(() => {
      setOpenDesktopMenu(null);
    }, 120);
  };

  return (
    <header
      id="masthead"
      className="sticky top-0 z-50 w-full bg-white border-b border-[#c4161c] shadow-[0_1px_6px_rgba(0,0,0,0.06)]"
    >
      <div className="max-w-[1440px] mx-auto px-4 lg:px-5 min-h-[76px] lg:min-h-[90px] flex items-center justify-between gap-3">
        {/* Logo */}
        <a
          href={siteLink('/')}
          onClick={(e) => handleLinkClick(e, '/')}
          className="shrink-0 flex items-center py-2"
          aria-label="AutoDeutsche Бишкек | Автосервис, ТО, Диагностика и Ремонт"
        >
          <img
            src={import.meta.env.BASE_URL + 'images/logo-header.svg'}
            alt="AutoDeutsche Бишкек"
            width={270}
            height={40}
            className="w-[180px] sm:w-[205px] xl:w-[240px] 2xl:w-[270px] h-auto object-contain"
          />
        </a>

        {/* Desktop Nav + Phone */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-5">
          <nav aria-label="Основная навигация">
            <ul className="flex items-center gap-0 xl:gap-0.5 list-none m-0 p-0">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.path, item.children);
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const isOpen = openDesktopMenu === item.label;

                if (item.isCta) {
                  return (
                    <li key={item.label} className="ml-2">
                      <a
                        href={siteLink(item.path)}
                        onClick={(e) => handleLinkClick(e, item.path)}
                        className="inline-flex items-center justify-center bg-[#c4161c] text-white hover:bg-black hover:text-white font-jura font-semibold text-[14px] xl:text-[15px] tracking-wide px-4 xl:px-5 h-[42px] transition-colors duration-200 whitespace-nowrap shrink-0"
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                }

                return (
                  <li
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => hasChildren && handleMouseEnter(item.label)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <a
                      href={siteLink(item.path)}
                      onClick={(e) => handleLinkClick(e, item.path)}
                      aria-expanded={hasChildren ? isOpen : undefined}
                      className={`inline-flex items-center gap-1 px-2 xl:px-2.5 2xl:px-3.5 h-[90px] font-jura text-[14px] xl:text-[15px] 2xl:text-[16px] font-normal transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        active ? 'text-[#c4161c]' : 'text-black hover:text-[#c4161c]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {hasChildren && (
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      )}
                    </a>

                    {hasChildren && isOpen && (
                      <ul
                        className="absolute left-0 top-full w-[265px] bg-white border-t-[3px] border-[#c4161c] shadow-[0_6px_18px_rgba(0,0,0,0.14)] py-1.5 list-none m-0 z-50"
                        onMouseEnter={() => handleMouseEnter(item.label)}
                        onMouseLeave={handleMouseLeave}
                      >
                        {item.children!.map((child) => {
                          const childActive = isActive(child.path);
                          return (
                            <li key={child.label}>
                              <a
                                href={siteLink(child.path)}
                                onClick={(e) => handleLinkClick(e, child.path)}
                                className={`block px-4 py-2.5 text-[14.5px] font-jura leading-snug border-b border-neutral-100 last:border-b-0 transition-colors ${
                                  childActive
                                    ? 'text-[#c4161c] bg-neutral-50'
                                    : 'text-black hover:text-[#c4161c] hover:bg-neutral-50'
                                }`}
                              >
                                {child.label}
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Phone widget */}
          <a
            href={COMPANY.phoneHref}
            className="hidden xl:inline-flex items-center gap-2 text-black hover:text-[#c4161c] transition-colors whitespace-nowrap shrink-0 pl-1"
            aria-label={`Позвонить в AutoDeutsche: ${COMPANY.phoneDisplay}`}
          >
            <FaPhoneAlt className="w-[14px] h-[14px] text-[#c4161c] shrink-0" />
            <span className="font-jura text-[16px] 2xl:text-[18px] font-medium tracking-tight tabular-nums">
              {COMPANY.phoneDisplay}
            </span>
          </a>
        </div>

        {/* Mobile Right Controls */}
        <div className="flex lg:hidden items-center gap-3">
          <a
            href={COMPANY.phoneHref}
            className="hidden sm:inline-flex items-center gap-1.5 text-black hover:text-[#c4161c] text-[15px] font-medium tabular-nums whitespace-nowrap"
          >
            <FaPhoneAlt className="w-3.5 h-3.5 text-[#c4161c]" />
            <span>{COMPANY.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
            className="w-11 h-11 inline-flex items-center justify-center text-black hover:text-[#c4161c] border border-neutral-200 transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-neutral-200 shadow-lg max-h-[calc(100vh-77px)] overflow-y-auto">
          <div className="px-5 py-3 border-b border-neutral-100 sm:hidden">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-2 text-black text-[17px] font-medium tabular-nums"
            >
              <FaPhoneAlt className="w-4 h-4 text-[#c4161c]" />
              <span>{COMPANY.phoneDisplay}</span>
            </a>
          </div>
          <nav aria-label="Мобильное меню" className="py-2">
            <ul className="list-none m-0 p-0">
              {NAV_ITEMS.map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const subOpen = openMobileSub === item.label;
                const active = isActive(item.path, item.children);

                if (item.isCta) {
                  return (
                    <li key={item.label} className="px-5 py-3">
                      <a
                        href={siteLink(item.path)}
                        onClick={(e) => handleLinkClick(e, item.path)}
                        className="block w-full text-center bg-[#c4161c] hover:bg-black text-white font-semibold py-3 transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                }

                return (
                  <li key={item.label} className="border-b border-neutral-100 last:border-b-0">
                    <div className="flex items-center justify-between">
                      <a
                        href={siteLink(item.path)}
                        onClick={(e) => handleLinkClick(e, item.path)}
                        className={`flex-1 px-5 py-3 text-[16px] font-jura ${
                          active ? 'text-[#c4161c] font-semibold' : 'text-black'
                        }`}
                      >
                        {item.label}
                      </a>
                      {hasChildren && (
                        <button
                          type="button"
                          onClick={() => setOpenMobileSub(subOpen ? null : item.label)}
                          aria-label={`Открыть подменю ${item.label}`}
                          aria-expanded={subOpen}
                          className="w-12 h-12 inline-flex items-center justify-center text-black hover:text-[#c4161c]"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${subOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                      )}
                    </div>
                    {hasChildren && subOpen && (
                      <ul className="bg-neutral-50 border-t-[2px] border-[#c4161c] list-none m-0 p-0">
                        {item.children!.map((child) => (
                          <li key={child.label}>
                            <a
                              href={siteLink(child.path)}
                              onClick={(e) => handleLinkClick(e, child.path)}
                              className="block pl-9 pr-5 py-2.5 text-[15px] text-neutral-800 hover:text-[#c4161c] border-b border-neutral-200/60 last:border-b-0"
                            >
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
};
