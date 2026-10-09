'use client';
import Image from "next/image";
import { useTranslation } from '@/components/LanguageProvider';
import { localizePath } from '@/lib/i18n';
import Footer from '@/components/Footer';
import LiteYouTube from '@/components/LiteYouTube';
import Breadcrumbs from '@/components/Breadcrumbs';

const ASSET_VERSION = '20260418-hq3x';
const v = (p: string) => `${p}?v=${ASSET_VERSION}`;

function aboutPath(type: 'desk' | 'mob', section: number, lang: string): string {
  const base = type === 'desk' ? '/images/backgrounds/about' : '/images/mobile/about';
  // EN desktop exports exist; EN mobile falls back to RU until those are ready.
  let langDir = '';
  if (lang === 'ua') langDir = '/ua';
  else if (lang === 'en' && type === 'desk') langDir = '/en';
  return v(`${base}${langDir}/a${section}.jpg`);
}

// Desktop aspect ratios from actual image dimensions (a1–a10, footer is separate)
const DESKTOP_RATIOS = [
  '1440 / 700',  // a1
  '1440 / 807',  // a2
  '1440 / 700',  // a3
  '1440 / 700',  // a4
  '1440 / 700',  // a5
  '1440 / 685',  // a6
  '1440 / 700',  // a7
  '1440 / 700',  // a8
  '1440 / 700',  // a9
  '1440 / 700',  // a10
];

const DESKTOP_BGS = [
  '#1a0d05', '#e0d0c4', '#e8ddd4', '#e8ddd4', '#e8ddd4',
  '#2a1a42', '#3d2a1a', '#e8ddd4', '#1a0d05', '#1a0d05',
];

