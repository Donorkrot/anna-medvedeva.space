'use client';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import { useTranslation } from '@/components/LanguageProvider';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import { SHOP_PRODUCTS } from '@/lib/shop-products';
import { SHOP_LANDINGS } from '@/lib/shop-landings';

/** Личка Анны в Telegram — туда же ведут FAQ и `/links`. */
const TG_HREF = 'https://t.me/medvedieva_anna';

/**
 * /shop/<slug> — посадочная страница товара магазина.
 *
 * Страница собирается по тому, что есть в записи лендинга: блоки, макетов
 * которых ещё нет, просто не задаются в `SHOP_LANDINGS` и не рисуются. Так у
 * «Зрелой сексуальности» (826:2740) пока живёт только первый экран.
 *
 * Figma «Проявленность» (desktop, файл RWzfD6FiQ0FxXAkZv2zZLU):
 *  - блок 1 «hero» — 825:2670 (1440×800);
 *  - блок 2 «о чём эта работа» — 824:2484 (1440×700);
 *  - блок 3 «отзывы» — 824:2546 (1440×977);
 *  - блок 4 «CTA-полоса» — 871:1031 (1440×433);
 *  - блок 5 «FAQ» — 868:625: это ОБЩИЙ FAQ сайта в светлой теме, тот же, что на
 *    витрине, поэтому переиспользуется <FAQSection className="faq-light" />;
 *  - подвал — 893:1645: общий <Footer />, светлую тему он сам включает по
 *    pathname (/shop*).
 *
 * Мобильного макета нет: ниже 1100px блоки переходят в поток — та же схема, что
 * на витрине. Страница открыта для индексации — см. layout.tsx рядом.
 */
