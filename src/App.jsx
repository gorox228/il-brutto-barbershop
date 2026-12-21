import { useEffect, useMemo, useState } from 'react';
import {
  BUSINESS,
  GALLERY_ITEMS,
  PRICE_CATEGORIES,
  REVIEWS,
} from './data/ilBruttoData';
import { Lightbox } from './components/Lightbox';

function useRevealObserver() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!nodes.length) return;

    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  useRevealObserver();

  const [galleryFilter, setGalleryFilter] = useState('all');
  const [mobilePriceTab, setMobilePriceTab] = useState(PRICE_CATEGORIES[0].id);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const visibleGallery = useMemo(() => {
    if (galleryFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === galleryFilter);
  }, [galleryFilter]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [mobileMenuOpen]);

  return (
    <div className="site">
      {/* FIXED ARCHITECTURAL HEADER */}
      <header className="topbar">
        <div className="wrap topbar__inner">
          <a href="#top" className="brand" aria-label="Il Brutto — на главную">
            IL BRUTTO
          </a>

          <nav className="nav" aria-label="Основная навигация">
            <a href="#prices" className="nav__link">
              Прайс
            </a>
            <a href="#works" className="nav__link">
              Зал и работы
            </a>
            <a href="#reviews" className="nav__link">
              Отзывы
            </a>
            <a href="#contacts" className="nav__link">
              Контакты
            </a>
          </nav>

          <div className="topbar__right">
            <span className="topbar__hours">{BUSINESS.hoursShort}</span>
            <a
              href={BUSINESS.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--red btn--compact"
            >
              Записаться
            </a>
            <button
              type="button"
              className="burger"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              {mobileMenuOpen ? 'Закрыть' : 'Меню'}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="drawer">
            <div className="wrap drawer__inner">
              <a href="#prices" className="drawer__link" onClick={() => setMobileMenuOpen(false)}>
                Прайс
              </a>
              <a href="#works" className="drawer__link" onClick={() => setMobileMenuOpen(false)}>
                Зал и работы
              </a>
              <a href="#reviews" className="drawer__link" onClick={() => setMobileMenuOpen(false)}>
                Отзывы
              </a>
              <a href="#contacts" className="drawer__link" onClick={() => setMobileMenuOpen(false)}>
                Контакты и карта
              </a>
              <div className="drawer__foot">
                <span>{BUSINESS.streetShort}</span>
                <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
              </div>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* HERO — RAW ARCHITECTURAL POSTER SPLIT */}
        <section className="hero">
          <div className="hero__split">
            <div className="hero__left">
              <div className="hero__kicker">
                <span>Череповец · {BUSINESS.streetShort}</span>
                <span className="dot" aria-hidden="true" />
                <span>{BUSINESS.hoursShort}</span>
              </div>

              <h1 className="poster-title hero__title">
                БАРБЕРШОП
                <br />
                IL BRUTTO
              </h1>

              <p className="hero__sub">
                Мужские и детские стрижки, борода, опасное бритьё и камуфляж
                седины в Зашекснинском районе. Работаем по записи, без спешки.
                Можно приходить с собакой.
              </p>

              <div className="hero__actions">
                <a
                  href={BUSINESS.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--red"
                >
                  Записаться онлайн
                </a>
                <a href={BUSINESS.phoneHref} className="btn btn--ink-outline">
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="hero__right">
              <div className="hero__photo-wrap">
                <img
                  src="./images/il-brutto/hero.jpg"
                  alt="Интерьер барбершопа Il Brutto в Череповце — два кресла, деревянная столешница и диван в зоне ожидания"
                  className="hero__photo"
                  width="1800"
                  height="1349"
                  fetchPriority="high"
                />
              </div>
              <div className="hero__caption-bar">
                <span>Зал на два кресла — слева за ТЦ «Июнь»</span>
                <a
                  href={BUSINESS.yandexOrgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero__rating-link"
                >
                  Яндекс Карты {BUSINESS.rating} ↗
                </a>
              </div>
            </div>
          </div>

          {/* PRACTICAL FACT BAND */}
          <div className="fact-band">
            <div className="wrap fact-band__grid">
              <div className="fact-band__cell">
                <span className="fact-band__label">Адрес</span>
                <span className="fact-band__val">Шекснинский пр., 23 (103–106 мкр.)</span>
              </div>
              <div className="fact-band__cell">
                <span className="fact-band__label">Можно с собакой</span>
                <span className="fact-band__val">Pet-friendly зал — пускаем с питомцами</span>
              </div>
              <div className="fact-band__cell">
                <span className="fact-band__label">В салоне</span>
                <span className="fact-band__val">Бесплатная парковка, Wi-Fi, кофе</span>
              </div>
              <div className="fact-band__cell">
                <span className="fact-band__label">Оплата</span>
                <span className="fact-band__val">Картой, по QR-коду или наличными</span>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING — 3-COLUMN PRINTED BARBERSHOP PRICE BOARD */}
        <section id="prices" className="prices-section">
          <div className="wrap">
            <div className="section-head" data-reveal="">
              <h2 className="poster-h2">ПРАЙС-ЛИСТ</h2>
              <div className="section-head__meta">
                <p>
                  Цены актуальны по записи в YCLIENTS. Есть подарочные
                  сертификаты.
                </p>
                <a
                  href={BUSINESS.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline"
                >
                  Выбрать время онлайн →
                </a>
              </div>
            </div>

            {/* Mobile category tabs (hidden on desktop where all 3 columns sit side-by-side) */}
            <div className="price-tabs-mobile" role="tablist" aria-label="Категории услуг">
              {PRICE_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={mobilePriceTab === category.id}
                  className={`price-tab-btn ${mobilePriceTab === category.id ? 'is-active' : ''}`}
                  onClick={() => setMobilePriceTab(category.id)}
                >
                  {category.title}
                </button>
              ))}
            </div>

            <div className="price-board" data-reveal="">
              {PRICE_CATEGORIES.map((category) => (
                <div
                  key={category.id}
                  className={`price-col ${
                    mobilePriceTab === category.id ? 'is-mobile-active' : ''
                  }`}
                >
                  <h3 className="price-col__title">{category.title}</h3>
                  <ul className="price-col__list">
                    {category.items.map((item) => (
                      <li key={item.name} className="price-item">
                        <a
                          href={BUSINESS.bookingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="price-item__link"
                        >
                          <span className="price-item__text">
                            <span className="price-item__name">{item.name}</span>
                            {item.note && (
                              <span className="price-item__note">{item.note}</span>
                            )}
                          </span>
                          <span className="price-item__price">{item.price}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  {category.id === 'combos' && (
                    <div className="price-col__stamp price-col__stamp--desktop">
                      <p className="price-col__stamp-title">Подарочный сертификат</p>
                      <p className="price-col__stamp-text">
                        Оформляем на любую услугу или сумму — можно забрать в зале
                        на Шекснинском, 23 или уточнить по телефону.
                      </p>
                      <a
                        href={BUSINESS.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--red btn--compact"
                      >
                        Записаться в YCLIENTS
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="price-cert-mobile">
              <span>Подарочные сертификаты на любую услугу — в зале на Шекснинском, 23.</span>
              <a
                href={BUSINESS.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline"
              >
                Записаться в YCLIENTS →
              </a>
            </div>
          </div>
        </section>

        {/* GALLERY — RAW DARK PHOTO WALL */}
        <section id="works" className="works-section">
          <div className="wrap">
            <div className="works-head" data-reveal="">
              <div>
                <h2 className="poster-h2 poster-h2--light">ЗАЛ И РАБОТЫ</h2>
                <p className="works-head__sub">
                  Реальные фотографии из барбершопа на Шекснинском, 23.
                  Нажмите на любой кадр, чтобы открыть крупно.
                </p>
              </div>

              <div className="filter-group" role="tablist" aria-label="Фильтр фотографий">
                {[
                  { id: 'all', label: 'Все' },
                  { id: 'works', label: 'Стрижки и борода' },
                  { id: 'space', label: 'Зал и процесс' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={galleryFilter === tab.id}
                    className={`filter-btn ${galleryFilter === tab.id ? 'is-active' : ''}`}
                    onClick={() => {
                      setGalleryFilter(tab.id);
                      setLightboxIndex(null);
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="photo-wall" data-reveal="">
              {visibleGallery.map((item, idx) => (
                <figure
                  key={item.id}
                  className={`photo-tile ${
                    galleryFilter === 'works' ? 'col-4' : item.span
                  }`}
                >
                  <button
                    type="button"
                    className="photo-tile__btn"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Открыть фото: ${item.caption}`}
                  >
                    <div
                      className="photo-tile__frame"
                      style={{
                        aspectRatio: galleryFilter === 'works' ? '3 / 4' : item.aspect,
                      }}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        className={`photo-tile__img ${item.bwNative ? 'is-bw' : ''}`}
                        decoding="async"
                      />
                    </div>
                    <figcaption className="photo-tile__cap">
                      <span>{item.caption}</span>
                      <span className="photo-tile__plus" aria-hidden="true">
                        +
                      </span>
                    </figcaption>
                  </button>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* REVIEWS — DIRECT UNFILTERED CLIENT WALL */}
        <section id="reviews" className="reviews-section">
          <div className="wrap reviews-layout">
            <div className="reviews-aside" data-reveal="">
              <h2 className="poster-h2">ОТЗЫВЫ</h2>
              <div className="rating-poster">
                <span className="rating-poster__num">{BUSINESS.rating}</span>
                <div className="rating-poster__meta">
                  <strong>из 5 на Яндекс Картах</strong>
                  <span>
                    {BUSINESS.ratingCount} оценки · {BUSINESS.reviewCount} отзывов
                  </span>
                </div>
              </div>
              <a
                href={BUSINESS.yandexReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ink-outline"
              >
                Все отзывы на Яндекс Картах ↗
              </a>
            </div>

            <div className="reviews-feed-wrap" data-reveal="">
              <div className="reviews-feed">
                {REVIEWS.map((review) => (
                  <article key={review.id} className="quote-row">
                    <blockquote className="quote-row__text">
                      «{review.text}»
                    </blockquote>
                    <footer className="quote-row__meta">
                      <span className="quote-row__author">{review.author}</span>
                      <span className="quote-row__date">
                        {review.date} · {review.rating}
                      </span>
                    </footer>
                  </article>
                ))}
              </div>
              <p className="reviews-swipe-hint" aria-hidden="true">
                Листайте отзывы в сторону →
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* LOCATION & HEAVY DARK FOOTER */}
      <footer id="contacts" className="footer-section">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-info" data-reveal="">
              <h2 className="poster-h2 poster-h2--light">
                ШЕКСНИНСКИЙ
                <br />
                ПРОСПЕКТ, 23
              </h2>
              <p className="footer-city">Череповец · {BUSINESS.district}</p>

              <dl className="info-rows">
                <div className="info-rows__item">
                  <dt>Режим работы</dt>
                  <dd>{BUSINESS.hoursFull}</dd>
                </div>
                <div className="info-rows__item">
                  <dt>Телефон</dt>
                  <dd>
                    <a href={BUSINESS.phoneHref} className="footer-phone">
                      {BUSINESS.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="info-rows__item">
                  <dt>Детали</dt>
                  <dd>
                    Можно с собакой · Бесплатная парковка · Wi-Fi · Оплата
                    картой, по QR-коду или наличными · Подарочные сертификаты
                  </dd>
                </div>
              </dl>

              <div className="footer-actions">
                <a
                  href={BUSINESS.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--red"
                >
                  Записаться в YCLIENTS
                </a>
                <a
                  href={BUSINESS.yandexRouteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--light-outline"
                >
                  Построить маршрут ↗
                </a>
                <a
                  href={BUSINESS.vkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--light-outline"
                >
                  ВКонтакте ↗
                </a>
              </div>
            </div>

            <div className="footer-map" data-reveal="">
              <div className="map-box">
                <iframe
                  title="Карта проезда — барбершоп Il Brutto, Череповец, Шекснинский проспект, 23"
                  src={BUSINESS.yandexMapIframe}
                  className="map-box__iframe"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="map-caption">
                <span>59.094124, 37.925424</span>
                <a
                  href={BUSINESS.yandexOrgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline link-underline--light"
                >
                  Карточка на Яндекс Картах ↗
                </a>
              </div>
            </div>
          </div>

          <div className="footer-wordmark" aria-hidden="true">
            IL BRUTTO
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Il Brutto, Череповец</span>
            <div className="footer-bottom__links">
              <a href={BUSINESS.bookingUrl} target="_blank" rel="noopener noreferrer">
                YCLIENTS
              </a>
              <a href={BUSINESS.vkUrl} target="_blank" rel="noopener noreferrer">
                ВКонтакте
              </a>
              <a href={BUSINESS.yandexOrgUrl} target="_blank" rel="noopener noreferrer">
                Яндекс Карты
              </a>
              <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </footer>

      {/* MOBILE STICKY ACTION BAR */}
      <div className="mobile-bar" role="region" aria-label="Быстрая запись и звонок">
        <a href={BUSINESS.phoneHref} className="mobile-bar__call">
          Позвонить
        </a>
        <a
          href={BUSINESS.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-bar__book"
        >
          Записаться онлайн
        </a>
      </div>

      <Lightbox
        items={visibleGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