export default function AboutPage() {
  const { lang, tr } = useTranslation();

  return (
    <main className="about-pg">
      <Breadcrumbs
        lang={lang}
        items={[
          { name: 'Главная', path: '/' },
          { name: 'О мастере', path: '/about' },
        ]}
      />
      {Array.from({ length: 10 }, (_, i) => i + 1).map((n, i) => (
        <section
          key={`a${n}`}
          className={`consult-section${i === 0 ? ' a1-figma' : i === 1 ? ' a2-figma' : i === 2 ? ' a3-figma' : i === 3 ? ' a4-figma' : i === 4 ? ' a5-figma' : i === 5 ? ' a6-figma' : i === 6 ? ' a7-figma' : i === 7 ? ' a8-figma' : i === 8 ? ' a9-figma' : i === 9 ? ' a10-figma' : ''}`}
          style={{ aspectRatio: DESKTOP_RATIOS[i], background: DESKTOP_BGS[i] }}
        >
          {i === 0 ? (
            <>
              {/* Desktop a1 — Figma node 1-2008 (1440×700): clean bg + photo + HTML text */}
              <div className="a1-d desktop-only">
                <div className="a1-d-bg" aria-hidden="true">
                  <Image src="/images/about/a1-d-bg.png" alt="" fill sizes="(min-width: 769px) 83vw, (orientation: landscape) 83vw, 1px" priority />
                </div>
                <div className="a1-d-photo" aria-hidden="true">
                  <Image src="/images/about/a1-d-photo.png" alt={tr('a11y_anna_alt')} fill sizes="(min-width: 769px) 42vw, (orientation: landscape) 42vw, 1px" priority />
                </div>
                <div className="a1-d-text">
                  {/* Единственный h1 страницы /about — главный видимый заголовок.
                      Мобильный дубль ниже остаётся h2, чтобы не плодить h1. */}
                  <h1 className="a1-title">
                    <span className="a1-title__name">{tr('about_a1_title_name')}</span>
                    <span className="a1-title__sep">{' — '}</span>
                    <span className="a1-title__rest">{tr('about_a1_title_rest')}</span>
                  </h1>
                  <div className="a1-body">
                    <p>{tr('about_a1_body_1')}</p>
                    <p>{tr('about_a1_body_2')}</p>
                  </div>
                </div>
              </div>
              {/* Mobile a1 — Figma node 1-1804 (375×854): bg(top) + photo(bottom) + HTML text */}
              <div className="a1-m mobile-only">
                <div className="a1-m-bg" aria-hidden="true">
                  <Image src="/images/about/a1-m-bg.jpg" alt="" fill sizes="(max-width: 768px) and (orientation: portrait) 100vw, 1px" priority />
                </div>
                <div className="a1-m-photo" aria-hidden="true">
                  <Image src="/images/about/a1-m-photo.png" alt={tr('a11y_anna_alt')} fill sizes="(max-width: 768px) and (orientation: portrait) 100vw, 1px" priority />
                </div>
                <div className="a1-m-text">
                  <h2 className="a1-title">
                    <span className="a1-title__name">{tr('about_a1_title_name')}</span>
                    <br />
                    <span className="a1-title__rest">{tr('about_a1_title_rest')}</span>
                  </h2>
                  <div className="a1-body">
                    <p>{tr('about_a1_body_1')}</p>
                    <p>{tr('about_a1_body_2')}</p>
                  </div>
                </div>
              </div>
            </>
          ) : i === 1 ? (
            <>
              {/* ── Desktop a2 "Путь" — Figma 1:2022 (1440×807) ── */}
              <div className="a2-d desktop-only">
                <div className="a2-d-bg" aria-hidden="true">
                  <Image src="/images/about/a2-d-bg.jpg" alt="" fill sizes="100vw" quality={75} />
                </div>
                <div className="a2-d-photo" aria-hidden="true">
                  {/* 10.10.2026, проход по скорости: было обычным <img> и
                      уезжало к пользователю исходником 2731×4096 / 690 КБ —
                      мимо оптимизатора, при том что показывается в 440 CSS-px.
                      Кадрирование задаёт .a2-d-photo__img (top/height из
                      Figma), поэтому `fill` не подходит: он ставит inset: 0. */}
                  <Image
                    src="/images/about/a2-d-photo.jpg"
                    alt={tr('a11y_anna_alt')}
                    className="a2-d-photo__img"
                    width={880}
                    height={1320}
                    sizes="31vw"
                    quality={85}
                  />
                </div>
                <h2 className="a2-d-title">{tr('about_a2_title')}</h2>
                <div className="a2-d-cards">
                  {/* Card 1: "9 лет практики" — Figma 1:2026, text group left=20 top=32 w=153 h=34 */}
                  <div className="a2-d-card">
                    <div className="a2-d-card__bg" />
                    <div className="a2-dc1-tg">
                      <span className="a2-dc1-num">{tr('about_a2_s1_num')}</span>
                      <span className="a2-dc1-sub">{tr('about_a2_s1_sub')}</span>
                    </div>
                  </div>
                  {/* Card 2: "7 лет личной терапии" — Figma 1:2031, text group left=20 top=25 w=306 flex-col */}
                  <div className="a2-d-card">
                    <div className="a2-d-card__bg" />
                    <div className="a2-dc2-tg">
                      <div className="a2-dc2-row">
                        <span className="a2-dc2-num">{tr('about_a2_s2_num')}</span>
                        <span className="a2-dc2-sub">{tr('about_a2_s2_sub')}</span>
                      </div>
                      <span className="a2-dc2-note">{tr('about_a2_s2_note')}</span>
                    </div>
                  </div>
                  {/* Card 3: "более / $100 тыс / вложено в обучение" — Figma 1:2038, text group left=20 top=20 h=58 w=301 */}
                  <div className="a2-d-card">
                    <div className="a2-d-card__bg" />
                    <div className="a2-dc3-tg">
                      <span className="a2-dc3-pre">{tr('about_a2_s3_pre')}</span>
                      <span className="a2-dc3-num">{tr('about_a2_s3_num')}</span>
                      <span className="a2-dc3-sub">{tr('about_a2_s3_sub')}</span>
                    </div>
                  </div>
                </div>
                {/* Right text: 4 группы с разделителем между ними, как в Figma */}
                <div className="a2-d-text">
                  <p>{tr('about_a2_r1')}</p>
                  <p className="a2-d-text__sep" aria-hidden="true" />
                  <p>{tr('about_a2_r2')}</p>
                  <p className="a2-d-text__sep" aria-hidden="true" />
                  <p>{tr('about_a2_r3')}</p>
                  <p className="a2-d-text__sep" aria-hidden="true" />
                  <p>{tr('about_a2_r4')}</p>
                </div>
              </div>

              {/* ── Mobile a2 "Путь" — Figma 1:1813 (375×1460) ── */}
              <div className="a2-m mobile-only">
                <div className="a2-m-bg" aria-hidden="true">
                  <Image src="/images/about/a2-m-bg.jpg" alt="" fill sizes="100vw" quality={75} />
                </div>
                <h2 className="a2-m-title">
                  {/* 2 строки: «Мой путь» / «в тотальную честность» */}
                  {tr('about_a2_title').split(' ').slice(0, 2).join(' ')}
                  <br aria-hidden="true" />
                  {tr('about_a2_title').split(' ').slice(2).join(' ')}
                </h2>
                <div className="a2-m-cards">
                  <div className="a2-m-card a2-m-card--1">
                    <span className="a2-m-card__num">{tr('about_a2_s1_num')}</span>
                    <span className="a2-m-card__sub">{tr('about_a2_s1_sub')}</span>
                  </div>
                  <div className="a2-m-card a2-m-card--2">
                    <span className="a2-m-card__num">{tr('about_a2_s2_num')}</span>
                    <span className="a2-m-card__sub">{tr('about_a2_s2_sub')}</span>
                    <span className="a2-m-card__note">{tr('about_a2_s2_note')}</span>
                  </div>
                  <div className="a2-m-card a2-m-card--3">
                    <span className="a2-m-card__pre">{tr('about_a2_s3_pre')}</span>
                    <span className="a2-m-card__num">{tr('about_a2_s3_num')}</span>
                    <span className="a2-m-card__sub">{tr('about_a2_s3_sub')}</span>
                  </div>
                </div>
                <div className="a2-m-photo" aria-hidden="true">
                  <Image src="/images/about/a2-m-photo.jpg" alt={tr('a11y_anna_alt')} fill sizes="100vw" quality={90}
                    style={{ objectFit: 'cover', objectPosition: 'center bottom' }} />
                </div>
                <div className="a2-m-text">
                  <p>{tr('about_a2_r1')}</p>
                  <p className="a2-m-text__sep" aria-hidden="true" />
                  <p>{tr('about_a2_r2')}</p>
                  <p className="a2-m-text__sep" aria-hidden="true" />
                  <p>{tr('about_a2_r3')}</p>
                  <p className="a2-m-text__sep" aria-hidden="true" />
                  <p>{tr('about_a2_r4')}</p>
                </div>
              </div>
            </>
          ) : i === 2 ? (
            <>
              {/* ── Desktop a3 «Роль: Мастер состояния» — Figma 1:2045 (1440×700) ── */}
              <div className="a3-d desktop-only">
                <div className="a3-d-bg" aria-hidden="true">
                  <Image src="/images/about/a3-d-bg.jpg" alt="" fill sizes="100vw" quality={75} />
                </div>
                <h2 className="a3-d-title">{tr('about_a3_title')}</h2>
                <div className="a3-d-text">
                  <p>{tr('about_a3_p1')}</p>
                  <p className="a3-d-text__sep" aria-hidden="true" />
                  <p>{tr('about_a3_p2')}</p>
                  <p className="a3-d-text__sep" aria-hidden="true" />
                  <p>{tr('about_a3_p3')}</p>
                </div>
              </div>
              {/* Mobile a3 — Figma 1:2289 (RU/UA) / 1:2399 (EN), 375×732 */}
              <div className="a3-m mobile-only">
                <div className="a3-m-bg" aria-hidden="true">
                  <Image src="/images/about/a3-m-bg.jpg" alt="" fill sizes="100vw" quality={75} />
                </div>
                <h2 className="a3-m-title">
                  <span>{tr('about_a3_title').split(/:\s+/)[0]}:</span>
                  <br aria-hidden="true" />
                  <span>{tr('about_a3_title').split(/:\s+/)[1]}</span>
                </h2>
                <div className="a3-m-text">
                  <p>{tr('about_a3_p1')}</p>
                  <p className="a3-m-text__sep" aria-hidden="true" />
                  <p>{tr('about_a3_p2')}</p>
                  <p className="a3-m-text__sep" aria-hidden="true" />
                  <p>{tr('about_a3_p3')}</p>
                </div>
              </div>
            </>
          ) : i === 3 ? (
            <>
              {/* ── Desktop a4 «RI / Reality Intelligence» — Figma 1:2049 (1440×700) ── */}
              <div className="a4-d desktop-only">
                <div className="a4-d-bg" aria-hidden="true">
                  <Image src="/images/about/a4-d-bg.jpg" alt="" fill sizes="100vw" quality={75} />
                </div>
                <h2 className="a4-d-h1">{tr('about_a4_h1')}</h2>
                <p className="a4-d-subtitle">{tr('about_a4_subtitle')}</p>
                <p className="a4-d-p a4-d-p--1">{tr('about_a4_p1')}</p>
                <p className="a4-d-p a4-d-p--2">{tr('about_a4_p2')}</p>
              </div>
              {/* Mobile a4 «RI» — Figma 1:2403, 375×818 (bg 732 at top + video 234) */}
              <div className="a4-m mobile-only">
                <div className="a4-m-bg" aria-hidden="true">
                  <Image src="/images/about/a4-m-bg.jpg" alt="" fill sizes="100vw" quality={75} />
                </div>
                <h2 className="a4-m-h1">{tr('about_a4_h1')}</h2>
                <p className="a4-m-subtitle">{tr('about_a4_subtitle')}</p>
                <p className="a4-m-p a4-m-p--1">{tr('about_a4_p1')}</p>
                <p className="a4-m-p a4-m-p--2">{tr('about_a4_p2')}</p>
              </div>
            </>
          ) : i === 4 ? (
            <>
              {/* ── Desktop a5 «Метод: ДНК Реальности» — Figma 1:2056 (1440×700) ── */}
              <div className="a5-d desktop-only">
                <div className="a5-d-bg" aria-hidden="true">
                  <Image src="/images/about/a5-d-bg.jpg" alt="" fill sizes="100vw" quality={75} />
                </div>
                <h2 className="a5-d-title">{tr('about_a5_title')}</h2>
                <div className="a5-d-intro">
                  <p>{tr('about_a5_intro')}</p>
                  <p>{tr('about_a5_intro2')}</p>
                </div>
                <h3 className="a5-d-list-title">{tr('about_a5_list_title')}</h3>
                <ul className="a5-d-list">
                  <li>{tr('about_a5_li1')}</li>
                  <li>{tr('about_a5_li2')}</li>
                  <li>{tr('about_a5_li3')}</li>
                  <li>{tr('about_a5_li4')}</li>
                </ul>
                <div className="a5-d-body">
                  <p>{tr('about_a5_body')}</p>
                  <p>{tr('about_a5_body2')}</p>
                </div>
              </div>
              {/* ── Mobile a5 «Метод: ДНК Реальности» — Figma 1:1846 (375×766) ── */}
              <div className="a5-m mobile-only">
                <div className="a5-m-bg" aria-hidden="true">
                  <Image src="/images/about/a5-m-bg.jpg" alt="" fill sizes="100vw" quality={75} />
                </div>
                <h2 className="a5-m-title">{tr('about_a5_title')}</h2>
                <div className="a5-m-intro">
                  <p>{tr('about_a5_intro')}</p>
                  <p>{tr('about_a5_intro2')}</p>
                </div>
                <h3 className="a5-m-list-title">{tr('about_a5_list_title')}</h3>
                <ul className="a5-m-list">
                  <li>{tr('about_a5_li1')}</li>
                  <li>{tr('about_a5_li2')}</li>
                  <li>{tr('about_a5_li3')}</li>
                  <li>{tr('about_a5_li4')}</li>
                </ul>
                <div className="a5-m-body">
                  <p>{tr('about_a5_body')}</p>
                  <p>{tr('about_a5_body2')}</p>
                </div>
              </div>
            </>
          ) : i === 9 ? (
            <>
              {/* ── Desktop a10 «Примеры работы» — Figma 1:2117 (1440×700) ── */}
              <div className="a10-d desktop-only">
                <div className="a10-d-bg" aria-hidden="true">
                  <Image src="/images/about/a10-d-bg.jpg" alt="" fill sizes="100vw" quality={75} />
                </div>
                <h2 className="a10-d-title">{tr('about_a10_title')}</h2>
                <div className="a10-d-text">
                  <p>{tr('about_a10_p1')}</p>
                  <p className="a10-d-text__sep" aria-hidden="true" />
                  <p>{tr('about_a10_p2')}</p>
                </div>
                <div className="a10-d-how">
                  <p className="a10-d-how__title">{tr('about_a10_how_title')}</p>
                  <p className="a10-d-how__body">{tr('about_a10_how_body')}</p>
                </div>
              </div>
              {/* Mobile a10 «Примеры работы» — Figma 1:2473, 375×696 */}
              <div className="a10-m mobile-only">
                <div className="a10-m-bg" aria-hidden="true">
                  <Image src="/images/about/a10-m-bg.jpg" alt="" fill sizes="100vw" quality={75} />
                </div>
                <h2 className="a10-m-title">{tr('about_a10_title')}</h2>
                <div className="a10-m-text">
                  <p>{tr('about_a10_p1')}</p>
                  <p className="a10-m-text__sep" aria-hidden="true" />
                  <p>{tr('about_a10_p2')}</p>
                </div>
                <div className="a10-m-how">
                  <p className="a10-m-how__title">{tr('about_a10_how_title')}</p>
                  <p className="a10-m-how__body">{tr('about_a10_how_body')}</p>
                </div>
              </div>
            </>
          ) : i === 8 ? (
            <>
              {/* ── Desktop a9 «Почему именно я» — Figma 1:2091 (1440×700) ── */}
              <div className="a9-d desktop-only">
                <div className="a9-d-bg" aria-hidden="true">
                  <Image src="/images/about/a9-d-bg.jpg" alt="" fill sizes="67vw" quality={75} />
                </div>
                <div className="a9-d-photo" aria-hidden="true">
                  <Image src="/images/about/a9-d-photo.jpg" alt={tr('a11y_anna_alt')} fill sizes="34vw" quality={90} />
                </div>
                <h2 className="a9-d-title">{tr('about_a9_title')}</h2>
                <div className="a9-d-stats">
                  <h3 className="a9-d-stats__heading">{tr('about_a9_exp')}</h3>
                  <div className="a9-d-stats__list">
                    <div className="a9-d-stat a9-d-stat--1">
                      <span className="a9-d-stat__num">{tr('about_a9_s1_num')}</span>
                      <span className="a9-d-stat__sub">{tr('about_a9_s1_sub')}</span>
                    </div>
                    <div className="a9-d-stat a9-d-stat--2">
                      <span className="a9-d-stat__num">{tr('about_a9_s2_num')}</span>
                      <span className="a9-d-stat__sub">{tr('about_a9_s2_sub')}</span>
                    </div>
                    <div className="a9-d-stat a9-d-stat--3">
                      <span className="a9-d-stat__num">{tr('about_a9_s3_num')}</span>
                      <span className="a9-d-stat__sub">{tr('about_a9_s3_sub')}</span>
                    </div>
                  </div>
                </div>
                <div className="a9-d-right">
                  <p>{tr('about_a9_r1')}</p>
                  <p>{tr('about_a9_r2')}</p>
                  <p>{tr('about_a9_r3')}</p>
                  <div className="a9-d-right__statement">
                    <p className="a9-d-right__r4">{tr('about_a9_r4')}</p>
                    <p>{tr('about_a9_r5')}</p>
                  </div>
                </div>
                <h2 className="a9-d-cta-title">{tr('about_a9_cta_title')}</h2>
                <p className="a9-d-cta-sub">
                  <span>{tr('about_a9_cta_sub_pre')}</span>
                  <span className="a9-d-cta-sub__em">{tr('about_a9_cta_sub_em')}</span>
                </p>
              </div>
              {/* Mobile a9 «Почему я» — Figma 1:2447, 375×1430 */}
              <div className="a9-m mobile-only">
                <div className="a9-m-bg" aria-hidden="true">
                  <Image src="/images/about/a9-m-bg.jpg" alt="" fill sizes="100vw" quality={75} />
                </div>
                <h2 className="a9-m-title">{tr('about_a9_title')}</h2>
                <div className="a9-m-statements">
                  <p>{tr('about_a9_r1')}</p>
                  <p>{tr('about_a9_r2')}</p>
                  <p>{tr('about_a9_r3')}</p>
                  <div className="a9-m-statement-block">
                    <p className="a9-m-r4">{tr('about_a9_r4')}</p>
                    <p>{tr('about_a9_r5')}</p>
                  </div>
                </div>
                <div className="a9-m-stats">
                  <h3 className="a9-m-stats__heading">{tr('about_a9_exp')}</h3>
                  <div className="a9-m-stat">
                    <span className="a9-m-stat__num">{tr('about_a9_s1_num')}</span>
                    <span className="a9-m-stat__sub">{tr('about_a9_s1_sub')}</span>
                  </div>
                  <div className="a9-m-stat">
                    <span className="a9-m-stat__num">{tr('about_a9_s2_num')}</span>
                    <span className="a9-m-stat__sub">{tr('about_a9_s2_sub')}</span>
                  </div>
                  <div className="a9-m-stat">
                    <span className="a9-m-stat__num">{tr('about_a9_s3_num')}</span>
                    <span className="a9-m-stat__sub">{tr('about_a9_s3_sub')}</span>
                  </div>
                </div>
                <div className="a9-m-photo" aria-hidden="true">
                  <Image src="/images/about/a9-m-photo.jpg" alt={tr('a11y_anna_alt')} fill sizes="100vw" quality={90} />
                </div>
                <h2 className="a9-m-cta-title">{tr('about_a9_cta_title')}</h2>
                <p className="a9-m-cta-sub">
                  <span>{tr('about_a9_cta_sub_pre')}</span>
                  <span className="a9-m-cta-sub__em">{tr('about_a9_cta_sub_em')}</span>
                </p>
              </div>
            </>
          ) : i === 7 ? (
            <>
              {/* ── Desktop a8 «Как проходит работа» — Figma 1:2081 (1440×700) ── */}
              <div className="a8-d desktop-only">
                <div className="a8-d-bg" aria-hidden="true">
                  <Image src="/images/about/a8-d-bg.jpg" alt="" fill sizes="100vw" quality={75} />
                </div>
                <h2 className="a8-d-title">{tr('about_a8_title')}</h2>
                <div className="a8-d-text a8-d-text--1">
                  <p>{tr('about_a8_p1')}</p>
                  <p className="a8-d-text__sep" aria-hidden="true" />
                  <p>{tr('about_a8_p2')}</p>
                  <p className="a8-d-text__sep" aria-hidden="true" />
                  <p>{tr('about_a8_p3')}</p>
                </div>
                <span className="a8-d-d a8-d-d--ekol">{tr('about_a8_d1')}</span>
                <span className="a8-d-d a8-d-d--bere">{tr('about_a8_d4')}</span>
                <span className="a8-d-d a8-d-d--bezd">{tr('about_a8_d5')}</span>
                <span className="a8-d-d a8-d-d--glub">{tr('about_a8_d2')}</span>
                <span className="a8-d-result">
                  <span>{tr('about_a8_d3').split(' ')[0]}</span>
                  <span>{tr('about_a8_d3').split(' ').slice(1).join(' ')}</span>
                </span>
              </div>
              {/* Mobile a8 «Как проходит работа» — Figma 1:2437, 375×903 */}
              <div className="a8-m mobile-only">
                <div className="a8-m-bg" aria-hidden="true">
                  <Image src="/images/about/a8-m-bg.jpg" alt="" fill sizes="100vw" quality={75} />
                </div>
                <h2 className="a8-m-title">{tr('about_a8_title')}</h2>
                <div className="a8-m-text a8-m-text--1">
                  <p>{tr('about_a8_p1')}</p>
                  <p className="a8-m-text__sep" aria-hidden="true" />
                  <p>{tr('about_a8_p2')}</p>
                  <p className="a8-m-text__sep" aria-hidden="true" />
                  <p>{tr('about_a8_p3')}</p>
                </div>
                <span className="a8-m-d a8-m-d--ekol">{tr('about_a8_d1')}</span>
                <span className="a8-m-d a8-m-d--bere">{tr('about_a8_d4')}</span>
                <span className="a8-m-d a8-m-d--bezd">{tr('about_a8_d5')}</span>
                <span className="a8-m-d a8-m-d--glub">{tr('about_a8_d2')}</span>
                <span className="a8-m-result">
                  <span>{tr('about_a8_d3').split(' ')[0]}</span>
                  <span>{tr('about_a8_d3').split(' ').slice(1).join(' ')}</span>
                </span>
              </div>
            </>
          ) : i === 6 ? (
            <>
              {/* ── Desktop a7 «С какими запросами приходят» — Figma 1:2071 (1440×700) ── */}
              <div className="a7-d desktop-only">
                <div className="a7-d-bg" aria-hidden="true">
                  <Image src="/images/about/a7-d-bg.jpg" alt="" fill sizes="100vw" quality={75} />
                </div>
                <h2 className="a7-d-title">{tr('about_a7_title')}</h2>
                <ul className="a7-d-list">
                  <li>{tr('about_a7_li1')}</li>
                  <li>{tr('about_a7_li2')}</li>
                  <li>{tr('about_a7_li3')}</li>
                  <li>{tr('about_a7_li4')}</li>
                  <li>{tr('about_a7_li5')}</li>
                </ul>
                <p className="a7-d-quote">{tr('about_a7_li6')}</p>
              </div>
              {/* Mobile a7 «С какими запросами» — Figma 1:2427, 375×903 */}
              <div className="a7-m mobile-only">
                <div className="a7-m-bg" aria-hidden="true">
                  <Image src="/images/about/a7-m-bg.jpg" alt="" fill sizes="100vw" quality={75} />
                </div>
                <h2 className="a7-m-title">{tr('about_a7_title')}</h2>
                <ul className="a7-m-list">
                  <li>{tr('about_a7_li1')}</li>
                  <li>{tr('about_a7_li2')}</li>
                  <li>{tr('about_a7_li3')}</li>
                  <li>{tr('about_a7_li4')}</li>
                  <li>{tr('about_a7_li5')}</li>
                </ul>
                <p className="a7-m-quote">{tr('about_a7_li6')}</p>
              </div>
            </>
          ) : i === 5 ? (
            <>
              {/* ── Desktop a6 «Книга: ДНК Реальности» — Figma 1:2064 (1440×685) ── */}
              <div className="a6-d desktop-only">
                <div className="a6-d-bg" aria-hidden="true">
                  <Image src="/images/about/a6-d-bg.jpg" alt="" fill sizes="100vw" quality={75} />
                </div>
                <h2 className="a6-d-title">{tr('about_a6_title')}</h2>
                <div className="a6-d-text">
                  <p>{tr('about_a6_p1')}</p>
                  <p className="a6-d-text__sep" aria-hidden="true" />
                  <p>{tr('about_a6_p2')}</p>
                </div>
              </div>
              {/* Mobile a6 «Книга» — Figma 1:2420, 375×1560 */}
              <div className="a6-m mobile-only">
                <div className="a6-m-bg" aria-hidden="true">
                  <Image src="/images/about/a6-m-bg.jpg" alt="" fill sizes="100vw" quality={75} />
                </div>
                <h2 className="a6-m-title">{tr('about_a6_title')}</h2>
                <div className="a6-m-text">
                  <p>{tr('about_a6_p1')}</p>
                  <p className="a6-m-text__sep" aria-hidden="true" />
                  <p>{tr('about_a6_p2')}</p>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="s10-bg desktop-only">
                <Image
                  src={aboutPath('desk', n, lang)}
                  alt=""
                  fill
                  sizes="100vw"
                  style={{ objectFit: 'cover', objectPosition: 'center center' }}
                  quality={90}
                />
              </div>
              <div className="s10-bg mobile-only">
                <Image
                  src={aboutPath('mob', n, lang)}
                  alt=""
                  fill
                  sizes="100vw"
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                  quality={90}
                />
              </div>
            </>
          )}

          {/* a4 — YouTube video embed */}
          {i === 3 && (
            <>
              <div className="about-video about-video--a4 desktop-only">
                <LiteYouTube id="i6vCzyWnE-o" title="Reality Intelligence" />
              </div>
              <div className="about-video about-video--a4-m mobile-only">
                <LiteYouTube id="i6vCzyWnE-o" title="Reality Intelligence" />
              </div>
            </>
          )}

          {/* a5 — "Подробнее о методе" button */}
          {i === 4 && (
            <a href={localizePath('/reality-dna-method', lang)} className="about-btn-method">
              <span>{tr('about_btn_method')}</span>
            </a>
          )}

          {/* a6 — book buttons */}
          {i === 5 && (
            <div className="about-btn-book-group">
              <a href="https://drive.google.com/drive/folders/1V5KF6JG-TGjbRFOk_Y0n7wxdmd0SG49V" target="_blank" rel="noopener noreferrer" className="about-btn-book"><span>{tr('about_btn_book_read')}</span></a>
              <a href="https://t.me/+VvkBk9x7J6cxNWQ6" target="_blank" rel="noopener noreferrer" className="about-btn-book"><span>{tr('about_btn_book_listen')}</span></a>
            </div>
          )}

          {/* a9 — consultation button */}
          {i === 8 && (
            <a href={localizePath('/consultation', lang)} className="about-btn-consult">
              <span>{tr('about_btn_consult')}</span>
            </a>
          )}

          {/* a10 — YouTube video embed */}
          {i === 9 && (
            <div className="about-video about-video--a10">
              <LiteYouTube id="pWpNN4YhNsc" title="Reality Intelligence — Examples" />
            </div>
          )}
        </section>
      ))}
      <Footer />
    </main>
  );
}
