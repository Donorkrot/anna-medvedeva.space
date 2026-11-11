'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from '@/components/LanguageProvider';
import { localizePath } from '@/lib/i18n';

/* Карточка «Управление реальностью» ведёт в НАШ магазин (08.10.2026, просьба
   заказчика). Раньше здесь стоял внешний `https://anna-medvedeva.store`
   с `target="_blank"` — теперь это внутренний раздел сайта, поэтому ссылка
   локализуется и открывается в той же вкладке, как у соседних карточек. */

export default function ProgramsSection() {
  const { tr, lang } = useTranslation();
  const SHOP_HREF = localizePath('/shop', lang);
  const ACADEMY_HREF = localizePath('/academy', lang);
  const MENTORSHIP_HREF = localizePath('/mentorship', lang);

  return (
    <section id="s11" className="section s11-figma">

      {/* ── Desktop ── */}
      <div className="s11-bg desktop-only">
        {/* Кадр с золотой трещиной справа — слой 201:1648 макета главной */}
        <Image src="/images/backgrounds/home-products-bg-v1.jpg" alt="" fill sizes="(min-width: 769px) 100vw, (orientation: landscape) 100vw, 1px" quality={75} />
      </div>

      <h2 className="s11-title desktop-only">{tr('s11_title')}</h2>

      <div className="s11-grid desktop-only">
        <article className="s11-card s11-card--orange">
          <h3 className="s11-card__title">{tr('s11_c1_title')}</h3>
          <p className="s11-card__body">{tr('s11_c1_body')}</p>
          <p className="s11-card__sub">{tr('s11_c1_sub')}</p>
          <Link href={SHOP_HREF} className="s11-btn s11-btn--serif"><span>{tr('s11_btn_c1')}</span></Link>
        </article>

        <article className="s11-card s11-card--yellow">
          <h3 className="s11-card__title">{tr('s11_c2_title')}</h3>
          <p className="s11-card__body">{tr('s11_c2_body')}</p>
          <p className="s11-card__sub">{tr('s11_c2_sub')}</p>
          {/* Статус набора — макет 201:1666 */}
          <p className="s11-card__note">{tr('s11_c2_note')}</p>
          <Link href={ACADEMY_HREF} className="s11-btn"><span>{tr('s11_btn_c2')}</span></Link>
        </article>

        <article className="s11-card s11-card--gold s11-card--tight">
          <h3 className="s11-card__title">{tr('s11_c3_title')}</h3>
          <p className="s11-card__body">{tr('s11_c3_body')}</p>
          <p className="s11-card__sub">{tr('s11_c3_sub')}</p>
          <Link href={MENTORSHIP_HREF} className="s11-btn"><span>{tr('s11_btn')}</span></Link>
        </article>
      </div>

      {/* ── Mobile: HTML from Figma node 1:442 (375×1239) ── */}
      <div className="s11-mobile-html mobile-only">

        {/* Background image */}
        <div className="s11-m-bg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async"
            src="/images/backgrounds/home-products-bg-mobile-v1.webp"
            alt=""
            className="s11-m-bg-img"
            draggable={false}
          />
        </div>

        {/* Gradient top — h:300 black→transparent */}
        <div className="s11-m-grad-top" aria-hidden="true" />

        {/* Title — top:82 center, Cormorant SemiBold 36px */}
        <p className="s11-m-title">{tr('s11_title')}</p>

        {/* Cards — top:174, flex column */}
        <div className="s11-m-cards">

          {/* Card 1 — orange gradient (node 1:447) */}
          <div className="s11-m-card s11-m-card--1">
            <p className="s11-m-card-title">{tr('s11_c1_title')}</p>
            <p className="s11-m-card-body">{tr('s11_c1_body')}</p>
            <p className="s11-m-card-sub">{tr('s11_c1_sub')}</p>
            <Link href={SHOP_HREF} className="s11-m-btn">
              <span>{tr('s11_btn_c1')}</span>
            </Link>
          </div>

          {/* Card 2 — yellow gradient (node 1:454) — internal link to /academy */}
          <div className="s11-m-card s11-m-card--2">
            <p className="s11-m-card-title">{tr('s11_c2_title')}</p>
            <p className="s11-m-card-body">{tr('s11_c2_body')}</p>
            <p className="s11-m-card-sub">{tr('s11_c2_sub')}</p>
            <p className="s11-m-card-note">{tr('s11_c2_note')}</p>
            <Link href={ACADEMY_HREF} className="s11-m-btn">
              <span>{tr('s11_btn_c2')}</span>
            </Link>
          </div>

          {/* Card 3 — gold gradient (node 1:461) */}
          <div className="s11-m-card s11-m-card--3">
            <p className="s11-m-card-title">{tr('s11_c3_title')}</p>
            <p className="s11-m-card-body">{tr('s11_c3_body')}</p>
            <p className="s11-m-card-sub">{tr('s11_c3_sub')}</p>
            <Link href={MENTORSHIP_HREF} className="s11-m-btn">
              <span>{tr('s11_btn')}</span>
            </Link>
          </div>

        </div>

        {/* Gradient bottom — h:71 dark */}
        <div className="s11-m-grad-bot" aria-hidden="true" />

      </div>
    </section>
  );
}
