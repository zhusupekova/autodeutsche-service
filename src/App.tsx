/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { siteLink, readRoute } from './routes';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { HomeSections } from './components/HomeSections';
import { ContactPage } from './components/ContactPage';
import { InnerPages } from './components/InnerPages';
import { Footer } from './components/Footer';

const BASE_TITLE = 'AutoDeutsche Бишкек | Автосервис, ТО, Диагностика и Ремонт';

const PAGE_TITLES: Record<string, string> = {
  '/': BASE_TITLE,
  '/about': `О компании — ${BASE_TITLE}`,
  '/about/history': `Наша история — ${BASE_TITLE}`,
  '/about/general-tips': `Полезные советы — ${BASE_TITLE}`,
  '/about/testimonials': `Отзывы клиентов — ${BASE_TITLE}`,
  '/about/selling-your-car': `Помощь в продаже авто — ${BASE_TITLE}`,
  '/servicing': `Обслуживание — ${BASE_TITLE}`,
  '/diagnostics': `Диагностика и техосмотр — AutoDeutsche Бишкек`,
  '/repairs': `Ремонт — ${BASE_TITLE}`,
  '/bodywork': `Кузовной ремонт — ${BASE_TITLE}`,
  '/performance': `Чип-тюнинг и дооснащение — ${BASE_TITLE}`,
  '/blog': `База знаний — ${BASE_TITLE}`,
  '/contact': `Контакты и запись — ${BASE_TITLE}`,
  '/privacy-policy': `Политика конфиденциальности — ${BASE_TITLE}`,
  '/cookies-policy': `Политика использования cookie — ${BASE_TITLE}`,
};

function normalizePath(raw: string): string {
  const clean = raw.replace(/\/$/, '') || '/';
  if (clean === '/car-servicing-london') return '/servicing';
  if (clean.startsWith('/car-servicing-london/')) {
    return clean.replace('/car-servicing-london/', '/servicing/');
  }
  if (clean === '/mot-test-centre-tottenham-hale') return '/diagnostics';
  if (clean === '/bodywork-repairs') return '/bodywork';
  if (clean === '/performance-upgrades') return '/performance';
  return clean;
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => readRoute().pathname);

  const scrollToHashOrTop = useCallback((hash: string) => {
    if (hash) {
      const id = hash.replace(/^#/, '');
      window.setTimeout(() => {
        const el =
          document.getElementById(id) ||
          (id === 'tottenham-hale' ? document.getElementById('bishkek-location') : null);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  const navigate = useCallback(
    (target: string) => {
      const [rawPath, hash = ''] = target.split('#');
      const nextPath = normalizePath(rawPath || '/');
      const fullUrl = hash ? `${nextPath}#${hash}` : nextPath;

      if (new URL(siteLink(fullUrl), window.location.href).href !== window.location.href) {
        try {
          window.history.pushState({}, '', siteLink(fullUrl));
        } catch {
          // Ignore pushState restrictions in sandboxed environments
        }
      }
      setPathname(nextPath);
      scrollToHashOrTop(hash);
    },
    [scrollToHashOrTop]
  );

  useEffect(() => {
    const onPop = () => {
      setPathname(readRoute().pathname);
      scrollToHashOrTop(readRoute().hash);
    };
    if (readRoute().hash) onPop();
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [scrollToHashOrTop]);

  const cleanPath = normalizePath(pathname);

  useEffect(() => {
    document.title = PAGE_TITLES[cleanPath] || BASE_TITLE;
  }, [cleanPath]);

  const isHome = cleanPath === '/';
  const isContact = cleanPath === '/contact';

  return (
    <div className="min-h-screen flex flex-col bg-white text-black font-jura overflow-x-clip">
      <Header currentPath={cleanPath} onNavigate={navigate} />

      <main id="content" className="flex-1 w-full">
        {isHome ? (
          <>
            <HeroSlider onNavigate={navigate} />
            <HomeSections onNavigate={navigate} />
          </>
        ) : isContact ? (
          <ContactPage onNavigate={navigate} />
        ) : (
          <InnerPages path={cleanPath} onNavigate={navigate} />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
