import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { COMPANY } from '../data/siteData';
import { PageBanner } from './PageBanner';
import { ServiceSidebar } from './ServiceSidebar';
import { FaEnvelope, FaMapPin, FaPhoneAlt, FaWhatsapp } from './Icons';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

interface BookingForm {
  carMake: string;
  transmission: string;
  bodyType: string;
  engineType: string;
  mileage: string;
  manYear: string;
  doorNum: string;
  reg: string;
  colour: string;
  workReq: string;
  firstName: string;
  surname: string;
  email: string;
  phone: string;
  bestCall: string;
  add1: string;
  city: string;
  vin: string;
}

const INITIAL_FORM: BookingForm = {
  carMake: '',
  transmission: '',
  bodyType: '',
  engineType: '',
  mileage: '',
  manYear: '',
  doorNum: '',
  reg: '',
  colour: '',
  workReq: '',
  firstName: '',
  surname: '',
  email: '',
  phone: '',
  bestCall: '',
  add1: '',
  city: 'Бишкек',
  vin: '',
};

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [form, setForm] = useState<BookingForm>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    vehicle: string;
    phone: string;
    email: string;
  } | null>(null);

  const update = (field: keyof BookingForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.carMake.trim() || !form.reg.trim()) {
      setError('Пожалуйста, укажите марку и модель автомобиля, а также госномер.');
      return;
    }
    if (!form.firstName.trim()) {
      setError('Пожалуйста, укажите ваше имя.');
      return;
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 9) {
      setError('Пожалуйста, укажите корректный номер телефона (например, +000 000 000 000).');
      return;
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Пожалуйста, укажите корректный адрес электронной почты или оставьте поле пустым.');
      return;
    }

    const ref = `AD-KG-${Math.floor(100000 + Math.random() * 900000)}`;
    const fullName = [form.firstName.trim(), form.surname.trim()].filter(Boolean).join(' ');
    setSubmittedRef(ref);
    setSubmittedSummary({
      name: fullName,
      vehicle: `${form.manYear ? `${form.manYear.trim()} ` : ''}${form.carMake.trim()} (${form.reg
        .trim()
        .toUpperCase()})`,
      phone: form.phone.trim(),
      email: form.email.trim(),
    });
    setForm(INITIAL_FORM);
    setError(null);
  };

  const inputCls =
    'w-full border border-neutral-300 bg-white px-3.5 py-2.5 font-jura text-[15px] text-black placeholder:text-neutral-500 focus:border-[#c4161c] focus:outline-none transition-colors';
  const labelCls = 'block font-jura text-[14px] font-semibold text-black mb-1';

  return (
    <div>
      <PageBanner
        title="Контакты и запись"
        breadcrumbs={[{ label: 'Главная', path: '/' }, { label: 'Контакты' }]}
        onNavigate={onNavigate}
      />

      <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 items-start">
          <div>
            {/* Bishkek Location Block */}
            <section id="bishkek-location" className="scroll-mt-[110px] mb-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <div className="bg-[#eeeeee] p-7 border-t-[4px] border-[#c4161c]">
                  <h2 className="font-condensed font-bold uppercase text-[30px] text-black leading-tight mb-4">
                    AutoDeutsche Бишкек
                  </h2>
                  <div className="space-y-4 font-jura text-[16px] text-[#212121]">
                    <div>
                      <a
                        href={COMPANY.phoneHref}
                        className="inline-flex items-center gap-2.5 font-condensed font-bold text-[28px] text-[#c4161c] hover:text-black transition-colors tabular-nums"
                      >
                        <FaPhoneAlt className="w-5 h-5" />
                        <span>{COMPANY.phoneDisplay}</span>
                      </a>
                      <p className="text-[14px] text-neutral-600 m-0 mt-0.5">
                        Все виды обращений и консультаций
                      </p>
                    </div>

                    <div className="flex items-start gap-3">
                      <FaMapPin className="w-4 h-4 text-[#c4161c] mt-1 shrink-0" />
                      <p className="m-0 leading-snug">
                        {COMPANY.addressLine1}
                        <br />
                        {COMPANY.addressLine2}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <FaEnvelope className="w-4 h-4 text-[#c4161c] shrink-0" />
                      <a
                        href={`mailto:${COMPANY.email}`}
                        className="text-black hover:text-[#c4161c] transition-colors"
                      >
                        {COMPANY.email}
                      </a>
                    </div>

                    <div className="pt-1">
                      <a
                        href={COMPANY.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#1fa84f] hover:bg-black text-white font-jura font-semibold text-[15px] px-5 py-2.5 transition-colors"
                      >
                        <FaWhatsapp className="w-4 h-4" />
                        <span>Написать в WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="w-full h-[300px] md:h-[325px] border border-neutral-200 overflow-hidden bg-neutral-100">
                  <iframe
                    title="AutoDeutsche Бишкек на карте Google"
                    src="https://maps.google.com/maps?q=%D0%91%D0%B8%D1%88%D0%BA%D0%B5%D0%BA%2C+%D1%83%D0%BB.+%D0%9B%D1%8C%D0%B2%D0%B0+%D0%A2%D0%BE%D0%BB%D1%81%D1%82%D0%BE%D0%B3%D0%BE+102%D0%91&t=m&z=15&output=embed&hl=ru"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </section>

            {/* Booking Form */}
            <section id="book" className="scroll-mt-[110px]">
              <h2 className="font-condensed font-bold uppercase text-[32px] md:text-[34px] text-black leading-tight mb-3">
                Хотите записать автомобиль?
              </h2>
              <p className="font-jura text-[16px] text-[#212121] mb-3">
                Плановое ТО, компьютерная диагностика, проверка авто перед покупкой или сложный
                ремонт — мы берём на себя любые задачи по обслуживанию вашего автомобиля.
              </p>
              <p className="font-jura text-[16px] text-[#212121] mb-6">
                Самый быстрый способ записаться — позвонить по номеру выше или написать в WhatsApp в
                рабочее время. Также вы можете заполнить форму ниже, и мастер-приёмщик свяжется с
                вами для подтверждения даты и времени визита.
              </p>

              {submittedRef && submittedSummary ? (
                <div className="bg-[#f0fdf4] border border-emerald-600/40 p-7 text-neutral-900">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-condensed font-bold uppercase text-[24px] text-emerald-900 m-0">
                        Заявка принята
                      </h3>
                      <p className="font-jura text-[16px] mt-2 mb-3">
                        Спасибо, <strong>{submittedSummary.name}</strong>. Ваше обращение по
                        автомобилю <strong>{submittedSummary.vehicle}</strong> зарегистрировано под
                        номером <strong className="tabular-nums">{submittedRef}</strong>.
                      </p>
                      <p className="font-jura text-[15px] text-neutral-700 mb-5">
                        Мастер-приёмщик AutoDeutsche Бишкек свяжется с вами по номеру{' '}
                        <strong className="tabular-nums">{submittedSummary.phone}</strong>
                        {submittedSummary.email ? (
                          <>
                            {' '}
                            (или напишет на <strong>{submittedSummary.email}</strong>)
                          </>
                        ) : null}
                        , чтобы согласовать удобное время визита. По срочным вопросам звоните:{' '}
                        <a
                          href={COMPANY.phoneHref}
                          className="text-[#c4161c] font-semibold tabular-nums"
                        >
                          {COMPANY.phoneDisplay}
                        </a>
                        .
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setSubmittedRef(null);
                            setSubmittedSummary(null);
                          }}
                          className="bg-black hover:bg-[#c4161c] text-white font-jura font-medium px-6 py-2.5 transition-colors cursor-pointer"
                        >
                          Отправить ещё одну заявку
                        </button>
                        <a
                          href={COMPANY.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-[#1fa84f] hover:bg-black text-white font-jura font-medium px-6 py-2.5 transition-colors"
                        >
                          <FaWhatsapp className="w-4 h-4" />
                          <span>Уточнить в WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="bg-[#f8f8f8] border border-neutral-200 p-6 md:p-8 space-y-8"
                >
                  {error && (
                    <div
                      role="alert"
                      className="flex items-center gap-2.5 bg-red-50 border border-[#c4161c] text-[#991c21] px-4 py-3 font-jura text-[15px]"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* Данные автомобиля */}
                  <div>
                    <h3 className="font-condensed font-bold uppercase text-[24px] text-black pb-2 mb-5 border-b border-[#c4161c]">
                      Данные автомобиля
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <label htmlFor="car-make" className={labelCls}>
                          Марка и модель *
                        </label>
                        <input
                          id="car-make"
                          type="text"
                          placeholder="напр. BMW X5 G05"
                          value={form.carMake}
                          onChange={(e) => update('carMake', e.target.value)}
                          className={inputCls}
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="transmission" className={labelCls}>
                          Коробка передач
                        </label>
                        <select
                          id="transmission"
                          value={form.transmission}
                          onChange={(e) => update('transmission', e.target.value)}
                          className={inputCls}
                        >
                          <option value="">— Выберите вариант —</option>
                          <option value="МКПП">Механика (МКПП)</option>
                          <option value="DSG">Робот / DSG</option>
                          <option value="АКПП">Автомат (АКПП)</option>
                          <option value="CVT">Вариатор (CVT)</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="body-type" className={labelCls}>
                          Тип кузова
                        </label>
                        <select
                          id="body-type"
                          value={form.bodyType}
                          onChange={(e) => update('bodyType', e.target.value)}
                          className={inputCls}
                        >
                          <option value="">— Выберите вариант —</option>
                          <option value="Седан">Седан</option>
                          <option value="Универсал">Универсал</option>
                          <option value="Купе">Купе</option>
                          <option value="Хэтчбек">Хэтчбек</option>
                          <option value="Кабриолет">Кабриолет</option>
                          <option value="Внедорожник / Кроссовер">Внедорожник / Кроссовер</option>
                          <option value="Минивэн">Минивэн</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="engine-type" className={labelCls}>
                          Двигатель
                        </label>
                        <input
                          id="engine-type"
                          type="text"
                          placeholder="напр. 3.0 бензин / дизель / гибрид"
                          value={form.engineType}
                          onChange={(e) => update('engineType', e.target.value)}
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label htmlFor="mileage" className={labelCls}>
                          Пробег (км)
                        </label>
                        <input
                          id="mileage"
                          type="text"
                          placeholder="напр. 85 000"
                          value={form.mileage}
                          onChange={(e) => update('mileage', e.target.value)}
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label htmlFor="man-year" className={labelCls}>
                          Год выпуска
                        </label>
                        <input
                          id="man-year"
                          type="text"
                          placeholder="напр. 2019"
                          value={form.manYear}
                          onChange={(e) => update('manYear', e.target.value)}
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label htmlFor="door-num" className={labelCls}>
                          Количество дверей
                        </label>
                        <select
                          id="door-num"
                          value={form.doorNum}
                          onChange={(e) => update('doorNum', e.target.value)}
                          className={inputCls}
                        >
                          <option value="">— Выберите вариант —</option>
                          {['1', '2', '3', '4', '5', '6'].map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="reg" className={labelCls}>
                          Госномер *
                        </label>
                        <input
                          id="reg"
                          type="text"
                          placeholder="напр. 01 KG 777 AAA"
                          value={form.reg}
                          onChange={(e) => update('reg', e.target.value.toUpperCase())}
                          className={inputCls}
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="colour" className={labelCls}>
                          Цвет
                        </label>
                        <input
                          id="colour"
                          type="text"
                          placeholder="напр. Чёрный"
                          value={form.colour}
                          onChange={(e) => update('colour', e.target.value)}
                          className={inputCls}
                        />
                      </div>

                      <div className="sm:col-span-2 lg:col-span-3">
                        <label htmlFor="work-req" className={labelCls}>
                          Какие работы требуются
                        </label>
                        <textarea
                          id="work-req"
                          rows={4}
                          placeholder="Опишите задачу (например: плановое ТО, компьютерная диагностика, проверка перед покупкой, ходовая часть, кузовной ремонт...)"
                          value={form.workReq}
                          onChange={(e) => update('workReq', e.target.value)}
                          className={inputCls}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Ваши контакты */}
                  <div>
                    <h3 className="font-condensed font-bold uppercase text-[24px] text-black pb-2 mb-5 border-b border-[#c4161c]">
                      Ваши контакты
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <label htmlFor="first-name" className={labelCls}>
                          Имя *
                        </label>
                        <input
                          id="first-name"
                          type="text"
                          placeholder="Ваше имя"
                          value={form.firstName}
                          onChange={(e) => update('firstName', e.target.value)}
                          className={inputCls}
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="surname" className={labelCls}>
                          Фамилия
                        </label>
                        <input
                          id="surname"
                          type="text"
                          placeholder="Фамилия (необязательно)"
                          value={form.surname}
                          onChange={(e) => update('surname', e.target.value)}
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className={labelCls}>
                          Телефон / WhatsApp *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          placeholder="+000 000 000 000"
                          value={form.phone}
                          onChange={(e) => update('phone', e.target.value)}
                          className={inputCls}
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className={labelCls}>
                          Email (необязательно)
                        </label>
                        <input
                          id="email"
                          type="email"
                          placeholder="demo@example.org"
                          value={form.email}
                          onChange={(e) => update('email', e.target.value)}
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label htmlFor="best-call" className={labelCls}>
                          Удобное время для звонка
                        </label>
                        <input
                          id="best-call"
                          type="text"
                          placeholder="напр. После 14:00"
                          value={form.bestCall}
                          onChange={(e) => update('bestCall', e.target.value)}
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label htmlFor="add1" className={labelCls}>
                          Адрес / район (необязательно)
                        </label>
                        <input
                          id="add1"
                          type="text"
                          placeholder="напр. 7 микрорайон"
                          value={form.add1}
                          onChange={(e) => update('add1', e.target.value)}
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label htmlFor="city" className={labelCls}>
                          Город
                        </label>
                        <input
                          id="city"
                          type="text"
                          placeholder="Бишкек"
                          value={form.city}
                          onChange={(e) => update('city', e.target.value)}
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label htmlFor="vin" className={labelCls}>
                          VIN-код (необязательно)
                        </label>
                        <input
                          id="vin"
                          type="text"
                          maxLength={17}
                          placeholder="17 символов (для подбора запчастей)"
                          value={form.vin}
                          onChange={(e) => update('vin', e.target.value.toUpperCase())}
                          className={inputCls}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="submit"
                      className="bg-[#c4161c] hover:bg-black text-white font-jura font-semibold text-[16px] px-10 py-3.5 transition-colors duration-200 cursor-pointer"
                    >
                      Отправить заявку
                    </button>
                    <a
                      href={COMPANY.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#1fa84f] hover:bg-black text-white font-jura font-semibold text-[15px] px-6 py-3.5 transition-colors duration-200"
                    >
                      <FaWhatsapp className="w-4 h-4" />
                      <span>Записаться через WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </section>
          </div>

          <ServiceSidebar onNavigate={onNavigate} />
        </div>
      </div>
    </div>
  );
};
