'use client';
import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { useTranslation } from '@/components/LanguageProvider';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { localizePath } from '@/lib/i18n';
import { SHOP_PRODUCTS } from '@/lib/shop-products';
import { SHOP_LANDINGS } from '@/lib/shop-landings';
import type { ShopProductKind } from '@/lib/shop-products';
import type { TranslationKey } from '@/lib/translations';

/**
 * /shop — интернет-магазин: записи квантовых расстановок и курсы.
 *
 * Figma (desktop):
 *  - блок 1 «витрина» — node 883:1256 (1440×1075);
 *  - блок 2 «FAQ» — node 871:1056 (1440×800) — это ОБЩИЙ FAQ сайта
 *    (<FAQSection />): вопросы в макете совпадают с faq_q1…faq_q8 дословно;
 *  - подвал — node 871:1101 (1440×495) — общий <Footer /> сайта (s12).
 * Мобильного макета пока нет: ниже 768px карточки просто складываются в одну
 * колонку, это временное поведение до отдельной мобильной разметки.
 *
 * Страница пока черновая и намеренно не подключена к навигации и sitemap.
 */
const KIND_KEY: Record<ShopProductKind, TranslationKey> = {
  constellation: 'shop_type_constellation',
  course: 'shop_type_course',
  webinar: 'shop_type_webinar',
  book: 'shop_type_book',
};

/** Фильтры панели. Макета панели нет — собрана в стилистике витрины.
 *  Порядок групп и подписи заданы заказчицей: тип продукта, затем стоимость.
 *
 *  «Все» — первая кнопка группы типов (вернулась 08.10.2026 по просьбе
 *  заказчика; 01.10 её временно убирали). Она же показывает текущее состояние:
 *  подсвечена, пока тип не выбран. Фильтр по-прежнему снимается и повторным
 *  нажатием на выбранную кнопку. Состояние «ничего не выбрано» — `'all'`.
 *  ⚠️ У цен своей кнопки «Все цены» нет: заказчик просил одну. */
type KindFilter = ShopProductKind | 'all';
const KIND_FILTERS: { value: KindFilter; label: TranslationKey }[] = [
  { value: 'all', label: 'shop_filter_all' },
  { value: 'course', label: 'shop_filter_courses' },
  { value: 'constellation', label: 'shop_filter_constellations' },
  { value: 'webinar', label: 'shop_filter_webinars' },
  /* Книг в панели нет намеренно: они видны, пока фильтр по типу не выбран,
     и в «Бесплатных». */
];

/** Бесплатный продукт — тот, у которого `priceEur === 0`. */
type PriceFilter = 'all' | 'paid' | 'free';
const PRICE_FILTERS: { value: Exclude<PriceFilter, 'all'>; label: TranslationKey }[] = [
  { value: 'paid', label: 'shop_filter_paid' },
  { value: 'free', label: 'shop_filter_free' },
];

