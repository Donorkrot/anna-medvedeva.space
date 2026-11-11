'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from '@/components/LanguageProvider';
import { localizePath } from '@/lib/i18n';

export default function UnitySection() {
  const { tr, lang } = useTranslation();

  return (
    <section id="s10" className="section s10-figma">

      {/* ── Desktop (Figma 1440×700, node 1:156) ── */}
      <div className="s10-d desktop-only">
        <div className="s10-d-bg" aria-hidden="true">
          {/* next/image → автоматический avif/webp + подбор ширины под deviceSizes.
              Раньше это был сырой <img> с полным JPG (~171 КБ) в обход оптимизатора —
              теперь ~50 КБ. object-fit:cover задаётся в .s10-d-bg img. */}
          <Image src="/images/backgrounds/bg-s10-desktop.jpg" alt="" fill sizes="(min-width: 769px) 100vw, (orientation: landscape) 100vw, 1px" quality={65} />
        </div>
        <div className="s10-d-title">
          <h2 className="s10-d-h2">{tr('s10_title_1')} {tr('s10_title_2')}</h2>
          <p className="s10-d-intro">{tr('s10_intro')}</p>
        </div>
        <div className="s10-d-step s10-d-step--1">
          <p className="s10-d-text">{tr('s10_item1')}</p>
          <div className="s10-d-line" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src="/images/content/s10-line.png" alt="" />
          </div>
        </div>
        <div className="s10-d-step s10-d-step--2">
          <p className="s10-d-text">{tr('s10_item2')}</p>
          <div className="s10-d-line" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src="/images/content/s10-line.png" alt="" />
          </div>
        </div>
        <div className="s10-d-step s10-d-step--3">
          <div className="s10-d-text-wrap">
            <p className="s10-d-text">{tr('s10_item3')}</p>
          </div>
          <div className="s10-d-line" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src="/images/content/s10-line.png" alt="" />
          </div>
        </div>
        {/* Кнопка — макет 201:1731 */}
        <Link href={localizePath('/academy', lang)} className="s10-d-btn">{tr('s11_c2_title')}</Link>
      </div>

      {/* ── Mobile: HTML from Figma node 1:425 (375×788) ── */}
      <div className="s10-mobile-html mobile-only">

        {/* Image — x:0 y:163 w:375 h:295 (Figma node 1:429) */}
        <div className="s10-m-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async"
            src="/images/backgrounds/bg-s10-mobile.webp"
            alt=""
            className="s10-m-img-bg"
            draggable={false}
          />
        </div>

        {/* Title "СИЛА В ЕДИНСТВЕ" — x:30 y:40 w:315, Cormorant SemiBold 36px #fff5ef */}
        {/* Перенос как в макете 201:468 — после первого слова: «СИЛА / В ЕДИНСТВЕ» */}
        <p className="s10-m-title">{`${tr('s10_title_1')} ${tr('s10_title_2')}`.replace(' ', '\n')}</p>

        {/* Intro "Живая экосистема…" — x:30 y:110 w:315, Raleway Medium 18px #fff5ef */}
        <p className="s10-m-intro">{tr('s10_intro')}</p>

        {/* Item 1 — text x:20 y:488 w:203 h:57 | line y:575 w:352 h:2 */}
        <div className="s10-m-item s10-m-item--1">
          <p className="s10-m-item-text">{tr('s10_item1')}</p>
          <div className="s10-m-line" aria-hidden="true" />
        </div>

        {/* Item 2 — text x:20 y:605 w:200 h:38 | line y:673 w:301 h:2 */}
        <div className="s10-m-item s10-m-item--2">
          <p className="s10-m-item-text">{tr('s10_item2')}</p>
          <div className="s10-m-line" aria-hidden="true" />
        </div>

        {/* Item 3 — text x:20 y:703 w:272 h:38 | line y:771 w:245 h:2 */}
        <div className="s10-m-item s10-m-item--3">
          <p className="s10-m-item-text">{tr('s10_item3')}</p>
          <div className="s10-m-line" aria-hidden="true" />
        </div>

        {/* «Об Академии» — макет 201:470 (на десктопе та же кнопка — «Узнать больше») */}
        <Link href={localizePath('/academy', lang)} className="s10-m-btn">{tr('s11_c2_title')}</Link>

      </div>
    </section>
  );
}
