import { siteLink } from '../routes';
import React from 'react';
import { ArrowLeft, Check, ScanSearch } from 'lucide-react';
import {
  ARTICLES,
  COMPANY,
  REPAIR_CATEGORIES,
  REVIEWS,
  SERVICING_BRANDS,
} from '../data/siteData';
import { PageBanner } from './PageBanner';
import { ServiceSidebar } from './ServiceSidebar';
import {
  FaLongArrowRight,
  FaWhatsapp,
  GoldStar,
  GoogleColorG,
  TwoGisPin,
  VerifiedBadge,
} from './Icons';
import { TrustpilotBadge } from './TrustpilotBadge';

interface InnerPageProps {
  path: string;
  onNavigate: (path: string) => void;
}

const AVATAR_COLORS = [
  'bg-[#5c6bc0]',
  'bg-[#00897b]',
  'bg-[#ef6c00]',
  'bg-[#8e24aa]',
  'bg-[#1e88e5]',
  'bg-[#43a047]',
  'bg-[#d81b60]',
  'bg-[#3949ab]',
  'bg-[#00acc1]',
  'bg-[#6d4c41]',
];

export const InnerPages: React.FC<InnerPageProps> = ({ path, onNavigate }) => {
  const clean = path.replace(/\/$/, '') || '/';

  const navClick = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    onNavigate(target);
  };

  /* 1. ABOUT US */
  if (clean === '/about') {
    return (
      <div>
        <PageBanner
          title="О компании"
          breadcrumbs={[{ label: 'Главная', path: '/' }, { label: 'О компании' }]}
          onNavigate={onNavigate}
        />
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
          <div className="font-jura text-[16px] text-[#212121] leading-[1.7] space-y-5">
            <h2 className="font-condensed font-bold uppercase text-[30px] md:text-[34px] text-black leading-tight">
              Ведущий независимый сервис немецких автомобилей в Бишкеке
            </h2>
            <p>
              Построив свою работу на честности и репутации, AutoDeutsche завоевал доверие
              автовладельцев Кыргызстана благодаря высокой технической компетенции, качеству
              ремонта, внимательному отношению к каждому клиенту и прозрачной стоимости услуг.
            </p>
            <p>
              Независимость от официальных дилеров позволяет нам сохранять разумную ценовую
              политику без компромиссов в качестве. Мы подбираем оптимальные решения под конкретную
              задачу:
            </p>
            <ul className="list-disc ml-6 space-y-2">
              <li>
                Выполняем весь спектр работ по регламенту завода-изготовителя — с ощутимой экономией
                относительно дилерских расценок.
              </li>
              <li>
                Общаемся напрямую с владельцем, показываем реальное состояние узлов и заранее
                согласовываем смету до начала ремонта.
              </li>
            </ul>
            <p>
              В нашей команде работают профильные мастера с многолетним опытом обслуживания
              Mercedes-Benz, BMW, Audi, Volkswagen и Porsche, а также автомобилей, привезённых в
              Кыргызстан из США, Европы, Южной Кореи и ОАЭ.
            </p>
            <p>
              Опыт специалистов, современное дилерское диагностическое оборудование и доступ к
              оригинальной технической документации позволяют точно выявлять неисправности с первого
              раза, сокращать время простоя автомобиля и гарантировать надёжный результат.
            </p>
            <p>
              Мы используем оригинальные запчасти и проверенные OEM-аналоги, регулярно обновляем
              программное обеспечение диагностических комплексов и обслуживаем автомобили по адресу{' '}
              {COMPANY.addressShort}.
            </p>
            <div className="pt-4 pr-4 pb-4 max-w-[720px]">
              <img
                src={import.meta.env.BASE_URL + 'images/about-garage.svg'}
                alt="Сервисный центр AutoDeutsche Бишкек"
                className="w-full h-auto object-cover shadow-[16px_16px_0px_0px_#C4161C]"
              />
            </div>
          </div>
          <ServiceSidebar onNavigate={onNavigate} />
        </div>
      </div>
    );
  }

  /* 2. ABOUT SUBPAGES */
  if (clean === '/about/history') {
    return (
      <div>
        <PageBanner
          title="Наша история"
          breadcrumbs={[
            { label: 'Главная', path: '/' },
            { label: 'О нас', path: '/about' },
            { label: 'Наша история' },
          ]}
          onNavigate={onNavigate}
        />
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
          <div className="font-jura text-[16px] text-[#212121] leading-[1.7] space-y-5">
            <h2 className="font-condensed font-bold uppercase text-[30px] md:text-[34px] text-black">
              Репутация, построенная на рекомендациях в Бишкеке
            </h2>
            <p>
              Сервисный центр AutoDeutsche ({COMPANY.legalName}) создавался с простой и понятной
              целью — дать владельцам немецких автомобилей в Кыргызстане подлинную экспертизу
              дилерского уровня без завышенных счетов и формального отношения. С первых дней мы
              растём благодаря постоянным клиентам и рекомендациям знакомым.
            </p>
            <p>
              Со временем мы расширили направления от планового технического обслуживания до полной
              компьютерной диагностики, предпродажной проверки ввозных авто из США, Европы, Кореи и
              ОАЭ, кузовного ремонта, восстановления после ДТП, детейлинга и программного
              дооснащения. Сегодня мы принимаем клиентов в современном сервисном центре по адресу:{' '}
              {COMPANY.addressLine1}, {COMPANY.addressLine2}.
            </p>
            <img
              src={import.meta.env.BASE_URL + 'images/gallery/img-4820.svg'}
              alt="Цех обслуживания AutoDeutsche Бишкек"
              className="w-full max-w-[760px] h-auto object-cover mt-4"
            />
          </div>
          <ServiceSidebar onNavigate={onNavigate} />
        </div>
      </div>
    );
  }

  if (clean === '/about/general-tips') {
    return (
      <div>
        <PageBanner
          title="Полезные советы"
          breadcrumbs={[
            { label: 'Главная', path: '/' },
            { label: 'О нас', path: '/about' },
            { label: 'Полезные советы' },
          ]}
          onNavigate={onNavigate}
        />
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
          <div className="font-jura text-[16px] text-[#212121] leading-[1.7] space-y-6">
            <h2 className="font-condensed font-bold uppercase text-[30px] md:text-[34px] text-black">
              Как сохранить автомобиль в отличном состоянии в условиях Кыргызстана
            </h2>
            {[
              {
                title: 'Меняйте масло чаще с учётом города и климата',
                body: 'Жаркое лето в Бишкеке, пыль, пробки и перепады температур зимой создают повышенную нагрузку на двигатель. Для турбированных немецких моторов оптимальный интервал замены оригинального масла — каждые 7 000–8 000 км, а воздушного и салонного фильтров — на каждом ТО.',
              },
              {
                title: 'Не игнорируйте индикаторы на приборной панели',
                body: 'Жёлтый сигнал требует плановой диагностики в ближайшее время, красный — немедленной остановки. Своевременное чтение ошибок предотвращает переход мелкой неисправности датчика в дорогостоящий ремонт двигателя или трансмиссии.',
              },
              {
                title: 'Проверяйте авто перед поездками на Иссык-Куль и через Тоо-Ашуу',
                body: 'Горные перевалы серьёзно нагружают тормозную систему, охлаждение и АКПП. Перед дальней дорогой проверьте уровень антифриза, состояние тормозных колодок и дисков, давление в шинах и работу вентилятора охлаждения.',
              },
              {
                title: 'Следите за давлением в шинах и развал-схождением',
                body: 'После зимы и поездок по неровным участкам дорог проверяйте подвеску и углы установки колёс. Правильная геометрия снижает расход топлива, защищает шины от неравномерного износа и сохраняет устойчивость на трассе.',
              },
              {
                title: 'Делайте полную проверку свежепригнанного авто',
                body: 'Если автомобиль только прибыл из США, Европы, Кореи или ОАЭ, обязательно проведите компьютерную диагностику всех блоков, осмотр на подъёмнике, проверку толщины ЛКП и замену всех технических жидкостей под наш климат.',
              },
            ].map((tip) => (
              <div key={tip.title} className="bg-[#f5f5f5] p-6 border-t-[3px] border-[#c4161c]">
                <h3 className="font-condensed font-bold uppercase text-[22px] text-black mb-2">
                  {tip.title}
                </h3>
                <p className="m-0">{tip.body}</p>
              </div>
            ))}
          </div>
          <ServiceSidebar onNavigate={onNavigate} />
        </div>
      </div>
    );
  }

  if (clean === '/about/testimonials') {
    return (
      <div>
        <PageBanner
          title="Отзывы клиентов"
          breadcrumbs={[
            { label: 'Главная', path: '/' },
            { label: 'О нас', path: '/about' },
            { label: 'Отзывы клиентов' },
          ]}
          onNavigate={onNavigate}
        />
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10 pb-8 border-b border-neutral-200">
            <div>
              <h2 className="font-condensed font-bold uppercase text-[30px] md:text-[34px] text-black m-0">
                Проверенные отзывы в 2ГИС и Google
              </h2>
              <p className="font-jura text-[16px] text-[#333333] mt-1 mb-0">
                Рейтинг ОТЛИЧНО (4.8 / 5) &middot; На основе 186 отзывов автовладельцев Бишкека.
              </p>
            </div>
            <TrustpilotBadge variant="light" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REVIEWS.map((rev, idx) => (
              <article
                key={rev.name}
                className="bg-[#f8f8f8] border border-neutral-200 p-6 flex flex-col font-roboto"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                        AVATAR_COLORS[idx % AVATAR_COLORS.length]
                      }`}
                    >
                      {rev.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-bold text-[15px] text-black">{rev.name}</div>
                      <div className="text-[12px] text-neutral-500">{rev.date}</div>
                    </div>
                  </div>
                  {idx % 2 === 0 ? (
                    <TwoGisPin className="w-5 h-5" />
                  ) : (
                    <GoogleColorG className="w-5 h-5" />
                  )}
                </div>
                <div className="flex items-center gap-0.5 mb-3">
                  {Array.from({ length: rev.stars }).map((_, s) => (
                    <GoldStar key={s} className="w-4 h-4" />
                  ))}
                  <VerifiedBadge className="w-4 h-4 ml-1" />
                </div>
                <p className="text-[14.5px] leading-[1.6] text-neutral-800 whitespace-pre-line m-0">
                  {rev.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (clean === '/about/selling-your-car') {
    return (
      <div>
        <PageBanner
          title="Помощь в продаже авто"
          breadcrumbs={[
            { label: 'Главная', path: '/' },
            { label: 'О нас', path: '/about' },
            { label: 'Помощь в продаже авто' },
          ]}
          onNavigate={onNavigate}
        />
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
          <div className="font-jura text-[16px] text-[#212121] leading-[1.7] space-y-5">
            <h2 className="font-condensed font-bold uppercase text-[30px] md:text-[34px] text-black">
              Продайте немецкий или премиальный автомобиль уверенно и выгодно
            </h2>
            <p>
              Планируете продать Mercedes-Benz, Porsche, BMW, MINI, Audi, Volkswagen или другой
              автомобиль в Бишкеке? AutoDeutsche помогает с предпродажной подготовкой, объективной
              технической диагностикой и прозрачным отчётом о состоянии машины для будущего
              покупателя.
            </p>
            <p>
              Автомобиль с понятной сервисной историей и свежим диагностическим листом продаётся
              быстрее и без лишнего торга. Мы выполняем комплексную подготовку: плановое ТО,
              устранение мелких неисправностей, локальный кузовной ремонт, реставрацию дисков,
              полировку и химчистку салона.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={siteLink('/contact#book')}
                onClick={(e) => navClick(e, '/contact#book')}
                className="inline-block bg-[#c4161c] hover:bg-black text-white font-jura font-semibold px-8 py-3.5 transition-colors"
              >
                Оставить заявку
              </a>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#1fa84f] hover:bg-black text-white font-jura font-semibold px-6 py-3.5 transition-colors"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>Написать в WhatsApp</span>
              </a>
            </div>
          </div>
          <ServiceSidebar onNavigate={onNavigate} />
        </div>
      </div>
    );
  }

  /* 3. CAR SERVICING HUB */
  if (clean === '/servicing') {
    return (
      <div>
        <PageBanner
          title="Обслуживание"
          breadcrumbs={[{ label: 'Главная', path: '/' }, { label: 'Обслуживание' }]}
          onNavigate={onNavigate}
        />
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 py-14">
          <h2 className="font-condensed font-bold uppercase text-[28px] md:text-[38px] text-black text-center mb-10">
            Выберите марку вашего автомобиля
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICING_BRANDS.map((brand) => (
              <a
                key={brand.slug}
                href={siteLink(`/servicing/${brand.slug}`)}
                onClick={(e) => navClick(e, `/servicing/${brand.slug}`)}
                className="group bg-black overflow-hidden flex flex-col"
              >
                <div className="overflow-hidden aspect-[4/3] bg-neutral-900">
                  <img
                    src={brand.image}
                    alt={`Обслуживание ${brand.name}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex items-center justify-between text-white">
                  <h3 className="font-condensed font-semibold uppercase text-[24px] m-0 group-hover:text-[#c4161c] transition-colors">
                    {brand.name}
                  </h3>
                  <FaLongArrowRight className="w-5 h-5 text-[#c4161c] transition-transform group-hover:translate-x-1" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* 4. INDIVIDUAL BRAND SERVICING */
  if (clean.startsWith('/servicing/')) {
    const slug = clean.replace('/servicing/', '');
    const brand =
      SERVICING_BRANDS.find((b) => b.slug === slug) ||
      SERVICING_BRANDS[SERVICING_BRANDS.length - 1];
    const isAllMakes = brand.slug === 'all-makes';
    const bannerTitle = isAllMakes
      ? 'Обслуживание всех марок в Бишкеке'
      : `Сервис ${brand.name} в Бишкеке`;

    return (
      <div>
        <PageBanner
          title={bannerTitle}
          breadcrumbs={[
            { label: 'Главная', path: '/' },
            { label: 'Обслуживание', path: '/servicing' },
            { label: brand.name },
          ]}
          onNavigate={onNavigate}
        />
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
          <div className="font-jura text-[16px] text-[#212121] leading-[1.7] space-y-5">
            <img
              src={brand.image}
              alt={`Обслуживание ${brand.name} в AutoDeutsche Бишкек`}
              className="w-full max-w-[760px] aspect-[16/10] object-cover mb-4"
            />
            <h2 className="font-condensed font-bold uppercase text-[30px] md:text-[34px] text-black">
              {isAllMakes
                ? 'Специализированное обслуживание и ТО всех марок'
                : `Специализированный сервис ${brand.name} в Бишкеке`}
            </h2>
            <p>{brand.summary}</p>
            <p>
              Все работы выполняются строго по регламенту завода-изготовителя с использованием
              оригинальных запчастей и проверенных OEM-комплектующих. Мы ведём прозрачную историю
              обслуживания вашего автомобиля, фиксируем пробег и выдаём гарантию на выполненные
              работы.
            </p>
            <h3 className="font-condensed font-bold uppercase text-[24px] text-black pt-2">
              Что входит в обслуживание
            </h3>
            <ul className="space-y-2.5 list-none m-0 p-0">
              {brand.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-[#c4161c] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 flex flex-wrap gap-4">
              <a
                href={siteLink('/contact#book')}
                onClick={(e) => navClick(e, '/contact#book')}
                className="bg-[#c4161c] hover:bg-black text-white font-jura font-semibold px-8 py-3.5 transition-colors"
              >
                {isAllMakes ? 'Записаться на ТО' : `Записать ${brand.name}`}
              </a>
              <a
                href={siteLink('/servicing')}
                onClick={(e) => navClick(e, '/servicing')}
                className="bg-black hover:bg-[#c4161c] text-white font-jura font-medium px-8 py-3.5 transition-colors"
              >
                Все марки
              </a>
            </div>
          </div>
          <ServiceSidebar onNavigate={onNavigate} />
        </div>
      </div>
    );
  }

  /* 5. DIAGNOSTICS PAGE (replaces UK MOT) */
  if (clean === '/diagnostics') {
    return (
      <div>
        <PageBanner
          title="Компьютерная диагностика и техосмотр"
          breadcrumbs={[{ label: 'Главная', path: '/' }, { label: 'Диагностика' }]}
          onNavigate={onNavigate}
        />
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
          <div className="font-jura text-[16px] text-[#212121] leading-[1.7] space-y-6">
            <div className="flex flex-col sm:flex-row items-center gap-6 bg-[#eeeeee] p-6 border-t-[4px] border-[#c4161c]">
              <div className="w-[104px] h-[104px] bg-black border-[4px] border-[#c4161c] flex flex-col items-center justify-center shrink-0 text-white">
                <ScanSearch className="w-10 h-10 text-[#c4161c]" aria-hidden="true" />
                <span className="font-condensed font-bold text-[12px] uppercase tracking-wider mt-1">
                  от {COMPANY.diagnosticsFrom}
                </span>
              </div>
              <h2 className="font-condensed font-bold text-[22px] md:text-[27px] text-black leading-snug m-0">
                Точная диагностика дилерского уровня — для плановой проверки, поиска неисправностей
                и перед покупкой автомобиля в Кыргызстане.
              </h2>
            </div>

            <div>
              <h3 className="font-condensed font-bold uppercase text-[26px] md:text-[28px] text-black mb-3">
                Компьютерная диагностика от {COMPANY.diagnosticsFrom}
              </h3>
              <p>
                В AutoDeutsche Бишкек мы используем профильные диагностические комплексы для
                Mercedes-Benz, BMW, Audi, Volkswagen, Porsche и других марок. Это позволяет не
                просто «прочитать и стереть ошибки», а увидеть реальные параметры работы двигателя,
                коробки передач, электроники, топливной системы и проверить достоверность пробега.
              </p>
              <p>
                По итогам проверки вы получаете понятный диагностический лист с перечнем выявленных
                замечаний, приоритетами (что нужно сделать срочно, а что — планово) и предварительным
                расчётом стоимости в сомах.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href={siteLink('/contact#book')}
                  onClick={(e) => navClick(e, '/contact#book')}
                  className="inline-block bg-[#c4161c] hover:bg-black text-white font-jura font-semibold px-8 py-3.5 transition-colors"
                >
                  Записаться на диагностику
                </a>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1fa84f] hover:bg-black text-white font-jura font-semibold px-6 py-3.5 transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>Написать в WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="bg-[#f8f8f8] border border-neutral-200 p-6">
              <h3 className="font-condensed font-bold uppercase text-[24px] text-black mb-2">
                Проверка автомобиля перед покупкой (местные и привозные авто)
              </h3>
              <p className="mb-4">
                Покупаете машину в Бишкеке, на авторынке или забираете свежий автомобиль из США,
                Европы, Южной Кореи или ОАЭ? Приезжайте на комплексную проверку перед сделкой: мы
                оценим реальное состояние кузова, двигателя, трансмиссии, ходовой части и
                электроники, чтобы вы не столкнулись со скрытыми вложениями.
              </p>
              <a
                href={siteLink('/contact#book')}
                onClick={(e) => navClick(e, '/contact#book')}
                className="inline-block bg-black hover:bg-[#c4161c] text-white font-jura font-medium px-7 py-3 transition-colors"
              >
                Заказать проверку перед покупкой
              </a>
            </div>

            <div>
              <h3 className="font-condensed font-bold uppercase text-[26px] md:text-[28px] text-black mb-3">
                Какие системы мы проверяем
              </h3>
              <p>
                В рамках комплексной диагностики и технического осмотра в нашем сервисном центре
                мастера тщательно проверяют:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 list-none m-0 p-0 mt-4">
                {[
                  'Все электронные блоки управления (ЭБУ)',
                  'Двигатель, топливную систему и наддув',
                  'АКПП, DSG, вариатор и полный привод',
                  'Тормозные диски, колодки, суппорты и ABS',
                  'Рулевое управление и элементы подвески',
                  'Пневмоподвеску и амортизаторы',
                  'Систему охлаждения, кондиционер и печку',
                  'Уровень и состояние всех техжидкостей',
                  'Аккумулятор, генератор и стартер',
                  'Оптику, освещение и датчики безопасности',
                  'Выхлопную систему, катализаторы и утечки',
                  'Кузов, геометрию, днище и следы коррозии',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#c4161c] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ServiceSidebar onNavigate={onNavigate} />
        </div>
      </div>
    );
  }

  /* 6. REPAIRS HUB */
  if (clean === '/repairs') {
    return (
      <div>
        <PageBanner
          title="Ремонт"
          breadcrumbs={[{ label: 'Главная', path: '/' }, { label: 'Ремонт' }]}
          onNavigate={onNavigate}
        />
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
          <div>
            <h2 className="font-condensed font-bold uppercase text-[28px] md:text-[34px] text-black mb-7">
              Какой вид ремонта вас интересует?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {REPAIR_CATEGORIES.map((cat) => (
                <div
                  key={cat.slug}
                  className="bg-black text-white p-7 flex flex-col border-t-[4px] border-[#c4161c]"
                >
                  <h3 className="font-condensed font-bold uppercase text-[25px] text-white mb-3">
                    {cat.title}
                  </h3>
                  <p className="font-jura text-[15.5px] text-white/90 leading-relaxed flex-1 mb-6">
                    {cat.shortDesc}
                  </p>
                  <a
                    href={siteLink(`/repairs/${cat.slug}`)}
                    onClick={(e) => navClick(e, `/repairs/${cat.slug}`)}
                    className="inline-flex items-center gap-2 self-start bg-[#c4161c] hover:bg-[#991c21] text-white font-jura font-medium px-6 py-2.5 transition-colors"
                  >
                    <span>Подробнее</span>
                    <FaLongArrowRight className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>

            <div className="bg-[#eeeeee] p-7 mt-8">
              <h3 className="font-condensed font-bold uppercase text-[26px] text-black mb-2">
                Нужна консультация мастера?
              </h3>
              <p className="font-jura text-[16px] text-[#212121] mb-4">
                Не уверены, какие именно работы потребуются? Свяжитесь с нами — осмотрим автомобиль,
                объясним причину неисправности и составим прозрачную смету.
              </p>
              <a
                href={siteLink('/contact')}
                onClick={(e) => navClick(e, '/contact')}
                className="inline-block bg-black hover:bg-[#c4161c] text-white font-jura font-medium px-7 py-3 transition-colors"
              >
                Перейти к контактам
              </a>
            </div>
          </div>
          <ServiceSidebar onNavigate={onNavigate} />
        </div>
      </div>
    );
  }

  /* 7. REPAIR SUBPAGES */
  if (clean.startsWith('/repairs/')) {
    const slug = clean.replace('/repairs/', '');
    const cat = REPAIR_CATEGORIES.find((c) => c.slug === slug) || REPAIR_CATEGORIES[0];
    return (
      <div>
        <PageBanner
          title={cat.title}
          breadcrumbs={[
            { label: 'Главная', path: '/' },
            { label: 'Ремонт', path: '/repairs' },
            { label: cat.title },
          ]}
          onNavigate={onNavigate}
        />
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
          <div className="font-jura text-[16px] text-[#212121] leading-[1.7] space-y-5">
            {cat.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <ul className="space-y-2.5 list-none m-0 p-0 pt-2">
              {cat.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-[#c4161c] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 flex flex-wrap gap-4">
              <a
                href={siteLink('/contact#book')}
                onClick={(e) => navClick(e, '/contact#book')}
                className="inline-block bg-[#c4161c] hover:bg-black text-white font-jura font-semibold px-8 py-3.5 transition-colors"
              >
                Запросить расчёт
              </a>
              <a
                href={siteLink('/repairs')}
                onClick={(e) => navClick(e, '/repairs')}
                className="inline-block bg-black hover:bg-[#c4161c] text-white font-jura font-medium px-8 py-3.5 transition-colors"
              >
                Все виды ремонта
              </a>
            </div>
          </div>
          <ServiceSidebar onNavigate={onNavigate} />
        </div>
      </div>
    );
  }

  /* 8. BODYWORK REPAIRS */
  if (clean === '/bodywork') {
    return (
      <div>
        <PageBanner
          title="Кузовной ремонт"
          breadcrumbs={[{ label: 'Главная', path: '/' }, { label: 'Кузовной ремонт' }]}
          onNavigate={onNavigate}
        />
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
          <div className="font-jura text-[16px] text-[#212121] leading-[1.7] space-y-5">
            <img
              src={import.meta.env.BASE_URL + 'images/service-bodywork.svg'}
              alt="Кузовной ремонт в AutoDeutsche Бишкек"
              className="w-full max-w-[760px] aspect-[3/2] object-cover mb-2"
            />
            <h2 className="font-condensed font-bold uppercase text-[26px] md:text-[30px] text-black leading-snug">
              Выполняем полный спектр кузовных и малярных работ, возвращая автомобилю заводской вид.
            </h2>
            <p>
              От небольших царапин, сколов и парковочных вмятин до сложного восстановления геометрии
              кузова после ДТП или ремонта привозных автомобилей — наши мастера работают аккуратно и
              с соблюдением технологии.
            </p>
            <p className="font-semibold text-black mb-2">Наши услуги по кузовному ремонту:</p>
            <ul className="space-y-2 list-none m-0 p-0">
              {[
                'Восстановление кузова после ДТП',
                'Удаление вмятин (в том числе локальное)',
                'Устранение царапин, сколов и потёртостей',
                'Ремонт, пайка и замена бамперов',
                'Рихтовка и замена кузовных элементов',
                'Покраска в камере и компьютерный подбор цвета',
                'Реставрация и покраска литых дисков',
                'Ремонт по страховым случаям (ОСАГО / КАСКО)',
                'Полировка и защита лакокрасочного покрытия',
              ].map((s) => (
                <li key={s} className="flex items-center gap-2.5">
                  <Check className="w-5 h-5 text-[#c4161c] shrink-0" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <p>
              Мы применяем качественные лакокрасочные материалы и точный подбор оттенка, чтобы
              восстановленные детали не отличались от заводского покрытия даже на ярком солнце.
            </p>
            <p>
              Свяжитесь с нами или отправьте фото повреждений в WhatsApp для предварительной оценки
              стоимости и сроков ремонта.
            </p>
            <div className="bg-[#eeeeee] p-6 mt-6">
              <h3 className="font-condensed font-bold uppercase text-[24px] text-black mb-2">
                Хотите узнать больше?
              </h3>
              <p className="mb-4">
                Загляните в нашу Базу знаний — там собраны практические статьи об уходе за
                автомобилем и подготовке к эксплуатации в Кыргызстане.
              </p>
              <a
                href={siteLink('/blog')}
                onClick={(e) => navClick(e, '/blog')}
                className="inline-block bg-black hover:bg-[#c4161c] text-white font-jura font-medium px-7 py-3 transition-colors"
              >
                Перейти в Базу знаний
              </a>
            </div>
          </div>
          <ServiceSidebar onNavigate={onNavigate} />
        </div>
      </div>
    );
  }

  /* 9. PERFORMANCE UPGRADES */
  if (clean === '/performance') {
    return (
      <div>
        <PageBanner
          title="Чип-тюнинг и дооснащение"
          breadcrumbs={[{ label: 'Главная', path: '/' }, { label: 'Чип-тюнинг и дооснащение' }]}
          onNavigate={onNavigate}
        />
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
          <div className="font-jura text-[16px] text-[#212121] leading-[1.7] space-y-5">
            <img
              src={import.meta.env.BASE_URL + 'images/hero-merc.svg'}
              alt="Чип-тюнинг и дооснащение Mercedes-AMG в Бишкеке"
              className="w-full max-w-[760px] aspect-[16/10] object-cover mb-2"
            />
            <h2 className="font-condensed font-bold uppercase text-[30px] md:text-[34px] text-black">
              Раскройте потенциал автомобиля без ущерба для ресурса
            </h2>
            <p>
              Нужна консультация по безопасному увеличению мощности, оптимизации отклика педали газа
              или адаптации автомобиля из США и Кореи под стандарты Кыргызстана? Наши специалисты
              подбирают проверенные решения под конкретный двигатель и стиль вождения.
            </p>
            <p>
              Мы выполняем индивидуальный чип-тюнинг (Stage 1 / Stage 2), настройку ПО коробок
              передач, доработку подвески и тормозных систем, установку выхлопных систем, а также
              кодирование скрытых функций и русификацию мультимедиа для Mercedes-AMG, BMW M, Audi
              S/RS, Porsche и Volkswagen.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={siteLink('/contact#book')}
                onClick={(e) => navClick(e, '/contact#book')}
                className="inline-block bg-[#c4161c] hover:bg-black text-white font-jura font-semibold px-8 py-3.5 transition-colors"
              >
                Узнать стоимость
              </a>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#1fa84f] hover:bg-black text-white font-jura font-semibold px-6 py-3.5 transition-colors"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>Консультация в WhatsApp</span>
              </a>
            </div>
          </div>
          <ServiceSidebar onNavigate={onNavigate} />
        </div>
      </div>
    );
  }

  /* 10. KNOWLEDGE BASE / BLOG */
  if (clean === '/blog') {
    return (
      <div>
        <PageBanner
          title="База знаний"
          breadcrumbs={[{ label: 'Главная', path: '/' }, { label: 'База знаний' }]}
          onNavigate={onNavigate}
        />
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="bg-white border border-neutral-200 flex flex-col group"
              >
                <div className="relative overflow-hidden aspect-[3/2] bg-neutral-100">
                  <a
                    href={siteLink(`/articles/${article.slug}`)}
                    onClick={(e) => navClick(e, `/articles/${article.slug}`)}
                    className="block w-full h-full"
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </a>
                  <div className="absolute top-4 left-4 bg-[#c4161c] text-white px-3 py-1.5 font-condensed font-semibold uppercase text-[14px]">
                    {article.day} {article.month}
                  </div>
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <h2 className="font-condensed font-semibold text-[22px] leading-snug text-black mb-3">
                    <a
                      href={siteLink(`/articles/${article.slug}`)}
                      onClick={(e) => navClick(e, `/articles/${article.slug}`)}
                      className="text-black hover:text-[#c4161c] transition-colors"
                    >
                      {article.title}
                    </a>
                  </h2>
                  <p className="font-jura text-[15px] text-[#333333] leading-[1.6] mb-6 flex-1">
                    {article.excerpt}
                  </p>
                  <a
                    href={siteLink(`/articles/${article.slug}`)}
                    onClick={(e) => navClick(e, `/articles/${article.slug}`)}
                    className="inline-block self-start bg-black hover:bg-[#c4161c] text-white font-jura font-medium text-[14px] px-6 py-2.5 transition-colors"
                  >
                    Читать далее
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* 11. ARTICLE DETAIL */
  if (clean.startsWith('/articles/')) {
    const slug = clean.replace('/articles/', '');
    const article = ARTICLES.find((a) => a.slug === slug) || ARTICLES[0];
    return (
      <div>
        <PageBanner
          title={article.title}
          breadcrumbs={[
            { label: 'Главная', path: '/' },
            { label: 'База знаний', path: '/blog' },
            { label: article.dateFull },
          ]}
          onNavigate={onNavigate}
        />
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
          <article className="font-jura text-[16px] text-[#212121] leading-[1.75] space-y-5">
            <p className="text-[14px] text-[#c4161c] font-semibold uppercase tracking-wide m-0">
              Опубликовано {article.dateFull} &middot; AutoDeutsche Бишкек
            </p>
            <img
              src={article.image}
              alt={article.title}
              className="w-full max-h-[460px] object-cover"
            />
            {article.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div className="pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
              <a
                href={siteLink('/blog')}
                onClick={(e) => navClick(e, '/blog')}
                className="inline-flex items-center gap-2 text-black hover:text-[#c4161c] font-semibold transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Назад к Базе знаний</span>
              </a>
              <a
                href={siteLink('/contact#book')}
                onClick={(e) => navClick(e, '/contact#book')}
                className="bg-[#c4161c] hover:bg-black text-white font-semibold px-7 py-3 transition-colors"
              >
                Записать автомобиль
              </a>
            </div>
          </article>
          <ServiceSidebar onNavigate={onNavigate} />
        </div>
      </div>
    );
  }

  /* 12. PRIVACY / COOKIES POLICY */
  if (clean === '/privacy-policy' || clean === '/cookies-policy') {
    const isCookies = clean === '/cookies-policy';
    return (
      <div>
        <PageBanner
          title={isCookies ? 'Политика использования cookie' : 'Политика конфиденциальности'}
          breadcrumbs={[
            { label: 'Главная', path: '/' },
            { label: isCookies ? 'Политика cookie' : 'Политика конфиденциальности' },
          ]}
          onNavigate={onNavigate}
        />
        <div className="max-w-[1000px] mx-auto px-5 md:px-10 py-12 font-jura text-[16px] text-[#212121] leading-[1.7] space-y-5">
          <p>
            {COMPANY.legalName} (адрес: {COMPANY.addressLine1}, {COMPANY.addressLine2}) уважает
            право пользователей на неприкосновенность частной жизни и обрабатывает персональные
            данные в соответствии с законодательством Кыргызской Республики об информации
            персонального характера.
          </p>
          {isCookies ? (
            <p>
              Наш сайт использует только необходимые технические функции браузера для корректной
              навигации, отображения карты проезда и отправки формы записи. Вы можете в любой момент
              изменить настройки файлов cookie в своём браузере.
            </p>
          ) : (
            <p>
              Когда вы оставляете заявку на сайте, звоните по номеру{' '}
              <span className="tabular-nums">{COMPANY.phoneDisplay}</span>, пишете в WhatsApp или на{' '}
              {COMPANY.email}, мы получаем только те контактные данные и сведения об автомобиле,
              которые необходимы для расчёта стоимости, проведения диагностики, ТО или ремонта и
              связи по вашему обращению. Мы не передаём и не продаём персональные данные третьим
              лицам.
            </p>
          )}
          <p>
            По вопросам обработки персональных данных вы можете написать на{' '}
            <a href={`mailto:${COMPANY.email}`} className="text-[#c4161c] hover:underline">
              {COMPANY.email}
            </a>{' '}
            или позвонить по телефону{' '}
            <a href={COMPANY.phoneHref} className="text-[#c4161c] hover:underline tabular-nums">
              {COMPANY.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </div>
    );
  }

  /* 13. NOT FOUND FALLBACK */
  return (
    <div>
      <PageBanner
        title="Страница не найдена"
        breadcrumbs={[{ label: 'Главная', path: '/' }, { label: '404' }]}
        onNavigate={onNavigate}
      />
      <div className="max-w-[900px] mx-auto px-5 md:px-10 py-16 text-center font-jura space-y-5">
        <p className="text-[18px] text-[#212121]">
          Запрашиваемая страница не найдена или была перемещена.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={siteLink('/')}
            onClick={(e) => navClick(e, '/')}
            className="bg-[#c4161c] hover:bg-black text-white font-semibold px-8 py-3.5 transition-colors"
          >
            На главную
          </a>
          <a
            href={siteLink('/contact#book')}
            onClick={(e) => navClick(e, '/contact#book')}
            className="bg-black hover:bg-[#c4161c] text-white font-medium px-8 py-3.5 transition-colors"
          >
            Записаться на сервис
          </a>
        </div>
      </div>
    </div>
  );
};
