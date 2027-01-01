import { siteLink } from '../routes';
import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import {
  ARTICLES,
  BRAND_LOGOS,
  COMPANY,
  GALLERY_IMAGES,
  INSTAGRAM_POSTS,
  InstagramPost,
  Review,
  REVIEWS,
  SERVICE_CARDS,
} from '../data/siteData';
import {
  FaCertificate,
  FaCheckDouble,
  FaInstagram,
  FaLongArrowRight,
  FaShieldAlt,
  FaTools,
  FaWhatsapp,
  GoldStar,
  GoogleColorG,
  ImportCheckEmblem,
  TwoGisPin,
  VerifiedBadge,
} from './Icons';
import { TrustpilotBadge } from './TrustpilotBadge';

interface HomeSectionsProps {
  onNavigate: (path: string) => void;
}

const AVATAR_BG_BY_HEX: Record<string, string> = {
  '#5c6bc0': 'bg-[#5c6bc0]',
  '#00897b': 'bg-[#00897b]',
  '#ef6c00': 'bg-[#ef6c00]',
  '#8e24aa': 'bg-[#8e24aa]',
  '#1e88e5': 'bg-[#1e88e5]',
  '#43a047': 'bg-[#43a047]',
  '#d81b60': 'bg-[#d81b60]',
  '#3949ab': 'bg-[#3949ab]',
  '#00acc1': 'bg-[#00acc1]',
  '#6d4c41': 'bg-[#6d4c41]',
};

