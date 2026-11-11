'use client';
import Image from 'next/image';
import { useTranslation } from '@/components/LanguageProvider';
import { localizePath } from '@/lib/i18n';

export default function AnnaSection() {
  const { tr, lang } = useTranslation();

  return (
    <section id="s7" className="section s7-figma">

      {/* ── Desktop ── */}
      <div className="s7-bg desktop-only">
        <Image src="/images/backgrounds/bg-s7-desktop.jpg" alt="" fill sizes="(min-width: 769px) 100vw, (orientation: landscape) 100vw, 1px" />
      </div>

      <div className="s7-photo desktop-only">
        <Image src="/images/content/s7-photo-desktop.jpg" alt={tr('a11y_anna_alt')} fill sizes="(min-width: 769px) 33vw, (orientation: landscape) 33vw, 1px" style={{ objectFit: 'cover' }} />
      </div>

      {/* Текстовая колонка — макет 201:1762 (x 155, y 56, ширина 786) */}
      <div className="s7-d desktop-only">
        <h2 className="s7-d-title">{tr('s7_d_title')}</h2>
        <h3 className="s7-name">
          <span className="s7-name__accent">{tr('s7_name')}</span>
          <span className="s7-name__suffix">{tr('s7_name_suffix')}</span>
        </h3>
        <p className="s7-d-lead">{tr('s7_name_title')}</p>
        <p className="s7-d-bio">{tr('s7_d_bio')}</p>

        {/* Цифры — макет 201:1770 */}
        <dl className="s7-d-stats">
          {([1, 2, 3, 4] as const).map((n) => (
            <div className="s7-d-stat" key={n}>
              <dt className="s7-d-stat__num">{tr(`s7_stat${n}_num`)}</dt>
              <dd className="s7-d-stat__label">{tr(`s7_stat${n}_label`)}</dd>
            </div>
          ))}
        </dl>

        {/* Кнопки — макет 201:1775 «О мастере» и 201:1777 «Записаться на консультацию» */}
        <a href={localizePath('/about', lang)} className="s7-d-btn">{tr('s7_btn2')}</a>
        <a href={localizePath('/consultation', lang)} className="s7-d-btn s7-d-btn--secondary">{tr('home_hero_btn_consult')}</a>
      </div>

      {/* ── Mobile: HTML from Figma node 1:993 (375×1019) ── */}
      <div className="s7-mobile-html mobile-only">

        {/* Background — x:0 y:0 w:375 h:1019, #332000 dark overlay + 60% photo */}
        <div className="s7-m-bg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async"
            src="/images/backgrounds/bg-s7-mobile-crop-v1.webp"
            alt=""
            className="s7-m-bg-img"
            draggable={false}
          />
        </div>

        {/* Заголовок — макет главной 201:417 (x 30, y 40) */}
        <div className="s7-m-title-block">
          <p className="s7-m-heading">{tr('s7_d_title').replace(' ', '\n')}</p>
        </div>

        {/* Subtitle — x:30 y:207 w:291 h:63 */}
        <div className="s7-m-subtitle">
          {/* "Anna Medvedieva" — y:0, Cormorant SemiBold 36px #de8b23 */}
          <p className="s7-m-name">{tr('s7_name')}</p>
          {/* "State Master" — y:39, Cormorant Light 24px #fff5ef
              s7_name_suffix = " — Мастер Состояния" — split off the dash prefix */}
          <p className="s7-m-role">{tr('s7_name_suffix').split(/\s*[—–]\s*/).pop()}</p>
        </div>

        {/* Photo — x:0 y:298 w:375 h:288 (Figma node 1:995) */}
        <div className="s7-m-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async"
            src="/images/content/s7-photo-mobile.webp"
            alt={tr('a11y_anna_alt')}
            className="s7-m-photo-img"
            draggable={false}
          />
        </div>

        {/* Main text — x:30 y:596 w:315 h:256 */}
        <div className="s7-m-main">
          {/* Lead "A specialist…" — y:0, Cormorant Light 24px */}
          <p className="s7-m-specialist">{tr('s7_name_title')}</p>
          {/* Bio — y:85, Raleway Regular 16px */}
          <p className="s7-m-bio">{tr('s7_d_bio')}</p>
        </div>

        {/* Цифры 2×2 — макет 201:430 (y 747) */}
        <dl className="s7-m-stats">
          {([1, 2, 3, 4] as const).map((n) => (
            <div className="s7-d-stat" key={n}>
              <dt className="s7-d-stat__num">{tr(`s7_stat${n}_num`)}</dt>
              <dd className="s7-d-stat__label">{tr(`s7_stat${n}_label`)}</dd>
            </div>
          ))}
        </dl>

        {/* Кнопки — 201:425 (y 1007) и 201:426 (y 1076) */}
        <a href={localizePath('/about', lang)} className="s7-m-btn s7-m-btn--consult">
          <span>{tr('s7_btn2')}</span>
        </a>
        <a href={localizePath('/consultation', lang)} className="s7-m-btn s7-m-btn--about">
          <span>{tr('home_hero_btn_consult')}</span>
        </a>

      </div>
    </section>
  );
}