export default function ShopLandingPage() {
  const { tr, lang } = useTranslation();
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;

  const product = SHOP_PRODUCTS.find((p) => p.id === slug);
  const landing = slug ? SHOP_LANDINGS[slug] : undefined;
  if (!product || !landing) notFound();

  /* Отзывы раскладываются по колонкам подряд: сколько уходит в левую, задано
     в данных (`reviewsSplit`), по умолчанию — половина. У «Проявленности» это
     2 + 2, у «Зрелой сексуальности» — один длинный слева и два коротких справа. */
  const reviews = landing.reviews ?? [];
  const split = landing.reviewsSplit ?? Math.ceil(reviews.length / 2);
  const leftReviews = reviews.slice(0, split);
  const rightReviews = reviews.slice(split);

  const priceLabel = product.priceEur === 0 ? tr('shop_free') : `${product.priceEur} €`;

  /* Кнопка «Получить доступ». Их на странице три — в hero, под карточками-
     фактами (телефон и планшет-портрет) и в CTA-полосе, — и ведут они в одно
     место: на платёжную страницу товара в WayForPay (`payUrl` в каталоге).
     Ссылки заводит заказчик у себя в кабинете. Товар без `payUrl` оставляет
     кнопку неактивной, а не ведёт в никуда. */
  const accessButton = (className?: string) => {
    const cls = className ? `pl-cta-btn ${className}` : 'pl-cta-btn';
    return product.payUrl ? (
      <a className={cls} href={product.payUrl} target="_blank" rel="noopener noreferrer">
        {tr('shop_get_access')}
      </a>
    ) : (
      <button type="button" className={cls} disabled>
        {tr('shop_get_access')}
      </button>
    );
  };

  /* Макеты товаров расходятся в мелочах (кегли, координаты колонок), поэтому
     каждая секция получает ещё и класс с ключом товара: `pl-about pl-about-sex`.
     Общие правила остаются общими, отличия переопределяются точечно. */
  const sec = (base: string) => (landing.cssKey ? `${base} ${base}-${landing.cssKey}` : base);

  return (
    <main className={landing.heroTheme === 'dark' ? 'pl pl-dark' : 'pl'} data-lang={lang}>
      {/* ── Блок 1 — hero (825:2670 светлый / 826:2740 тёмный, 1440×800) ─── */}
      <section className={`${sec('pl-hero')}${landing.heroTheme === 'dark' ? ' pl-hero-dark' : ''}`}>
        <div className="pl-hero-bg" aria-hidden="true">
          <Image
            src={landing.bg.hero}
            alt=""
            fill
            sizes="100vw"
            priority
            quality={75}
            style={{ objectFit: 'cover', objectPosition: 'left center' }}
          />
        </div>

        <p className="pl-hero-overline">{landing.overline[lang]}</p>
        {/* Заголовок из макета, если он отличается от названия в каталоге
            (регистр, ручной перенос строки), иначе — название товара. */}
        <h1 className="pl-hero-title">{(landing.heroTitle ?? product.title)[lang]}</h1>
        <p className="pl-hero-tagline">{landing.tagline[lang]}</p>

        <p className="pl-hero-price">{priceLabel}</p>
        {/* «Запись · 4 встречи»: хвост в макете «Стань ТОЙ Самой» полужирный —
            выделен состав курса. У остальных товаров его нет. */}
        <p className="pl-hero-duration">
          {landing.duration[lang]}
          {landing.durationStrong && <strong>{landing.durationStrong[lang]}</strong>}
        </p>
        <p className="pl-hero-access">{tr('shop_access_after_payment')}</p>

        {accessButton('pl-hero-btn')}
        {/* «Нужны другие способы оплаты» ведёт в личку Анны: там подбирают
            способ оплаты вручную. Переход считается в GA как contact_telegram
            (правило по href в analytics.ts). */}
        <a
          className="pl-hero-payments"
          href={TG_HREF}
          target="_blank"
          rel="noopener noreferrer"
        >
          {tr('shop_other_payment')}
        </a>

        {/* Ряд ключевых слов под кнопкой — есть только в макете «Стань ТОЙ
            Самой» (789:350). */}
        {landing.heroTags && <p className="pl-hero-tags">{landing.heroTags[lang]}</p>}
      </section>

      {/* ── Блок 2 — о чём эта работа (Figma 824:2484, 1440×700) ─────────── */}
      {landing.about && landing.facts && landing.bg.about && (
      <section className={sec('pl-about')}>
        <div className="pl-about-bg" aria-hidden="true">
          <Image
            src={landing.bg.about}
            alt=""
            fill
            sizes="100vw"
            quality={75}
            style={{ objectFit: 'fill' }}
          />
        </div>

        <p className="pl-about-label">{tr('shop_about_label')}</p>
        <h2 className="pl-about-title">{(landing.aboutTitle ?? product.title)[lang]}</h2>
        <div className="pl-about-text">
          {landing.about![lang].map((paragraph, i) => (
            <p key={i}>{withEmphasis(paragraph)}</p>
          ))}
        </div>

        <div className="pl-facts">
          {landing.facts!.map((fact, i) => (
            <article className="pl-fact" key={i}>
              <p className="pl-fact-num">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="pl-fact-title">{fact.title[lang]}</h3>
              <p className="pl-fact-value">{fact.value[lang]}</p>
            </article>
          ))}
        </div>

        {/* Кнопка под карточками — только на телефоне (просьба заказчика
            07.10.2026): на длинной мобильной странице от hero до CTA-полосы
            далеко, и отсюда нужен прямой переход к оплате. На десктопе скрыта
            — там карточки стоят оверлеем по координатам макета. */}
        {accessButton('pl-about-btn')}
      </section>
      )}

      {/* ── Блок «реальные запросы участниц» (Figma 854:411, 1440×941) ────
          Есть только у «Стань ТОЙ Самой»: нумерованный список фраз на
          полупрозрачной подложке. Секция в потоке — пунктов много, и на UA/EN
          они длиннее, фиксированная высота обрезала бы список. */}
      {landing.asks && landing.bg.asks && (
      <section className={sec('pl-asks')}>
        <div className="pl-asks-bg" aria-hidden="true">
          <Image
            src={landing.bg.asks}
            alt=""
            fill
            sizes="100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
        </div>

        <p className="pl-asks-label">{tr('shop_asks_label')}</p>
        <h2 className="pl-asks-title">{(landing.asksTitle ?? product.title)[lang]}</h2>
        {landing.asksSubtitle && (
          <p className="pl-asks-sub">{landing.asksSubtitle[lang]}</p>
        )}

        <ol className="pl-asks-list">
          {landing.asks![lang].map((item, i) => (
            <li className="pl-ask" key={i}>
              <span className="pl-ask-num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="pl-ask-text">{item}</span>
            </li>
          ))}
        </ol>
      </section>
      )}

      {/* ── Блок 3 — отзывы (Figma 824:2546, 1440×977) ───────────────────── */}
      {reviews.length > 0 && landing.bg.reviews && (
      <section className={sec('pl-reviews')}>
        <div className="pl-reviews-bg" aria-hidden="true">
          <Image
            src={landing.bg.reviews}
            alt=""
            fill
            sizes="100vw"
            quality={75}
            style={{ objectFit: 'fill' }}
          />
        </div>

        <p className="pl-reviews-label">{tr('shop_reviews_label')}</p>
        {/* Заголовок над карточками — только в макете «Стань ТОЙ Самой». */}
        {landing.reviewsTitle && (
          <h2 className="pl-reviews-title">{landing.reviewsTitle[lang]}</h2>
        )}

        {/* Карточки по содержимому: в макете у них разная высота, а UA/EN
            длиннее RU — фиксированная высота обрезала бы текст.
            Раскладка — из данных: две независимые колонки («Проявленность»,
            «Зрелая сексуальность») или общая сетка, где отзыв с `wide`
            занимает обе колонки («Дары Смерти»). */}
        {landing.reviewsLayout === 'grid' ? (
          <div className="pl-reviews-grid">
            {reviews.map((review, i) => (
              <ReviewCard
                key={i}
                review={review}
                lang={lang}
                className={review.wide ? 'pl-review-wide' : undefined}
              />
            ))}
          </div>
        ) : (
          <div className="pl-reviews-grid">
            <div className="pl-reviews-col">
              {leftReviews.map((review, i) => (
                <ReviewCard key={i} review={review} lang={lang} />
              ))}
            </div>
            <div className="pl-reviews-col">
              {rightReviews.map((review, i) => (
                <ReviewCard key={i} review={review} lang={lang} />
              ))}
            </div>
          </div>
        )}
      </section>
      )}

      {/* ── Блок 4 — CTA-полоса (Figma 871:1031, 1440×433) ───────────────── */}
      {landing.ctaNote && landing.bg.cta && (
      <section className={sec('pl-cta')}>
        <div className="pl-cta-bg" aria-hidden="true">
          <Image
            src={landing.bg.cta}
            alt=""
            fill
            sizes="100vw"
            quality={75}
            style={{ objectFit: 'fill' }}
          />
        </div>

        <div className="pl-cta-card">
          <p className="pl-cta-overline">
            {(landing.ctaOverline ?? landing.overline)[lang]}
          </p>
          <p className="pl-cta-note">{landing.ctaNote![lang]}</p>
          <div className="pl-cta-row">
            <span className="pl-cta-price">{priceLabel}</span>
            {accessButton()}
          </div>
          {/* Ряд ключевых слов в карточке — как в hero, только у «Стань ТОЙ
              Самой» (871:1125). */}
          {landing.heroTags && <p className="pl-cta-tags">{landing.heroTags[lang]}</p>}
        </div>
      </section>
      )}

      {/* ── Блок 5 — FAQ (Figma 868:625): общий FAQ сайта в светлой теме,
          но со своим кадром (слой 868:626) — у него золотая трещина уходит
          в самый правый край, а не проходит по центру, как на витрине.
          Нет кадра — лендинг ещё собирается, и FAQ с подвалом не показываем:
          страница обрывается на последнем готовом блоке. */}
      {landing.bg.faq && (
        <>
          {/* Вопросы — свой набор магазина (`shop_faq_*`), тот же, что на
              витрине: общий FAQ сайта здесь не по теме. */}
          <FAQSection
            className="faq-light pl-faq"
            bgSrc={landing.bg.faq}
            items={[
              { q: tr('shop_faq_q1'), a: tr('shop_faq_a1') },
              { q: tr('shop_faq_q2'), a: tr('shop_faq_a2') },
              { q: tr('shop_faq_q3'), a: tr('shop_faq_a3') },
              { q: tr('shop_faq_q4'), a: tr('shop_faq_a4') },
              { q: tr('shop_faq_q5'), a: tr('shop_faq_a5') },
            ]}
          />
          {/* ── Подвал (Figma 893:1645) — общий подвал сайта ─────────────── */}
          <Footer />
        </>
      )}
    </main>
  );
}

/**
 * Полужирные вставки внутри абзаца: `**слово**` → <strong>. В макете «Стань
 * ТОЙ Самой» так выделено одно слово в описании (789:376); остальным товарам
 * это не нужно, и их тексты проходят через функцию без изменений.
 */
function withEmphasis(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    /* Нечётные куски — то, что стояло между `**`. */
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part,
  );
}

/** Карточка отзыва: кавычка, абзацы, имя — как в макете (824:2566 и соседние). */
function ReviewCard({
  review,
  lang,
  className,
}: {
  review: NonNullable<(typeof SHOP_LANDINGS)[string]['reviews']>[number];
  lang: 'ru' | 'ua' | 'en';
  className?: string;
}) {
  return (
    <figure className={className ? `pl-review ${className}` : 'pl-review'}>
      <span className="pl-review-quote" aria-hidden="true">
        “
      </span>
      <blockquote className="pl-review-text">
        {review.text[lang].map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </blockquote>
      <figcaption className="pl-review-name">{review.name[lang]}</figcaption>
    </figure>
  );
}