export const HomeSections: React.FC<HomeSectionsProps> = ({ onNavigate }) => {
  /* 1. Brand Carousel */
  const [brandIndex, setBrandIndex] = useState(0);
  const [brandPaused, setBrandPaused] = useState(false);

  useEffect(() => {
    if (brandPaused) return;
    const t = window.setInterval(() => {
      setBrandIndex((prev) => (prev + 1) % BRAND_LOGOS.length);
    }, 5000);
    return () => window.clearInterval(t);
  }, [brandPaused]);

  const visibleBrands = [0, 1, 2, 3].map(
    (offset) => BRAND_LOGOS[(brandIndex + offset) % BRAND_LOGOS.length]
  );

  /* 2. Instagram Feed */
  const [instaExpanded, setInstaExpanded] = useState(false);
  const [activeInsta, setActiveInsta] = useState<InstagramPost | null>(null);
  const displayedInsta = instaExpanded ? INSTAGRAM_POSTS : INSTAGRAM_POSTS.slice(0, 6);

  /* 3. Bishkek Garage Gallery Slider */
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (galleryPaused || lightboxIdx !== null) return;
    const t = window.setInterval(() => {
      setGalleryIdx((prev) => (prev + 1) % GALLERY_IMAGES.length);
    }, 4500);
    return () => window.clearInterval(t);
  }, [galleryPaused, lightboxIdx]);

  /* 4. Blog Slider */
  const [blogIdx, setBlogIdx] = useState(0);
  const [blogPaused, setBlogPaused] = useState(false);

  useEffect(() => {
    if (blogPaused) return;
    const t = window.setInterval(() => {
      setBlogIdx((prev) => (prev + 1) % ARTICLES.length);
    }, 6000);
    return () => window.clearInterval(t);
  }, [blogPaused]);

  const visibleArticles = [0, 1, 2].map(
    (offset) => ARTICLES[(blogIdx + offset) % ARTICLES.length]
  );

  /* 5. Reviews Slider */
  const [reviewIdx, setReviewIdx] = useState(0);
  const [reviewPaused, setReviewPaused] = useState(false);
  const [activeReview, setActiveReview] = useState<Review | null>(null);

  useEffect(() => {
    if (reviewPaused || activeReview !== null) return;
    const t = window.setInterval(() => {
      setReviewIdx((prev) => (prev + 1) % REVIEWS.length);
    }, 6000);
    return () => window.clearInterval(t);
  }, [reviewPaused, activeReview]);

  const visibleReviews = [0, 1, 2].map((offset) => REVIEWS[(reviewIdx + offset) % REVIEWS.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveInsta(null);
        setLightboxIdx(null);
        setActiveReview(null);
      } else if (lightboxIdx !== null && e.key === 'ArrowRight') {
        setLightboxIdx((lightboxIdx + 1) % GALLERY_IMAGES.length);
      } else if (lightboxIdx !== null && e.key === 'ArrowLeft') {
        setLightboxIdx((lightboxIdx - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  const navClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      {/* 1. Подтверждено отзывами клиентов */}
      <section className="bg-white py-5">
        <div className="max-w-[1140px] mx-auto px-5 grid grid-cols-1 md:grid-cols-2 items-center gap-4">
          <h3 className="font-condensed font-semibold uppercase text-black text-[22px] md:text-[26px] text-center m-0 tracking-wide">
            Подтверждено отзывами наших клиентов
          </h3>
          <div className="flex items-center justify-center">
            <TrustpilotBadge variant="light" />
          </div>
        </div>
      </section>

      {/* 2. Карусель марок */}
      <section
        className="bg-[#eeeeee] py-[40px] px-5 md:px-10"
        onMouseEnter={() => setBrandPaused(true)}
        onMouseLeave={() => setBrandPaused(false)}
      >
        <div className="max-w-[1440px] mx-auto">
          <h4 className="font-jura font-bold text-black text-[18px] md:text-[20px] text-center mb-6">
            Мы специализируемся на немецких автомобилях, а также обслуживаем все остальные марки и
            модели.
          </h4>
          <div className="relative flex items-center">
            <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 items-center">
              {visibleBrands.map((brand, i) => (
                <a
                  key={`${brand.name}-${i}`}
                  href={siteLink(brand.path)}
                  onClick={(e) => navClick(e, brand.path)}
                  title={`Обслуживание ${brand.name}`}
                  className={`flex items-center justify-center p-2 transition-transform duration-300 hover:scale-105 ${
                    i >= 2 ? 'hidden md:flex' : 'flex'
                  }`}
                >
                  <img
                    src={brand.image}
                    alt={`${brand.name} — AutoDeutsche Бишкек`}
                    className="max-h-[95px] md:max-h-[120px] w-auto object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Качественное обслуживание авто с гарантией */}
      <section className="bg-quality-servicing text-white pt-[40px] pb-[110px] px-5 md:px-10 relative">
        <div className="absolute inset-0 bg-black/25 pointer-events-none" />
        <div className="relative z-10 max-w-[1440px] mx-auto text-center">
          <h2 className="font-condensed font-semibold uppercase text-white text-[34px] sm:text-[44px] md:text-[52px] leading-tight [text-shadow:0_2px_10px_rgba(0,0,0,0.35)]">
            Качественное обслуживание с гарантией
          </h2>
          <h4 className="font-condensed font-semibold uppercase text-white text-[22px] md:text-[28px] mt-1">
            Для всех марок и моделей
          </h4>
          <p className="font-jura font-semibold text-white text-[22px] md:text-[26px] mt-2 tabular-nums">
            от {COMPANY.serviceFrom}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 mt-[55px]">
            <div className="flex flex-col items-center text-center px-3">
              <FaTools className="w-[80px] h-[80px] text-white mb-5" />
              <h3 className="font-condensed font-semibold uppercase text-white text-[20px] mb-2.5 [text-shadow:0_1px_6px_rgba(0,0,0,0.45)]">
                Профильный сервис-центр
              </h3>
              <p className="font-jura text-[16px] text-white leading-[1.6] [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]">
                Один из немногих независимых центров в Бишкеке с полным комплектом дилерского
                оборудования и контролем качества.
              </p>
            </div>

            <div className="flex flex-col items-center text-center px-3">
              <FaCheckDouble className="w-[80px] h-[80px] text-white mb-5" />
              <h5 className="font-condensed font-semibold uppercase text-white text-[20px] mb-2.5 [text-shadow:0_1px_6px_rgba(0,0,0,0.45)]">
                100% оригинальные запчасти
              </h5>
              <p className="font-jura text-[16px] text-white leading-[1.6] [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]">
                В AutoDeutsche приоритетом для всех работ по ТО и ремонту всегда являются
                оригинальные комплектующие и масла с заводским допуском.
              </p>
            </div>

            <div className="flex flex-col items-center text-center px-3">
              <FaShieldAlt className="w-[80px] h-[80px] text-white mb-5" />
              <h5 className="font-condensed font-semibold uppercase text-white text-[20px] mb-2.5 [text-shadow:0_1px_6px_rgba(0,0,0,0.45)]">
                Сохраняем стоимость авто
              </h5>
              <p className="font-jura text-[16px] text-white leading-[1.6] [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]">
                Регламентное обслуживание и прозрачная история работ сохраняют ресурс и высокую
                рыночную цену вашего автомобиля при продаже.
              </p>
            </div>

            <div className="flex flex-col items-center text-center px-3">
              <FaCertificate className="w-[80px] h-[80px] text-white mb-5" />
              <h5 className="font-condensed font-semibold uppercase text-white text-[20px] mb-2.5 [text-shadow:0_1px_6px_rgba(0,0,0,0.45)]">
                Опыт и сертификация
              </h5>
              <p className="font-jura text-[16px] text-white leading-[1.6] [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]">
                Наши механики и диагносты — опытные специалисты высшего уровня, регулярно проходящие
                обучение по новым моделям.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Instagram @demo */}
      <section className="bg-white py-[50px] px-5">
        <div className="max-w-[1600px] mx-auto">
          <h2 className="font-condensed font-semibold text-[30px] md:text-[36px] text-black text-center mb-6">
            <a
              href={COMPANY.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black hover:text-[#c4161c] transition-colors"
            >
              МЫ В INSTAGRAM {COMPANY.instagramHandle}
            </a>
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[10px]">
            {displayedInsta.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => setActiveInsta(post)}
                className="group relative aspect-square w-full overflow-hidden bg-neutral-100 block p-0 border-0 cursor-pointer text-left"
                aria-label={post.caption}
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {post.isReel && (
                  <span
                    className="absolute top-2.5 right-2.5 text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]"
                    aria-hidden="true"
                  >
                    <Play className="w-5 h-5 fill-white" />
                  </span>
                )}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-3.5 flex flex-col justify-between text-white">
                  <FaInstagram className="w-5 h-5 self-end text-white/90" />
                  <p className="font-jura text-[12.5px] leading-snug line-clamp-3 m-0">
                    {post.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={() => setInstaExpanded((v) => !v)}
              className="bg-[#333333] hover:bg-[#4a4a4a] text-white font-roboto text-[13px] px-4 py-2 rounded-[4px] transition-colors cursor-pointer"
            >
              {instaExpanded ? 'Свернуть' : 'Показать ещё'}
            </button>
            <a
              href={COMPANY.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#408bd1] hover:bg-[#359dff] text-white font-roboto text-[13px] px-4 py-2 rounded-[4px] transition-colors"
            >
              <FaInstagram className="w-3.5 h-3.5" />
              <span>Подписаться в Instagram</span>
            </a>
          </div>
        </div>
      </section>

      {/* 5. Автосервис в Бишкеке + Важный блок про пригнанные авто */}
      <section className="bg-[#eeeeee] py-[40px] px-5 md:px-10">
        <div className="max-w-[1500px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h2 className="font-condensed font-bold uppercase text-black text-[34px] md:text-[42px] leading-tight mb-5">
                Автосервис в Бишкеке
              </h2>
              <p className="font-jura text-[16px] text-[#212121] leading-[1.65] mb-4">
                Все работы по плановому ТО, компьютерной диагностике, ремонту ходовой, двигателя и
                кузова выполняются в нашем современном сервисном центре по адресу{' '}
                <strong>{COMPANY.addressLine1}</strong>.
              </p>
              <p className="font-jura text-[16px] text-[#212121] leading-[1.65] mb-6">
                Если у вас есть вопросы по маршруту, записи или стоимости работ — просто{' '}
                <a
                  href={COMPANY.phoneHref}
                  className="text-[#c4161c] hover:underline font-medium"
                >
                  свяжитесь с нами
                </a>
                , и мы с радостью поможем.
              </p>
              <a
                href={siteLink('/contact#bishkek-location')}
                onClick={(e) => navClick(e, '/contact#bishkek-location')}
                className="inline-block bg-black hover:bg-[#c4161c] text-white font-jura font-medium text-[16px] px-[40px] py-[15px] transition-colors duration-200"
              >
                Как добраться
              </a>
            </div>

            {/* Галерея */}
            <div
              className="lg:p-6"
              onMouseEnter={() => setGalleryPaused(true)}
              onMouseLeave={() => setGalleryPaused(false)}
            >
              <div className="relative overflow-hidden bg-black group">
                <button
                  type="button"
                  onClick={() => setLightboxIdx(galleryIdx)}
                  className="block w-full p-0 border-0 cursor-zoom-in"
                  aria-label="Увеличить фотографию автосервиса"
                >
                  <img
                    src={GALLERY_IMAGES[galleryIdx].src}
                    alt={GALLERY_IMAGES[galleryIdx].alt}
                    className="w-full aspect-[5/3] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setGalleryIdx(
                      (prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
                    )
                  }
                  aria-label="Предыдущее фото"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/55 hover:bg-[#c4161c] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryIdx((prev) => (prev + 1) % GALLERY_IMAGES.length)}
                  aria-label="Следующее фото"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/55 hover:bg-[#c4161c] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              <div className="flex items-center justify-center gap-2 mt-4">
                {GALLERY_IMAGES.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setGalleryIdx(idx)}
                    aria-label={`Показать фото ${idx + 1}`}
                    className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                      idx === galleryIdx ? 'bg-[#c4161c]' : 'bg-neutral-400 hover:bg-neutral-600'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Белая инфо-карточка (адаптация вместо британского ULEZ) */}
          <div className="bg-white p-[24px] md:p-[30px] mt-[30px]">
            <div className="grid grid-cols-1 md:grid-cols-[20%_1fr] gap-6 md:gap-8 items-center">
              <div className="flex items-center justify-center">
                <ImportCheckEmblem className="w-[155px] h-[155px] md:w-[180px] md:h-[180px]" />
              </div>
              <div>
                <h2 className="font-condensed font-bold uppercase text-black text-[25px] md:text-[32px] leading-tight mb-4">
                  ОБСЛУЖИВАНИЕ АВТО ИЗ США, ЕВРОПЫ, КОРЕИ И ОАЭ
                </h2>
                <div className="space-y-3 font-jura text-[16px] text-[#212121] leading-[1.65]">
                  <p>
                    Пригнали автомобиль в Кыргызстан? Сразу после доставки и растаможки мы
                    рекомендуем пройти комплексную первичную проверку и полное ТО.
                  </p>
                  <p>
                    Проверяем реальный пробег и ошибки по всем электронным блокам, состояние
                    двигателя, АКПП, тормозной системы, ходовой части и лакокрасочного покрытия.
                  </p>
                  <p>
                    Выполняем замену всех технических жидкостей и фильтров с подбором масел под
                    климат, горные перевалы и топливо Кыргызстана, а также помогаем с кодированием и
                    адаптацией опций.
                  </p>
                  <p>
                    Запишитесь заранее или отправьте VIN-код в WhatsApp — подготовим расчёт и
                    запчасти к вашему приезду.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 md:gap-5 mt-6">
                  <a
                    href={siteLink('/contact#book')}
                    onClick={(e) => navClick(e, '/contact#book')}
                    className="inline-block bg-black hover:bg-[#c4161c] text-white font-jura font-medium text-[15px] md:text-[16px] px-[32px] md:px-[40px] py-[15px] transition-colors duration-200 whitespace-nowrap"
                  >
                    Записаться на проверку
                  </a>
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-black hover:bg-[#1fa84f] text-white font-jura font-medium text-[15px] md:text-[16px] px-[32px] md:px-[40px] py-[15px] transition-colors duration-200 whitespace-nowrap"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                    <span>Написать в WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. О нас */}
      <section className="bg-about-emblem py-[55px] px-5 md:px-10">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center">
            <h2 className="font-condensed font-bold uppercase text-black text-[38px] md:text-[42px] leading-tight">
              О нас
            </h2>
            <h6 className="font-jura text-[17px] md:text-[18px] text-[#212121] font-normal mt-4 max-w-[700px] mx-auto">
              Надёжный профильный автосервис немецких автомобилей в Бишкеке.
            </h6>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mt-[50px]">
            <div className="font-jura text-[16px] text-[#212121] leading-[1.7] space-y-4">
              <p>
                <strong className="font-bold text-black">
                  Мы — специализированный сервис по немецким автомобилям
                </strong>{' '}
                в Бишкеке. Выполняем профессиональный ремонт и регламентное обслуживание:
              </p>
              <ul className="list-disc ml-6 space-y-1">
                {[
                  { label: 'Audi', path: '/servicing/audi' },
                  { label: 'Volkswagen', path: '/servicing/volkswagen' },
                  { label: 'Mercedes-Benz', path: '/servicing/mercedes' },
                  { label: 'BMW', path: '/servicing/bmw' },
                  { label: 'Porsche', path: '/servicing/porsche' },
                  {
                    label: 'а также других марок премиум- и бизнес-класса по честным ценам.',
                    path: '/servicing/all-makes',
                  },
                ].map((m) => (
                  <li key={m.label}>
                    <a
                      href={siteLink(m.path)}
                      onClick={(e) => navClick(e, m.path)}
                      className="text-[#c4161c] hover:underline"
                    >
                      {m.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p>
                Будь то плановое ТО, кузовной ремонт, восстановление дисков или сложная
                компьютерная диагностика — наши мастера точно находят причину неисправности и
                устраняют её без лишних затрат. Также выполняем чип-тюнинг и дооснащение.
              </p>
              <p>
                Отдельное направление — бережная реставрация и детейлинг автомобилей, позволяющие
                вернуть машине безупречный заводской вид без лишних хлопот для владельца.
              </p>
              <div className="pt-2">
                <a
                  href={siteLink('/about')}
                  onClick={(e) => navClick(e, '/about')}
                  className="inline-block bg-black hover:bg-[#c4161c] text-white font-jura font-medium text-[16px] px-[40px] py-[15px] transition-colors duration-200"
                >
                  Подробнее
                </a>
              </div>
            </div>

            <div className="pr-[16px] pb-[16px] md:pr-[20px] md:pb-[20px]">
              <img
                src={import.meta.env.BASE_URL + 'images/about-garage.svg'}
                alt="Мастерская AutoDeutsche Бишкек"
                className="w-full h-auto object-cover shadow-[16px_16px_0px_0px_#C4161C] md:shadow-[20px_20px_0px_0px_#C4161C]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Три чёрные карточки услуг */}
      <section className="bg-white pt-[45px] pb-[60px] px-5 lg:px-12 xl:px-[76px]">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 xl:gap-[72px]">
          {SERVICE_CARDS.map((card) => (
            <article key={card.title} className="bg-black flex flex-col pb-[30px]">
              <a
                href={siteLink(card.path)}
                onClick={(e) => navClick(e, card.path)}
                className="block overflow-hidden"
              >
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className="w-full aspect-[3/2] object-cover transition-transform duration-500 hover:scale-105"
                />
              </a>
              <h4 className="font-condensed font-semibold uppercase text-white text-[25px] xl:text-[27px] px-[30px] pt-[24px] pb-[12px] leading-tight">
                {card.title}
              </h4>
              <p className="font-jura text-[16px] text-white leading-[1.65] px-[30px] pb-[24px] flex-1">
                {card.description}
              </p>
              <div className="px-[30px]">
                <a
                  href={siteLink(card.path)}
                  onClick={(e) => navClick(e, card.path)}
                  className="inline-flex items-center gap-2.5 bg-[#c4161c] hover:bg-[#991c21] text-white font-jura font-medium text-[15px] px-[24px] py-[12px] rounded-[3px] transition-colors duration-200 whitespace-nowrap"
                >
                  <span>Подробнее</span>
                  <FaLongArrowRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 8. Полезные статьи и новости */}
      <section
        className="bg-[#eeeeee] py-[50px] px-5 md:px-10"
        onMouseEnter={() => setBlogPaused(true)}
        onMouseLeave={() => setBlogPaused(false)}
      >
        <div className="max-w-[1500px] mx-auto">
          <h2 className="font-condensed font-semibold uppercase text-black text-[34px] md:text-[42px] text-center mb-9">
            Полезные статьи и новости
          </h2>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
              {visibleArticles.map((article, i) => (
                <article
                  key={`${article.slug}-${i}`}
                  className={`bg-white flex-col h-full group ${
                    i === 2 ? 'hidden lg:flex' : i === 1 ? 'hidden md:flex' : 'flex'
                  }`}
                >
                  <div className="relative overflow-hidden aspect-[3/2] bg-neutral-200">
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
                    <div className="absolute top-4 left-4 bg-[#c4161c] text-white px-3 py-1.5 text-center leading-tight font-condensed font-semibold uppercase text-[14px]">
                      {article.day} {article.month}
                    </div>
                  </div>
                  <div className="p-[28px] flex flex-col flex-1">
                    <h5 className="font-condensed font-semibold text-[22px] leading-snug text-black mb-3">
                      <a
                        href={siteLink(`/articles/${article.slug}`)}
                        onClick={(e) => navClick(e, `/articles/${article.slug}`)}
                        className="text-black hover:text-[#c4161c] transition-colors"
                      >
                        {article.title}
                      </a>
                    </h5>
                    <p className="font-jura text-[15px] text-[#333333] leading-[1.6] mb-6 flex-1">
                      {article.excerpt}
                    </p>
                    <a
                      href={siteLink(`/articles/${article.slug}`)}
                      onClick={(e) => navClick(e, `/articles/${article.slug}`)}
                      className="inline-block self-start bg-black hover:bg-[#c4161c] text-white font-jura font-medium text-[14px] px-6 py-2.5 transition-colors duration-200 whitespace-nowrap"
                    >
                      Читать далее
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex items-center justify-center gap-3 mt-7">
              <button
                type="button"
                onClick={() =>
                  setBlogIdx((prev) => (prev - 1 + ARTICLES.length) % ARTICLES.length)
                }
                aria-label="Предыдущая статья"
                className="w-9 h-9 bg-white hover:bg-[#c4161c] text-black hover:text-white border border-neutral-300 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5">
                {ARTICLES.map((a, idx) => (
                  <button
                    key={a.slug}
                    type="button"
                    onClick={() => setBlogIdx(idx)}
                    aria-label={`Показать статью ${idx + 1}`}
                    className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                      idx === blogIdx ? 'bg-[#c4161c]' : 'bg-neutral-400 hover:bg-neutral-600'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setBlogIdx((prev) => (prev + 1) % ARTICLES.length)}
                aria-label="Следующая статья"
                className="w-9 h-9 bg-white hover:bg-[#c4161c] text-black hover:text-white border border-neutral-300 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Отзывы клиентов (2ГИС и Google) */}
      <section
        className="relative bg-testimonials-parallax py-[85px] md:py-[95px] px-5 md:px-10"
        onMouseEnter={() => setReviewPaused(true)}
        onMouseLeave={() => setReviewPaused(false)}
      >
        <div className="absolute inset-0 bg-black/70 pointer-events-none" />
        <div className="relative z-10 max-w-[1320px] mx-auto">
          <div className="flex justify-center mb-[35px]">
            <img
              src={import.meta.env.BASE_URL + 'images/testimonials-icon.svg'}
              alt="Отзывы клиентов"
              width={83}
              height={78}
              className="w-[58px] h-auto object-contain"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6 items-center">
            {/* Сводка рейтинга */}
            <div className="flex flex-col items-center text-center text-white font-roboto py-2">
              <strong className="text-[24px] font-bold tracking-wide text-white">ОТЛИЧНО</strong>
              <div className="flex items-center gap-0.5 my-2" aria-label="Рейтинг 4.8 из 5">
                <GoldStar className="w-[24px] h-[24px]" />
                <GoldStar className="w-[24px] h-[24px]" />
                <GoldStar className="w-[24px] h-[24px]" />
                <GoldStar className="w-[24px] h-[24px]" />
                <GoldStar className="w-[24px] h-[24px]" />
              </div>
              <p className="text-[13px] text-white/90 m-0">
                На основе{' '}
                <a
                  href={siteLink('/about/testimonials')}
                  onClick={(e) => navClick(e, '/about/testimonials')}
                  className="font-bold text-white underline-offset-2 hover:underline"
                >
                  186 отзывов
                </a>
              </p>
              <div className="mt-3 flex items-center gap-2.5 text-white font-bold text-[15px]">
                <span className="inline-flex items-center gap-1">
                  <TwoGisPin className="w-5 h-5" />
                  <span>2ГИС</span>
                </span>
                <span className="text-white/40">/</span>
                <span className="inline-flex items-center gap-1">
                  <GoogleColorG className="w-[18px] h-[18px]" />
                  <span>Google</span>
                </span>
              </div>
            </div>

            {/* Карточки отзывов */}
            <div className="relative flex items-center">
              <button
                type="button"
                onClick={() => setReviewIdx((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length)}
                aria-label="Предыдущий отзыв"
                className="shrink-0 w-8 h-8 -ml-1 mr-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {visibleReviews.map((rev, i) => {
                  const isLong = rev.text.length > 180;
                  const show2Gis = (reviewIdx + i) % 2 === 0;
                  return (
                    <div
                      key={`${rev.name}-${i}`}
                      className={`bg-[#222222]/95 border border-white/10 rounded-[4px] p-5 text-white font-roboto flex-col min-h-[225px] ${
                        i === 2 ? 'hidden xl:flex' : i === 1 ? 'hidden md:flex' : 'flex'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center text-white font-bold text-[15px] ${
                              AVATAR_BG_BY_HEX[rev.color] || 'bg-[#c4161c]'
                            }`}
                          >
                            {rev.name.charAt(0).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <div className="font-bold text-[14px] text-white truncate">
                              {rev.name}
                            </div>
                            <div className="text-[12px] text-white/60">{rev.date}</div>
                          </div>
                        </div>
                        {show2Gis ? (
                          <TwoGisPin className="w-5 h-5 shrink-0" />
                        ) : (
                          <GoogleColorG className="w-5 h-5 shrink-0" />
                        )}
                      </div>

                      <div className="flex items-center gap-0.5 mb-2.5">
                        {Array.from({ length: rev.stars }).map((_, s) => (
                          <GoldStar key={s} className="w-4 h-4" />
                        ))}
                        <VerifiedBadge className="w-4 h-4 ml-1" />
                      </div>

                      <p className="text-[14px] text-white/90 leading-[1.5] line-clamp-4 m-0 flex-1 whitespace-pre-line">
                        {rev.text}
                      </p>

                      {isLong && (
                        <button
                          type="button"
                          onClick={() => setActiveReview(rev)}
                          className="self-start mt-2 text-[13px] text-white/60 hover:text-white transition-colors cursor-pointer bg-transparent border-0 p-0"
                        >
                          Читать полностью
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setReviewIdx((prev) => (prev + 1) % REVIEWS.length)}
                aria-label="Следующий отзыв"
                className="shrink-0 w-8 h-8 ml-2 -mr-1 rounded-full text-white/70 hover:text-white hover:bg-white/10 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="text-center mt-5">
            <a
              href={siteLink('/about/testimonials')}
              onClick={(e) => navClick(e, '/about/testimonials')}
              className="text-[12.5px] font-roboto text-white/75 hover:text-white transition-colors"
            >
              Отзывы автовладельцев Бишкека &middot; Смотреть все отзывы
            </a>
          </div>
        </div>
      </section>

      {/* Instagram Lightbox */}
      {activeInsta && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setActiveInsta(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Просмотр публикации Instagram"
        >
          <div
            className="bg-white max-w-[780px] w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveInsta(null)}
              aria-label="Закрыть окно"
              className="absolute top-3 right-3 z-10 w-9 h-9 bg-black/70 hover:bg-[#c4161c] text-white inline-flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={activeInsta.image}
              alt={activeInsta.caption}
              className="w-full h-[300px] md:h-[420px] object-cover"
            />
            <div className="p-6 flex flex-col justify-between bg-white">
              <div>
                <div className="flex items-center gap-2 pb-3 mb-4 border-b border-neutral-200">
                  <FaInstagram className="w-5 h-5 text-[#c4161c]" />
                  <span className="font-condensed font-bold text-[18px] text-black">
                    {COMPANY.instagramHandle}
                  </span>
                </div>
                <p className="font-jura text-[15px] text-[#212121] leading-relaxed">
                  {activeInsta.caption}
                </p>
              </div>
              <a
                href={activeInsta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 bg-[#408bd1] hover:bg-[#359dff] text-white font-roboto text-[14px] py-2.5 px-4 rounded-[3px] transition-colors"
              >
                <FaInstagram className="w-4 h-4" />
                <span>Открыть в Instagram</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Lightbox */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Просмотр фотографии автосервиса"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Закрыть просмотр"
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-[#c4161c] text-white inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
            }}
            aria-label="Предыдущее фото"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/10 hover:bg-[#c4161c] text-white inline-flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <img
            src={GALLERY_IMAGES[lightboxIdx].src}
            alt={GALLERY_IMAGES[lightboxIdx].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] object-contain"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % GALLERY_IMAGES.length);
            }}
            aria-label="Следующее фото"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/10 hover:bg-[#c4161c] text-white inline-flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* Full Review Popup */}
      {activeReview && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setActiveReview(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Отзыв от ${activeReview.name}`}
        >
          <div
            className="bg-[#222222] text-white max-w-[540px] w-full p-6 rounded-[4px] border border-white/15 relative font-roboto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveReview(null)}
              aria-label="Закрыть отзыв"
              className="absolute top-3 right-3 w-8 h-8 text-white/70 hover:text-white inline-flex items-center justify-center cursor-pointer bg-transparent border-0"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 mb-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                  AVATAR_BG_BY_HEX[activeReview.color] || 'bg-[#c4161c]'
                }`}
              >
                {activeReview.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="font-bold text-[15px]">{activeReview.name}</div>
                <div className="text-[12px] text-white/60">{activeReview.date}</div>
              </div>
            </div>
            <div className="flex items-center gap-0.5 mb-3">
              {Array.from({ length: activeReview.stars }).map((_, s) => (
                <GoldStar key={s} className="w-4 h-4" />
              ))}
              <VerifiedBadge className="w-4 h-4 ml-1" />
            </div>
            <p className="text-[14.5px] leading-[1.6] text-white/95 whitespace-pre-line m-0">
              {activeReview.text}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