export default function ShopPage() {
  const { tr, lang } = useTranslation();
  const [kind, setKind] = useState<KindFilter>('all');
  const [price, setPrice] = useState<PriceFilter>('all');
  const [query, setQuery] = useState('');

  /* Фильтр из ссылки: `/shop?price=free` открывает витрину сразу на
     бесплатных (кнопка «Бесплатные материалы» на «Методе», 11.11.2026).
     Читаем после монтирования, а не через useSearchParams: страница
     пререндерится статически, и тому понадобилась бы Suspense-граница. */
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get('price');
    // Адрес доступен только на клиенте (страница статическая) — один раз после гидрации.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (p === 'free' || p === 'paid') setPrice(p);
  }, []);

  /** Тип + стоимость + поиск. Ищем по названию И по типу продукта в текущей
   *  локали — по той самой подписи, что стоит в карточке («Квантовая
   *  расстановка», «Курс», «Вебинар», «Книга»), поэтому «курс» находит курсы,
   *  а «расстановка» — расстановки. По `meta` и `excerpt` поиск по-прежнему НЕ
   *  идёт: так просила заказчица, иначе запрос вроде «час» выдаёт всё подряд
   *  из строки длительности. */
  const products = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHOP_PRODUCTS.filter((p) => {
      if (kind !== 'all' && p.kind !== kind) return false;
      if (price === 'free' && p.priceEur !== 0) return false;
      if (price === 'paid' && p.priceEur === 0) return false;
      if (!q) return true;
      const haystack = `${p.title[lang]} ${tr(KIND_KEY[p.kind])}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [kind, price, query, lang, tr]);

  return (
    <main className="shop" data-lang={lang}>
      {/* ── Блок 1 — витрина (Figma 883:1256) ───────────────────────────── */}
      <section className="shop-hero">
        {/* Запечённый фон блока — кадр из макета (Figma 883:1256, слой 817:546):
            узлы сети собраны в левом верхнем углу, низ уходит в чистый свет. */}
        <div className="shop-hero-bg" aria-hidden="true">
          <Image
            src="/images/shop/shop-hero-bg-v2.png"
            alt=""
            fill
            sizes="100vw"
            priority
            quality={75}
            style={{ objectFit: 'fill' }}
          />
        </div>

        <p className="shop-overline">{tr('shop_overline')}</p>
        <h1 className="shop-title">{tr('shop_title')}</h1>
        <p className="shop-note">{tr('shop_note')}</p>

        {/* ── Навигация по магазину: тип продукта + поиск ──────────────── */}
        <div className="shop-toolbar">
          <div className="shop-search">
            <svg className="shop-search__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M16.5 16.5L21 21" strokeLinecap="round" />
            </svg>
            {/* 16px у input не уменьшать — iOS Safari зумит страницу при фокусе. */}
            <input
              type="search"
              className="shop-search__input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tr('shop_search_placeholder')}
              aria-label={tr('shop_search_label')}
            />
          </div>

          <div className="shop-filters" role="group" aria-label={tr('shop_filter_label')}>
            {KIND_FILTERS.map((f) => {
              /* «Все» — это весь каталог: она снимает ОБА фильтра, и тип, и
                 стоимость (08.10.2026, просьба заказчика: «при выборе „Все“
                 показываются и платные, и бесплатные»). Раньше она сбрасывала
                 только тип, и с выбранными «Платными» каталог не возвращался
                 целиком. По той же причине подсвечена она только когда снято
                 всё — иначе горела бы вместе с «Платные». */
              const isAll = f.value === 'all';
              const active = isAll ? kind === 'all' && price === 'all' : kind === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  className={`shop-filter${active ? ' shop-filter--active' : ''}`}
                  aria-pressed={active}
                  onClick={() => {
                    if (isAll) {
                      setKind('all');
                      setPrice('all');
                      return;
                    }
                    /* Повторный клик по выбранной кнопке снимает фильтр типа. */
                    setKind((cur) => (cur === f.value ? 'all' : f.value));
                  }}
                >
                  {tr(f.label)}
                </button>
              );
            })}
          </div>

          {/* Черта делит две группы кнопок — без неё ряд читается сплошным.
              На узких экранах панель встаёт в столбец и черта прячется:
              группы и так разнесены по строкам. */}
          <span className="shop-toolbar-sep" aria-hidden="true" />

          <div className="shop-filters" role="group" aria-label={tr('shop_price_filter_label')}>
            {PRICE_FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                className={`shop-filter${price === f.value ? ' shop-filter--active' : ''}`}
                aria-pressed={price === f.value}
                onClick={() => setPrice((cur) => (cur === f.value ? 'all' : f.value))}
              >
                {tr(f.label)}
              </button>
            ))}
          </div>
        </div>

        {products.length === 0 && <p className="shop-empty">{tr('shop_empty')}</p>}

        <div className="shop-grid">
          {products.map((p) => {
            /* Обложка кликабельна (просьба заказчика 07.10.2026) и ведёт туда же,
               куда название и кнопка: есть лендинг — на страницу товара; нет, но
               товар бесплатный со ссылкой (книга «ДНК Реальности») — на саму
               ссылку в новой вкладке. Если вести некуда, остаётся обычный <div>.
               Имя ссылке даёт aria-label: у обложек alt пустой (декоративные —
               название товара стоит строкой ниже), и без него ссылка была бы
               безымянной. */
            const landing = Boolean(SHOP_LANDINGS[p.id]);
            const mediaProps = { className: 'shop-card-media', 'aria-label': p.title[lang] };
            const media = (
              <>
                <Image
                  className="shop-card-img shop-card-img--d"
                  src={p.image}
                  alt=""
                  fill
                  /* Доля вьюпорта, которую занимает обложка: на телефоне это
                     вся ширина карточки (84vw), на планшете колонка из двух
                     (≈45vw), на десктопе — одна из пяти (≈17vw). */
                  sizes="(max-width: 699px) 84vw, (max-width: 1100px) 45vw, 17vw"
                  quality={85}
                  style={{ objectFit: 'cover' }}
                />
                {/* Своя обложка под мобильную карточку: там кадр 2:1, и из
                    квадратной обрезались бы верх и низ. Показывается вместо
                    основной ниже 700px (см. .shop-card-img--m в globals.css). */}
                {p.imageMobile && (
                  <Image
                    className="shop-card-img shop-card-img--m"
                    src={p.imageMobile}
                    alt=""
                    fill
                    sizes="84vw"
                    quality={85}
                    style={{ objectFit: 'cover' }}
                  />
                )}
              </>
            );

            return (
              <article className="shop-card" key={p.id}>
                {landing ? (
                  <Link {...mediaProps} href={localizePath(`/shop/${p.id}`, lang)}>
                    {media}
                  </Link>
                ) : p.priceEur === 0 && p.href ? (
                  <a {...mediaProps} href={p.href} target="_blank" rel="noopener noreferrer">
                    {media}
                  </a>
                ) : (
                  <div className="shop-card-media">{media}</div>
                )}

                <div className="shop-card-body">
                  {/* Шапка карточки: название и под ним тип (порядок задан
                      заказчиком 06.10.2026 — сначала имя товара, служебная
                      надпись типа второй строкой). Названия в макете витрины
                      нет — добавлено по просьбе заказчицы; две строки живут в
                      одной группе со своим мелким зазором, иначе общий ритм
                      карточки фиксированной высоты выдавливает анонс. */}
                  <div className="shop-card-head">
                    {/* На телефоне «ПОДРОБНЕЕ» не помещается в половину карточки,
                        поэтому ссылкой на страницу товара работает само название.
                        На десктопе выглядит как обычный заголовок. */}
                    <h3 className="shop-card-title">
                      {SHOP_LANDINGS[p.id] ? (
                        <Link
                          className="shop-card-title-link"
                          href={localizePath(`/shop/${p.id}`, lang)}
                        >
                          {p.title[lang]}
                        </Link>
                      ) : (
                        p.title[lang]
                      )}
                    </h3>
                    <p className="shop-card-type">{tr(KIND_KEY[p.kind])}</p>
                  </div>
                  <p className="shop-card-meta">{p.meta[lang]}</p>
                  <p className="shop-card-desc">{p.excerpt[lang]}</p>

                  {/* Страница товара есть не у всех. Там, где её нет (книга «ДНК
                      Реальности»), надпись не показываем совсем — просьба
                      заказчика 06.10.2026: неактивная «ПОДРОБНЕЕ» читалась как
                      сломанная кнопка. Вместо неё пустая распорка: на ней держится
                      `margin-top: auto`, которым низ карточки прижат к краю. */}
                  {SHOP_LANDINGS[p.id] ? (
                    <Link className="shop-card-more" href={localizePath(`/shop/${p.id}`, lang)}>
                      {tr('shop_more')} <span aria-hidden="true">→</span>
                    </Link>
                  ) : (
                    <span className="shop-card-more shop-card-more--empty" aria-hidden="true" />
                  )}

                  <span className="shop-card-divider" aria-hidden="true" />

                  {/* Бесплатный материал со ссылкой открывается прямо из карточки:
                      страниц товаров ещё нет, а книга уже лежит по той же ссылке,
                      что в подвале сайта и на /links.
                      Платный ведёт на свою страницу WayForPay (`payUrl` в
                      каталоге). Товар без платёжной ссылки оставляет кнопку
                      неактивной — так же, как «ПОДРОБНЕЕ» без лендинга. */}
                  {p.priceEur === 0 && p.href ? (
                    <a
                      className="shop-card-buy"
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {tr(p.kind === 'book' ? 'shop_read' : 'shop_watch')}
                    </a>
                  ) : p.priceEur === 0 ? (
                    /* Бесплатное видео без ссылки — «Смотреть» неактивна, а не
                       «Оплатить»: платить тут не за что. */
                    <button type="button" className="shop-card-buy" disabled>
                      {tr(p.kind === 'book' ? 'shop_read' : 'shop_watch')}
                    </button>
                  ) : p.payUrl ? (
                    <a
                      className="shop-card-buy"
                      href={p.payUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {tr('shop_buy')}
                    </a>
                  ) : (
                    <button type="button" className="shop-card-buy" disabled>
                      {tr('shop_buy')}
                    </button>
                  )}

                  <div className="shop-card-price">
                    <span className="shop-card-price-label">{tr('shop_price_label')}</span>
                    <span className="shop-card-price-value">
                      {p.priceEur === 0 ? tr('shop_free') : `${p.priceEur} €`}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ── Блок 2 — FAQ (Figma 871:1056) ────────────────────────────────
          Компонент общий, а вопросы — СВОИ (07.10.2026, просьба заказчика):
          в магазине спрашивают про оплату, доступ и записи, а не про
          знакомство с проектом. Набор `shop_faq_*` тот же, что на страницах
          товаров; ссылки в ответах зашиты в слова markdown-разметкой. */}
      <FAQSection
        className="faq-light"
        bgSrc="/images/shop/shop-faq-bg-v1.png"
        items={[
          { q: tr('shop_faq_q1'), a: tr('shop_faq_a1') },
          { q: tr('shop_faq_q2'), a: tr('shop_faq_a2') },
          { q: tr('shop_faq_q3'), a: tr('shop_faq_a3') },
          { q: tr('shop_faq_q4'), a: tr('shop_faq_a4') },
          { q: tr('shop_faq_q5'), a: tr('shop_faq_a5') },
        ]}
      />

      {/* ── Подвал (Figma 871:1101) — общий подвал сайта (s12) ─────────── */}
      <Footer />
    </main>
  );
}
