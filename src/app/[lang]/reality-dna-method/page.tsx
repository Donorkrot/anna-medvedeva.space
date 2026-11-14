'use client';
import { useState } from 'react';
import Image from 'next/image';
import { useTranslation } from '@/components/LanguageProvider';
import { localizePath } from '@/lib/i18n';
import LeadFormModal from '@/components/LeadFormModal';
import LiteYouTube from '@/components/LiteYouTube';
import Footer from '@/components/Footer';
import FAQSection from '@/components/FAQSection';
import HomeReviewsSection from '@/components/HomeReviewsSection';
import type { TranslationKey } from '@/lib/translations';

/** Цепочка «Мысли → Чувства → Решения → Реальность». Иконки — inline SVG. */
type StepIcon = 'thoughts' | 'feelings' | 'decisions' | 'reality';
const STEPS: { key: TranslationKey; icon: StepIcon }[] = [
  { key: 'method_step_1', icon: 'thoughts' },
  { key: 'method_step_2', icon: 'feelings' },
  { key: 'method_step_3', icon: 'decisions' },
  { key: 'method_step_4', icon: 'reality' },
];

/** Блок 3 — 7 принципов (карточки и иконки — живые элементы, макет 201:1955). */
const PRINCIPLES: TranslationKey[] = [
  'method_b3_p1',
  'method_b3_p2',
  'method_b3_p3',
  'method_b3_p4',
  'method_b3_p5',
  'method_b3_p6',
  'method_b3_p7',
];

/** Блок 4 — правые «пилюли». Вертикальные центры (% высоты секции), замер по
 *  фону method-block4.png 1440×900. */
const B4_LABELS: TranslationKey[] = [
  'method_b4_l1',
  'method_b4_l2',
  'method_b4_l3',
  'method_b4_l4',
  'method_b4_l5',
  'method_b4_l6',
  'method_b4_l7',
];
/** Центры подписей плит (% от 900) — макет 201:2041…2100: top плиты + 25 */
const B4_PILL_TOPS = [5.78, 13.33, 20.78, 28.33, 35.89, 43.44, 51];
/** Мобильная версия v2 (375×1201) — 6 пилюль (без «архетипов»): l1,l2,l3,l4,l5,l7.
 *  Вертикальные центры (% высоты) запечённых пилюль (замер method-block4-mobile.webp). */
const B4_LABELS_M6: TranslationKey[] = [
  'method_b4_l1',
  'method_b4_l2',
  'method_b4_l3',
  'method_b4_l4',
  'method_b4_l5',
  'method_b4_l7',
];
const B4_PILL_TOPS_M6 = [55.9, 60.3, 64.7, 69.2, 73.7, 78.1];
/** Иконки 6 пилюль (public/images/icons/b4/iN.png): человек, лампочка, мозг,
 *  сердце, ромб, розетка — под l1,l2,l3,l4,l5,l7. */
const B4_ICONS_M6 = [1, 2, 3, 4, 5, 6];
/** Мобильные центры пилюль (% высоты СЦЕНЫ 375×518 — обрезанной части
 *  method-block4-scene-mobile.png). */
const B4_PILL_TOPS_M = [17.8, 26.1, 34.2, 42.3, 50.2, 58.5, 66.6];

/** Блок 5 — список «из которого рождаются». Вертикальные центры буллетов
 *  (% высоты секции), замер по фону method-block5.png 1672×941. */
const B5_LIST: TranslationKey[] = [
  'method_b5_l1',
  'method_b5_l2',
  'method_b5_l3',
  'method_b5_l4',
  'method_b5_l5',
  'method_b5_l6',
];
/** Центры строк списка гипотезы (% от 800) — макет 201:3075…3090 */
const B5_LIST_TOPS = [54.19, 58.75, 63.63, 68.13, 72.5, 77.06];
// Мобильные % — центры 6 запечённых буллетов в фоне (method-block5-cream-mobile, 375×801).
const B5_LIST_TOPS_M = [76.4, 79.8, 83.0, 86.3, 89.5, 92.8];

/** Блок 6 — цепочка из 7 плашек справа. Вертикальные центры (% высоты),
 *  замер по фону method-block6.png 1440×800. */
const B6_BARS: TranslationKey[] = [
  'method_b6_b1',
  'method_b6_b2',
  'method_b6_b3',
  'method_b6_b4',
  'method_b6_b5',
  'method_b6_b6',
  'method_b6_b7',
];
/** Центры 7 плит «Следствия» (% от 900) — макет 201:2296…2314 */
const B6_BAR_TOPS = [14, 24.22, 34.44, 44.78, 55, 65.22, 75.44];
// Мобильные % — центры 7 запечённых плашек в фоне (method-block6-mobile, 375×899).
const B6_BAR_TOPS_M = [50.6, 57.6, 64.7, 71.9, 79.0, 86.1, 93.3];

/** Блок 7 — 7 плашек «что меняется» (01–07). Вертикальные центры (% высоты),
 *  замер по фону method-block7.png 1672×941. */
const B7_BARS: TranslationKey[] = [
  'method_b7_b1',
  'method_b7_b2',
  'method_b7_b3',
  'method_b7_b4',
  'method_b7_b5',
  'method_b7_b6',
  'method_b7_b7',
];
/** Вертикальные центры 7 плашек в фоне method-block7-v2 (1440×810), % высоты. */
/** Мобильные центры плашек (% высоты, замер по method-block7-mobile.png 375×666). */
// Центры 7 запечённых плашек во второй части m7 (method-block7b-mobile-v2, 375×618).
const B7_BAR_TOPS_M = [12.9, 25.4, 37.5, 49.5, 61.5, 73.5, 85.6];

/** Блок «Где применяется метод» — карточки-ссылки (макет 201:2158…2185) */
/* href: null — карточка неактивна (без ссылки и ховера): «Супервизии», 10.11.2026 */
const B10_CARDS: { key: TranslationKey; cls: string; icon: string; href: string | null }[] = [
  { key: 'method_b10_c1', cls: 'c1', icon: 'person', href: '/consultation' },
  { key: 'method_b10_c2', cls: 'c2', icon: 'quantum', href: '/shop' },
  { key: 'method_b10_c3', cls: 'c3', icon: 'eye', href: null },
  { key: 'method_b10_c4', cls: 'c4', icon: 'mountain', href: '/mentorship#retreat' },
  { key: 'method_b10_c5', cls: 'c5', icon: 'academy', href: '/academy' },
];

/** Блок 8 — сравнение (две колонки по 4 строки 01–04). Вертикальные центры
 *  строк (% высоты), замер по фону method-block8.png 1440×800. */
const B8_LEFT: TranslationKey[] = ['method_b8_l1', 'method_b8_l2', 'method_b8_l3', 'method_b8_l4'];
const B8_RIGHT: TranslationKey[] = ['method_b8_r1', 'method_b8_r2', 'method_b8_r3', 'method_b8_r4'];
// Мобильная версия v5 — две панели 375×700 с запечёнными плашками.
// Панель A (method-block8-mobile-a-v6): космос + дерево, плашки с белыми 01–04.
// Панель B (method-block8-mobile-b-v10): цифры перекрашены в тёплый оранжевый
// из блока 7 (≈224,130,48); спираль ДНК, плашки с оранжевыми 01–04.
// Стык с блоком 9 держится на самих картинках: у панели B внизу запечён
// песочный пол, у блока 9 сверху — мрамор. object-fit обязательно fill: при
// cover округление высоты контейнера срезало крайние строки, песочный пол
// пропадал и на стыке вылезала тёмная полоса.
// Значения — вертикальные центры плашек в % высоты своей панели.
const B8_ROW_TOPS_MA = [51.29, 65.36, 79.36, 93.57];
const B8_ROW_TOPS_MB = [38.5, 54.29, 70.29, 85.93];

/** Рендерит текст с переносами (\n → <br/>) и бронзовыми акцентами ([[…]]). */
function renderRich(text: string) {
  return text.split('\n').map((line, li, lines) => (
    <span key={li}>
      {line.split(/(\[\[.*?\]\]|\{\{.*?\}\})/g).map((part, pi) =>
        part.startsWith('[[') && part.endsWith(']]') ? (
          <span key={pi} className="m4-hl">{part.slice(2, -2)}</span>
        ) : part.startsWith('{{') && part.endsWith('}}') ? (
          <span key={pi} className="rich-lg">{part.slice(2, -2)}</span>
        ) : (
          <span key={pi}>{part}</span>
        ),
      )}
      {li < lines.length - 1 && <br />}
    </span>
  ));
}

function MethodIcon({ name }: { name: StepIcon }) {
  const common = {
    className: 'method-step-ic',
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: 'currentColor',
    'aria-hidden': true,
  } as const;
  switch (name) {
    case 'thoughts': // гексаграмма (две треугольные звезды) + центр
      return (
        <svg {...common}>
          <path d="M16 4 26 22 6 22Z" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M16 28 6 10 26 10Z" strokeWidth="1.3" strokeLinejoin="round" />
          <circle cx="16" cy="16" r="1.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'feelings': // сердце
      return (
        <svg {...common}>
          <path
            d="M16 27S5 20 5 12.5A5.5 5.5 0 0 1 16 10a5.5 5.5 0 0 1 11 2.5C27 20 16 27 16 27Z"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'decisions': // концентрический круг
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="10" strokeWidth="1.3" />
          <circle cx="16" cy="16" r="4.4" strokeWidth="1.3" />
        </svg>
      );
    case 'reality': // 8-лучевая вспышка
      return (
        <svg {...common} strokeWidth="1.3" strokeLinecap="round">
          <path d="M16 4v9M16 19v9M4 16h9M19 16h9" />
          <path d="M8.2 8.2l5 5M18.8 18.8l5 5M23.8 8.2l-5 5M13.2 18.8l-5 5" opacity="0.6" />
        </svg>
      );
  }
}

/**
 * /reality-dna-method — «Метод ДНК Реальности».
 * Собирается по блокам. Пока реализован блок 1 (hero, десктоп).
 * Фон без текста — /images/backgrounds/method-hero.jpg (1440×800, DNA-спираль
 * на закате). Весь текст — HTML поверх картинки (копируемый, индексируемый).
 */
export default function MethodPage() {
  const { tr, lang } = useTranslation();
  const [leadOpen, setLeadOpen] = useState(false);

  return (
    <main className="method">
      {/* ── Блок 1 — Hero ── */}
      <section className="method-hero">
        <div className="method-hero-bg" aria-hidden="true">
          <Image
            src="/images/backgrounds/method-hero-v3.jpg"
            alt=""
            fill
            sizes="100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
        </div>
        <div className="method-hero-scrim" aria-hidden="true" />

        <div className="method-hero-inner">
          <div className="method-hero-col">
            <p className="method-hero-overline">{tr('method_overline')}</p>

            <h1 className="method-hero-title">
              <span>{tr('method_title_2')}</span>
            </h1>

            <p className="method-hero-subtitle">{tr('method_subtitle')}</p>

            <p className="method-hero-body">
              {tr('method_body_1')}
              {tr('method_body_2') && <><br />{tr('method_body_2')}</>}
              {tr('method_body_3') && <><br />{tr('method_body_3')}</>}
            </p>

            <div className="method-hero-steps" role="list">
              {STEPS.map((s, i) => (
                <div className="method-step-wrap" key={s.key}>
                  {i > 0 && (
                    <svg className="method-step-arrow" viewBox="0 0 40 16" aria-hidden="true">
                      <path
                        d="M2 8h32m-6-5 6 5-6 5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  <div className="method-step" role="listitem">
                    <MethodIcon name={s.icon} />
                    <span className="method-step-label">{tr(s.key)}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Две кнопки и подпись автора — макет 201:1852 (правка 03.11.2026) */}
            <div className="method-hero-actions">
              <a href={localizePath('/consultation', lang)} className="method-hero-btn">
                {tr('method_btn_try')}
              </a>
              <a href={`${localizePath('/shop', lang)}?price=free`} className="method-hero-btn method-hero-btn--ghost">
                {tr('method_btn_free')}
              </a>
            </div>
            <p className="method-hero-author">{tr('method_author_line')}</p>
          </div>
        </div>

        {/* ── Мобильный хиро (375×667) — отдельная сборка; десктоп скрыт на мобиле.
            Фон method-hero-mobile.png: спираль+закат, иконки-цепочка и кнопка
            запечены. HTML-оверлей: текст, подписи шагов и текст кнопки. ── */}
        <div className="method-hero-m">
          <div className="mh-bg" aria-hidden="true">
            <Image
              src="/images/backgrounds/method-hero-mobile-v3.jpg"
              alt=""
              fill
              sizes="100vw"
              quality={75}
              style={{ objectFit: 'cover' }}
            />
          </div>
          {/* Затемнения под текстом и под кнопками — слои 201:2421/2422 */}
          <span className="mh-shade" aria-hidden="true" />
          <p className="mh-overline">{tr('method_overline')}</p>
          {/* Каждое слово — своя строка («ДНК» / «Реальности») */}
          <h1 className="mh-title">
            {tr('method_title_dna').split(' ').map((w) => (
              <span key={w}>{w}</span>
            ))}
          </h1>
          <span className="mh-rule" aria-hidden="true" />
          <p className="mh-sub">{tr('method_subtitle')}</p>
          <p className="mh-body">
            {tr('method_body_1')}
            {tr('method_body_2') && <><br />{tr('method_body_2')}</>}
            {tr('method_body_3') && <><br />{tr('method_body_3')}</>}
          </p>
          {/* Шаги 2×2 — макет 201:2447 (правка 03.11.2026) */}
          <div className="mh-steps" role="list">
            {STEPS.map((st) => (
              <div className="mh-step" role="listitem" key={st.key}>
                <MethodIcon name={st.icon} />
                <span>{tr(st.key)}</span>
              </div>
            ))}
          </div>
          <a className="mh-btn" href={localizePath('/consultation', lang)}>{tr('method_btn_try')}</a>
          <a className="mh-btn mh-btn--ghost" href={`${localizePath('/shop', lang)}?price=free`}>{tr('method_btn_free')}</a>
          <p className="mh-author">{tr('method_author_line').replace(' · ', '\n')}</p>
        </div>
      </section>

      {/* ── Блок 2 — видео + текст ──
          Фон method-block2.jpg (рамка, гем-иконка, две иконки снизу и «плашка»
          плеера запечены). HTML даёт: верхний абзац, два нижних текста и
          реальный YouTube-плеер поверх запечённого места. */}
      <section className="method-m2" id="method-intro">
        <div className="method-m2-bg" aria-hidden="true">
          <Image
            src="/images/backgrounds/method-block2-sky-v1.jpg"
            alt=""
            fill
            sizes="100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
        </div>

        {/* Макет 201:1859 (правка 03.11.2026): кадр — небо «ночь → закат»,
            карточка-панель и иконки теперь живые элементы, а не часть кадра */}
        <div className="method-m2-panel" aria-hidden="true" />
        <img className="method-m2-ic method-m2-ic--crystal" src="/images/icons/method/crystal.svg" alt="" aria-hidden="true" />
        <img className="method-m2-ic method-m2-ic--rings" src="/images/icons/method/rings.svg" alt="" aria-hidden="true" />
        <img className="method-m2-ic method-m2-ic--spark" src="/images/icons/method/spark.svg" alt="" aria-hidden="true" />
        <span className="method-m2-divider" aria-hidden="true" />

        <div className="method-m2-inner">
          {/* Верхний абзац (справа от запечённого гем-значка) */}
          <p className="method-m2-lead">
            <b>{tr('method_b2_lead_hl')}</b>{tr('method_b2_lead')}
          </p>

          {/* Реальный плеер поверх запечённого места */}
          <div className="method-m2-player">
            <LiteYouTube id="t_i7bb-U6yg" title={tr('method_video_title')} poster="/images/content/method-video-poster-v2.webp" plainPlay />
          </div>

          {/* Нижние подписи (справа от запечённых иконок) */}
          <p className="method-m2-note method-m2-note--left">{tr('method_b2_note_left')}</p>
          <p className="method-m2-note method-m2-note--right">{tr('method_b2_note_right')}</p>
        </div>

        {/* ── Мобильная версия — макет 201:2464 (375×700, сверка 10.11.2026):
            фон неба (слой 201:2465) на всю секцию, поверх полупрозрачная
            карточка 337.5×623 (201:2467). Внутри поток: заголовок по центру,
            абзац и пункты выключены влево с поля 57, постер 250×141.
            Постер — кадр из ролика с ▶ без круга (решение заказчика). ── */}
        <div className="method-m2-m">
          <div className="m2m-bg" aria-hidden="true">
            <Image
              src="/images/backgrounds/method-m2-mobile-bg-v1.jpg"
              alt=""
              fill
              sizes="(max-width: 767px) 100vw, 1px"
              quality={75}
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className="m2m-card">
            <h2 className="m2m-title">{tr('method_b2_lead_hl')}</h2>
            <p className="m2m-lead">
              {tr('method_b2_lead')
                .replace(/^\s*[—–-]\s*/, '')
                .replace(/^./, (c) => c.toUpperCase())}
            </p>
            <div className="m2m-player">
              <LiteYouTube id="t_i7bb-U6yg" title={tr('method_video_title')} poster="/images/content/method-video-poster-v2.webp" plainPlay />
            </div>
            <p className="m2m-ntx m2m-ntx--1">{tr('method_b2_note_left')}</p>
            <span className="m2m-div" aria-hidden="true" />
            <p className="m2m-ntx">{tr('method_b2_note_right')}</p>
            <span className="m2m-div" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* ── Блок 7 — что меняется ──
          Фон method-block7-v2 (1440×810): бумажная карточка + 7 ПУСТЫХ тёмных
          плашек (номера больше не запечены). HTML: слева заголовок, абзац,
          делитель и нижний абзац; справа — 7 строк «номер | подпись». */}
      <section className="method-m7">
        <div className="method-m7-bg" aria-hidden="true">
          <Image
            src="/images/backgrounds/method-ruins-v1.jpg"
            alt=""
            fill
            sizes="(max-width: 767px) 1px, 100vw"
            quality={75}
            className="method-m7-bg-top"
            style={{ objectFit: 'cover' }}
          />
          {/* Планшет 768–1279: секция выше кадра (растёт по карточке). Верхняя
              копия прижата к верху — стык с блоком 2, нижняя к низу — стык с
              «Чем отличается»; между ними верхняя гаснет маской. */}
          <Image
            src="/images/backgrounds/method-ruins-v1.jpg"
            alt=""
            fill
            sizes="(min-width: 768px) and (max-width: 1279px) 100vw, 1px"
            quality={75}
            className="method-m7-bg-low"
            style={{ objectFit: 'cover' }}
          />
        </div>
        {/* Мобильный кадр — закат над руинами (макет 201:2503 + стык 201:2504) */}
        <div className="method-mbg" aria-hidden="true">
          <Image src="/images/backgrounds/method-izm-mobile-v1.jpg" alt="" fill sizes="(max-width: 767px) 100vw, 1px" quality={75} style={{ objectFit: 'cover', objectPosition: 'center top' }} />
        </div>

        {/* Макет 201:1883 (правка 03.11.2026): кадр — руины, карточка и
            плашки — живые элементы, раскладка в потоке внутри карточки */}
        <div className="method-m7-inner">
          <div className="method-m7-card">
            <div className="method-m7-col">
              <h2 className="method-m7-title">{renderRich(tr('method_b7_title'))}</h2>
              <p className="method-m7-p1">{tr('method_b7_p1')}</p>
              <span className="method-m7-rule" aria-hidden="true" />
              <p className="method-m7-p2">{renderRich(tr('method_b7_p2'))}</p>
            </div>
            <ol className="method-m7-list">
              {B7_BARS.map((k, i) => (
                <li key={k} className="method-m7-row">
                  <span className="method-m7-num" aria-hidden="true">{`0${i + 1}`}</span>
                  <span className="method-m7-bar">{renderRich(tr(k))}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* ── Мобильная версия (375×1035): запечённый фон-карточка с камнем
            (method-block7-mobile-v2). Поверх — текст: заголовок, верхний абзац,
            нижний абзац с бронзовым акцентом. ── */}
        <div className="method-m7-m">
          {/* Часть 1 — карточка с камнем */}
          <div className="m7m-card">
            <div className="m7m-bg" aria-hidden="true">
              <Image
                src="/images/backgrounds/method-block7-mobile-v4.webp"
                alt=""
                fill
                sizes="100vw"
                quality={90}
                style={{ objectFit: 'fill' }}
              />
            </div>
            <h2 className="m7m-title">{renderRich(tr('method_b7_title'))}</h2>
            <p className="m7m-p1">{tr('method_b7_p1')}</p>
            <p className="m7m-p2">{renderRich(tr('method_b7_p2_m'))}</p>
            <p className="m7m-p2b">{renderRich(tr('method_b7_p2b_m'))}</p>
          </div>

          {/* Часть 2 — 7 нумерованных плашек */}
          <div className="m7m-list">
            <div className="m7m-bg2" aria-hidden="true">
              <Image
                src="/images/backgrounds/method-block7b-mobile-v4.png"
                alt=""
                fill
                sizes="100vw"
                quality={90}
                style={{ objectFit: 'fill' }}
              />
            </div>
            {/* Номера 01–07 и разделитель запечены в фоне — накладываем только подпись. */}
            {B7_BARS.map((k, i) => (
              <div className="m7m-row" key={k} style={{ top: `${B7_BAR_TOPS_M[i]}%` }}>
                <span className="m7m-label">
                  {renderRich(tr(
                    i === 0 ? ('method_b7_b1_m' as TranslationKey)
                    : i === 2 ? ('method_b7_b3_m' as TranslationKey)
                    : k,
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Блок 8 — чем метод отличается ──
          Фон method-block8.png (sci-fi рамка, две колонки с шапками и 01–04
          запечены). HTML: заголовок, подзаголовок, шапки колонок и подписи строк. */}
      <section className="method-m8">
        <div className="method-m8-bg" aria-hidden="true">
          <Image
            src="/images/backgrounds/method-ruins2-v1.jpg"
            alt=""
            fill
            sizes="(max-width: 767px) 1px, 100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
        </div>
        {/* Мобильный кадр — руины (макет 201:2533) */}
        <div className="method-mbg" aria-hidden="true">
          <Image src="/images/backgrounds/method-otl-mobile-v1.jpg" alt="" fill sizes="(max-width: 767px) 100vw, 1px" quality={75} style={{ objectFit: 'cover', objectPosition: 'center top' }} />
        </div>

        {/* Макет 201:1913 (правка 03.11.2026): светлая карточка на руинах,
            две колонки тёмных плашек, под карточкой — кнопка */}
        <div className="method-m8-inner">
          <div className="method-m8-card">
            <h2 className="method-m8-title">{tr('method_b8_title')}</h2>
            <p className="method-m8-sub">{renderRich(tr('method_b8_sub'))}</p>
            <div className="method-m8-cols">
              {([[B8_LEFT, 'method_b8_col1'], [B8_RIGHT, 'method_b8_col2']] as const).map(([rows, head], c) => (
                <div className={`method-m8-colwrap method-m8-colwrap--${c + 1}`} key={head}>
                  <span className="method-m8-col">{tr(head)}</span>
                  {rows.map((k, i) => (
                    <div key={k} className="method-m8-row">
                      <span className="method-m8-num" aria-hidden="true">{`0${i + 1}`}</span>
                      <span className="method-m8-item">{tr(k)}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          {/* На десктопе — «Обучение методу» (201:1949), на телефоне — «Перейти на первую ступень» (201:2570) */}
          <a href={localizePath('/academy', lang)} className="method-m8-btn method-m8-btn--d">{tr('method_btn_learn')}</a>
          {/* Мобильная кнопка — как в макете 201:2570: «Обучение методу» → /academy (10.11.2026) */}
          <a href={localizePath('/academy', lang)} className="method-m8-btn method-m8-btn--m">{tr('method_btn_learn')}</a>
        </div>

        {/* ── Мобильная версия v5 — две панели 375×700 ──
            Панель A «Многие методы» и панель B «ДНК Реальности». Фоны запечены
            (космос/спираль, рамки плашек, номера 01–04, «+» и разделитель).
            HTML поверх — только текст: заголовки, подзаголовок, орнаменты и
            подписи плашек. ── */}
        <div className="method-m8-m">
          <div className="m8mp m8mp--a">
            <div className="m8mp-bg" aria-hidden="true">
              <Image
                src="/images/backgrounds/method-block8-mobile-a-v6.webp"
                alt=""
                fill
                sizes="100vw"
                quality={90}
                style={{ objectFit: 'fill' }}
              />
            </div>

            <h2 className="m8m-title">{renderRich(tr('method_b8_title_m'))}</h2>
            <span className="m8m-orn m8m-orn--1" aria-hidden="true" />
            <p className="m8m-sub">{renderRich(tr('method_b8_sub'))}</p>
            <span className="m8m-orn m8m-orn--2" aria-hidden="true" />
            <span className="m8m-shead">{tr('method_b8_col1')}</span>

            {B8_LEFT.map((k, i) => (
              <span key={k} className="m8m-text" style={{ top: `${B8_ROW_TOPS_MA[i]}%` }}>
                {renderRich(tr(`${k}_m` as TranslationKey))}
              </span>
            ))}
          </div>

          <div className="m8mp m8mp--b">
            <div className="m8mp-bg" aria-hidden="true">
              <Image
                src="/images/backgrounds/method-block8-mobile-b-v10.webp"
                alt=""
                fill
                sizes="100vw"
                quality={90}
                style={{ objectFit: 'fill' }}
              />
            </div>

            {/* Две строки заголовка — отдельными блоками: «ДНК» чуть опущено. */}
            <h2 className="m8m-btitle">
              {tr('method_b8_col2_m').split('\n').map((line, i) => (
                <span key={line} className={`m8m-btitle-l${i + 1}`}>{line}</span>
              ))}
            </h2>

            {B8_RIGHT.map((k, i) => (
              <span key={k} className="m8m-text" style={{ top: `${B8_ROW_TOPS_MB[i]}%` }}>
                {renderRich(tr(`${k}_m` as TranslationKey))}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Отзывы — макет 201:2234 (новый блок 03.11.2026) ── */}
      <HomeReviewsSection
        id="method-reviews"
        className="home-reviews--method"
        bgSrc="/images/backgrounds/method-reviews-bg-v1.jpg"
        bgSrcMobile="/images/backgrounds/method-reviews-mobile-bg-v1.jpg"
        cta={{ href: localizePath('/about', lang), label: tr('btn_about_master') }}
      />

      {/* ── Блок 3 — принципы метода ──
          Фон method-block3.png (иконки, карточки, заголовочный разделитель
          запечены). HTML даёт: заголовок и 7 текстов принципов — каждый
          вертикально отцентрован по своей карточке (top = центр карточки). */}
      <section className="method-m3">
        <div className="method-m3-bg" aria-hidden="true">
          <Image
            src="/images/backgrounds/method-principles-v1.jpg"
            alt=""
            fill
            sizes="(max-width: 767px) 1px, 100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
        </div>

        {/* Макет 201:1951 (правка 03.11.2026): кадр без карточек, карточки —
            живые элементы с иконкой и чертой, орнамент под заголовком */}
        <div className="method-m3-inner">
          <h2 className="method-m3-title">{tr('method_b3_title')}</h2>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="method-m3-ornament" src="/images/icons/method/principle-ornament.svg" alt="" aria-hidden="true" />
          <ul className="method-m3-list">
            {PRINCIPLES.map((key, i) => (
              <li key={key} className="method-m3-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="method-m3-ic" src={`/images/icons/method/principle-${i + 1}.svg`} alt="" aria-hidden="true" />
                <span className="method-m3-bar" aria-hidden="true" />
                <span className="method-m3-text">
                  {tr(key).split('\n').map((line, j, arr) => (
                    <span key={j}>
                      {line}
                      {j < arr.length - 1 && <br />}
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Мобильная версия: фон БЕЗ рамок (method-block3-mobile-v2.png —
            только сцена + верхний разделитель). Карточки-рамки и иконки
            рисуем в HTML/CSS, поэтому высота карточек тянется под текст 15px и
            ничего не вылезает; секция растёт под контент. ── */}
        <div className="method-m3-m">
          {/* Макет 201:2572 (сверка 10.11.2026): кадр — слой 201:2573 так, как
              он виден в секции (cover 375×1044 с заходом −56), сверху стык
              «мост от Отзывов» — слой 201:2575 */}
          <div className="m3m-bg">
            <Image
              src="/images/backgrounds/method-m3-mobile-bg-v1.jpg"
              alt=""
              fill
              sizes="(max-width: 767px) 100vw, 1px"
              quality={75}
              style={{ objectFit: 'cover', objectPosition: 'center top' }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element -- декоративный слой стыка */}
            <img className="m3m-bridge" src="/images/backgrounds/method-m3-mobile-bridge-v1.png" alt="" aria-hidden="true" loading="lazy" />
            <h2 className="m3m-title">{tr('method_b3_title')}</h2>
          </div>
          <div className="m3m-cards">
            {PRINCIPLES.map((key, i) => (
              <div className="m3m-card" key={key}>
                <img
                  className="m3m-ic"
                  src={`/images/icons/principle/p${i + 1}.webp`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  width={44}
                  height={44}
                />
                <p className="m3m-tx">
                  {/* у первого принципа на телефоне разрыв после фразы — макет 201:2581 */}
                  {tr(i === 0 ? 'method_b3_p1_m' : key).split('\n').map((line, j, arr) => (
                    <span key={j}>
                      {line}
                      {j < arr.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Блок 4 — проблема существующих моделей ──
          Фон method-block4.png (мраморные «пилюли» с иконками, подиум, линии
          и рамка запечены). HTML поверх: левая колонка (надзаголовок, заголовок,
          абзац, вопрос, «Функционально», рамка-вопрос) и правая (7 подписей
          пилюль + «?» и подпись подиума). [[…]] → бронзовый акцент. */}
      <section className="method-m4">
        <div className="method-m4-bg" aria-hidden="true">
          <Image
            src="/images/backgrounds/method-models-v1.jpg"
            alt=""
            fill
            sizes="(max-width: 767px) 1px, 100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div className="method-m4-inner">
          {/* Левая колонка */}
          <p className="method-m4-overline">{tr('method_b4_overline')}</p>
          <h2 className="method-m4-title">{renderRich(tr('method_b4_title'))}</h2>
          <p className="method-m4-para">{renderRich(tr('method_b4_para'))}</p>
          <p className="method-m4-q">{renderRich(tr('method_b4_q'))}</p>
          <p className="method-m4-func">{renderRich(tr('method_b4_func'))}</p>
          <div className="method-m4-box">
            <span className="method-m4-box-q" aria-hidden="true">?</span>
            <span className="method-m4-box-text">{renderRich(tr('method_b4_box'))}</span>
          </div>

          {/* Правая колонка — подписи пилюль */}
          {B4_LABELS.map((k, i) => (
            <span
              key={k}
              className="method-m4-label"
              style={{ top: `${B4_PILL_TOPS[i]}%` }}
            >
              {tr(k)}
            </span>
          ))}

          {/* Подиум */}
          <span className="method-m4-podium-q" aria-hidden="true">?</span>
          <p className="method-m4-podium">{renderRich(tr('method_b4_podium'))}</p>
          {/* «Вход в Метод» — макет 201:2030, 295×51 в (573, 779) */}
          <a href={localizePath('/first-stage', lang)} className="method-m4-btn">{tr('method_btn_enter')}</a>
        </div>

        {/* ── Мобильная версия v3 (375×1200): фон method-block4-mobile-v3.webp
            (матрица + светящийся мозг + разделители, БЕЗ пилюль/подиума). Текст
            (заголовок 32px, тело 15px) — вокруг запечённого мозга. Бокс, 6 пилюль
            (иконки b4/iN.png) и подиум — HTML/CSS в нижней части: рисуем сами,
            поэтому текст 15px помещается свободно. ── */}
        {/* ── Мобильная версия — макет 201:2613 (375×1385, правка 03.11.2026):
            боке-фон, шапка, 7 плит с иконками, подиум, вопрос с рамкой и кнопка ── */}
        <div className="method-m4-m">
          <div className="m4m-bg" aria-hidden="true">
            <Image
              src="/images/backgrounds/method-prob-mobile-v1.jpg"
              alt=""
              fill
              sizes="(max-width: 767px) 100vw, 1px"
              quality={75}
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className="m4n">
            <p className="m4n-overline">{tr('method_b4_overline')}</p>
            <h2 className="m4n-title">{renderRich(tr('method_b4_title'))}</h2>
            <p className="m4n-para">{renderRich(tr('method_b4_para'))}</p>

            <div className="m4m-pills">
              {/* перемычки между плитами — слой 201:2616 */}
              {/* eslint-disable-next-line @next/next/no-img-element -- декоративный слой */}
              <img className="m4m-links" src="/images/icons/method/b4-mobile-links.svg" alt="" aria-hidden="true" />
              {B4_LABELS.map((k, i) => (
                <div className="m4m-pill" key={k}>
                  <span className="m4m-ic" aria-hidden="true">
                    {/* иконки плит — SVG из макета 201:2626…2685 (кольцо внутри файла) */}
                    <img src={`/images/icons/method/b4-mobile-${i + 1}.svg`} alt="" />
                  </span>
                  <span className="m4m-plabel">{tr(k)}</span>
                </div>
              ))}
            </div>

            {/* Подиум — рендер слоя 201:2695 из макета (3x, без текста); пунктиры
                201:2693/2694 — псевдоэлементы, «?» и подпись живут в DOM */}
            <div className="m4m-podium">
              {/* eslint-disable-next-line @next/next/no-img-element -- декоративная графика подиума */}
              <img className="m4m-podium-img" src="/images/content/method-m4-podium-mobile-v1.webp" alt="" aria-hidden="true" loading="lazy" />
              <span className="m4m-podium-q" aria-hidden="true">?</span>
              <div className="m4m-podium-cyl">
                <span className="m4m-podium-disk" aria-hidden="true" />
                <p className="m4m-podium-t">{renderRich(tr('method_b4_podium'))}</p>
              </div>
            </div>

            <p className="m4n-q">{renderRich(tr('method_b4_q'))}</p>
            <div className="m4n-box">
              <p className="m4n-func">{renderRich(tr('method_b4_func'))}</p>
              <p className="m4n-box-t"><span className="m4n-box-ic" aria-hidden="true">?</span><span className="m4n-box-tx">{renderRich(tr('method_b4_box'))}</span></p>
            </div>
            <a href={localizePath('/first-stage', lang)} className="m4n-btn">{tr('method_btn_enter')}</a>
          </div>
        </div>
      </section>

      {/* ── Цитата-передышка — макет 201:2332 (новый блок 03.11.2026) ── */}
      <section className="method-quote">
        <div className="method-quote-bg" aria-hidden="true">
          <Image src="/images/backgrounds/method-quote-bg-v1.jpg" alt="" fill sizes="(max-width: 767px) 1px, 100vw" quality={75} style={{ objectFit: 'cover' }} />
        </div>
        <div className="method-mbg" aria-hidden="true">
          <Image src="/images/backgrounds/method-quote-mobile-v1.jpg" alt="" fill sizes="(max-width: 767px) 100vw, 1px" quality={75} style={{ objectFit: 'cover' }} />
        </div>
        <figure className="method-quote-inner">
          <span className="method-quote-mark" aria-hidden="true">“</span>
          <blockquote className="method-quote-text">{tr('method_quote_text')}</blockquote>
          <figcaption className="method-quote-author">{tr('method_quote_author')}</figcaption>
        </figure>
      </section>

      {/* ── Блок 5 — исследуемая гипотеза ──
          Фон method-block5.png (мрамор + запечённые линии и 7 буллетов слева).
          Фото — отдельным <Image> справа (без потери качества). HTML слева:
          надзаголовок, основной текст, вводная строка и список из 6 пунктов. */}
      <section className="method-m5">
        <div className="method-m5-bg" aria-hidden="true">
          <Image
            src="/images/backgrounds/method-hyp-bg-v1.jpg"
            alt=""
            fill
            sizes="100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
        </div>
        {/* Макет 201:3057 (правка 03.11.2026): фото Анны во всю высоту справа,
            золотой скол слева внизу, кнопка «О Мастере» */}
        <div className="method-m5-crack" aria-hidden="true">
          <Image src="/images/backgrounds/method-crack1-v1.png" alt="" fill sizes="42vw" quality={75} />
        </div>
        <div className="method-m5-photo" aria-hidden="true">
          <Image
            src="/images/content/method-hyp-photo-v1.jpg"
            alt=""
            fill
            sizes="37vw"
            quality={90}
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div className="method-m5-inner">
          <p className="method-m5-overline">{tr('method_b5_overline')}</p>
          <p className="method-m5-main">{renderRich(tr('method_b5_main'))}</p>
          <p className="method-m5-intro">{renderRich(tr('method_b5_intro'))}</p>
          {B5_LIST.map((k, i) => (
            <span
              key={k}
              className="method-m5-item"
              style={{ top: `${B5_LIST_TOPS[i]}%` }}
            >
              {tr(k)}
            </span>
          ))}
          <a href={localizePath('/about', lang)} className="method-m5-btn">{tr('btn_about_master')}</a>
        </div>

        {/* ── Мобильная версия (375×801): фото сверху отдельным изображением
            без потери качества + запечённый крем-фон с декором на позициях
            референса + текст-оверлей. ── */}
        {/* ── Мобильная версия — макет 201:2720 (375×1153, правка 03.11.2026):
            фото сверху с подписью, текст гипотезы со списком, кнопка ── */}
        <div className="method-m5-m">
          <div className="m5m-bg" aria-hidden="true">
            <Image src="/images/backgrounds/method-hyp-mobile-v1.jpg" alt="" fill sizes="(max-width: 767px) 100vw, 1px" quality={75} style={{ objectFit: 'cover' }} />
          </div>
          <div className="m5n-photo">
            <Image src="/images/content/method-hyp-photo-v1.jpg" alt={tr('a11y_anna_alt')} fill sizes="(max-width: 767px) 100vw, 1px" quality={75} style={{ objectFit: 'cover', objectPosition: 'center top' }} />
            <p className="m5n-caption">{tr('method_photo_caption')}</p>
          </div>
          <div className="m5n">
            <p className="m5n-overline">{tr('method_b5_overline')}</p>
            <span className="m5n-rule" aria-hidden="true" />
            <p className="m5n-main">{renderRich(tr('method_b5_main'))}</p>
            <span className="m5n-rule" aria-hidden="true" />
            <p className="m5n-intro">{renderRich(tr('method_b5_intro'))}</p>
            <ul className="m5n-list">
              {B5_LIST.map((k) => <li key={k}>{tr(k)}</li>)}
            </ul>
            <span className="m5n-dots" aria-hidden="true" />
            <a href={localizePath('/about', lang)} className="m5n-btn">{tr('btn_about_master')}</a>
          </div>
        </div>
      </section>

      {/* ── Блок 6 — следствие ──
          Фон method-block6.png (тёмная карточка слева + 7 мраморных плашек
          со стрелками справа запечены). HTML: текст в карточке + подписи плашек. */}
      <section className="method-m6">
        <div className="method-m6-bg" aria-hidden="true">
          <Image
            src="/images/backgrounds/method-sled-bg-v1.jpg"
            alt=""
            fill
            sizes="(max-width: 767px) 1px, 100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
        </div>
        {/* Мобильный кадр — светлый камень (макет 201:2763) */}
        <div className="method-mbg" aria-hidden="true">
          <Image src="/images/backgrounds/method-sled-mobile-v1.jpg" alt="" fill sizes="(max-width: 767px) 100vw, 1px" quality={75} style={{ objectFit: 'cover', objectPosition: 'center top' }} />
        </div>
        {/* Макет 201:2280 (правка 03.11.2026): светлый фон, золотой скол
            слева, полупрозрачная панель, ось и плиты — живые элементы */}
        <div className="method-m6-crack" aria-hidden="true">
          <Image src="/images/backgrounds/method-crack2-v1.png" alt="" fill sizes="42vw" quality={75} />
        </div>
        <div className="method-m6-panel" aria-hidden="true" />
        <img className="method-m6-deco method-m6-deco--divider" src="/images/icons/method/sled-divider.svg" alt="" aria-hidden="true" />
        <img className="method-m6-deco method-m6-deco--axis" src="/images/icons/method/sled-axis.svg" alt="" aria-hidden="true" />
        <img className="method-m6-deco method-m6-deco--arrows" src="/images/icons/method/sled-arrows.svg" alt="" aria-hidden="true" />

        <div className="method-m6-inner">
          {/* На десктопе обёртка прозрачна (display: contents), на телефоне — панель */}
          <div className="method-m6-text">
            <h2 className="method-m6-title">{tr('method_b6_title')}</h2>
            <p className="method-m6-main">{renderRich(tr('method_b6_main'))}</p>
            <p className="method-m6-sub">{renderRich(tr('method_b6_sub'))}</p>
            <p className="method-m6-bottom">{tr('method_b6_bottom')}</p>
          </div>
          {B6_BARS.map((k, i) => (
            <span
              key={k}
              className="method-m6-bar"
              style={{ top: `${B6_BAR_TOPS[i]}%` }}
            >
              {tr(k)}
            </span>
          ))}
          <a href={localizePath('/academy', lang)} className="method-m6-btn">{tr('home_btn_academy')}</a>
        </div>

        {/* ── Мобильная версия (375×899): запечённый фон (тёмный слой + карточка
            + 7 мраморных плашек со стрелками) + текст-оверлей. ── */}
        <div className="method-m6-m">
          <div className="m6m-bg" aria-hidden="true">
            <Image
              src="/images/backgrounds/method-block6-mobile.webp"
              alt=""
              fill
              sizes="100vw"
              quality={90}
              style={{ objectFit: 'cover' }}
            />
          </div>

          <h2 className="m6m-title">{tr('method_b6_title')}</h2>
          <p className="m6m-main">{renderRich(tr('method_b6_main_m'))}</p>
          <p className="m6m-sub">{renderRich(tr('method_b6_sub'))}</p>
          <p className="m6m-bottom">{tr('method_b6_bottom')}</p>
          {B6_BARS.map((k, i) => (
            <span
              key={k}
              className="m6m-bar"
              style={{ top: `${B6_BAR_TOPS_M[i]}%` }}
            >
              {tr(k)}
            </span>
          ))}
        </div>
      </section>

      {/* ── Блок 9 — метод не требует веры ──
          Светлый фон method-block9-v2 (1440×700): мраморный зал, кристалл-сердце
          с золотыми прожилками на стеклянном подиуме. HTML: заголовок, золотой
          делитель и два абзаца слева (координаты по референсу дизайнера). */}
      <section className="method-m9">
        <div className="method-m9-bg" aria-hidden="true">
          <Image
            src="/images/backgrounds/method-vera-bg-v1.jpg"
            alt=""
            fill
            sizes="(max-width: 767px) 1px, 100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
        </div>
        {/* Мобильный кадр — мраморная комната (макет 201:2806) */}
        <div className="method-mbg" aria-hidden="true">
          <Image src="/images/backgrounds/method-vera-mobile-v1.jpg" alt="" fill sizes="(max-width: 767px) 100vw, 1px" quality={75} style={{ objectFit: 'cover', objectPosition: 'center top' }} />
        </div>

        {/* Макет 201:2135 (правка 03.11.2026): кадр собран из слоёв макета
            (мраморная комната, подиум, кристалл, золотые линии, скол «crack-3»);
            под текстом — две кнопки */}
        <div className="method-m9-inner">
          <h2 className="method-m9-title">{renderRich(tr('method_b9_title'))}</h2>
          <span className="method-m9-rule" aria-hidden="true" />
          <p className="method-m9-p1">{renderRich(tr('method_b9_p1'))}</p>
          <p className="method-m9-p2">{renderRich(tr('method_b9_p2'))}</p>
          {/* Кристалл на подиуме — только на телефоне (слои 201:2815…2817) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="method-m9-crystal" src="/images/content/method-crystal-mobile-v1.webp" alt="" aria-hidden="true" loading="lazy" width={880} height={704} />
          <a href={localizePath('/shop', lang)} className="method-m9-btn">{tr('home_hero_btn_shop')}</a>
          <a href={localizePath('/consultation', lang)} className="method-m9-btn method-m9-btn--ghost">{tr('home_hero_btn_consult')}</a>
        </div>

        {/* ── Мобильная версия (375×650): запечённый фон (мрамор + кристалл-сердце
            на подиуме + золотой делитель). Поверх — заголовок и два абзаца. ── */}
        <div className="method-m9-m">
          <div className="m9m-bg" aria-hidden="true">
            <Image
              src="/images/backgrounds/method-block9-mobile-v5.webp"
              alt=""
              fill
              sizes="100vw"
              quality={90}
              style={{ objectFit: 'fill' }}
            />
          </div>

          <h2 className="m9m-title">{renderRich(tr('method_b9_title'))}</h2>
          <p className="m9m-p1">{renderRich(tr('method_b9_p1'))}</p>
          <p className="m9m-p2">{renderRich(tr('method_b9_p2'))}</p>
        </div>
      </section>

      {/* ── Блок 10 — где применяется метод ──
          Тёмный фон method-block10.png (пилоны, карточки и иконки запечены).
          HTML: заголовок, центральная подпись, 5 подписей карточек, сноска. */}
      <section className="method-m10">
        <div className="method-m10-bg" aria-hidden="true">
          <Image
            src="/images/backgrounds/method-gde-bg-v1.jpg"
            alt=""
            fill
            sizes="(max-width: 767px) 1px, 100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
        </div>
        {/* Мобильный кадр — мрамор → созвездия (макет 201:2823) */}
        <div className="method-mbg" aria-hidden="true">
          <Image src="/images/backgrounds/method-gde-mobile-v1.jpg" alt="" fill sizes="(max-width: 767px) 100vw, 1px" quality={75} style={{ objectFit: 'cover', objectPosition: 'center top' }} />
        </div>

        {/* Макет 201:2155 (правка 03.11.2026): кадр «мрамор → созвездия»,
            тёмные карточки-ссылки с иконками в кольце, связи и разделители — SVG */}
        <img className="method-m10-deco method-m10-deco--links" src="/images/icons/method/gde-links.svg" alt="" aria-hidden="true" />
        <img className="method-m10-deco method-m10-deco--rule-top" src="/images/icons/method/gde-rule-top.svg" alt="" aria-hidden="true" />
        <img className="method-m10-deco method-m10-deco--rule-bottom" src="/images/icons/method/gde-rule-bottom.svg" alt="" aria-hidden="true" />
        <div className="method-m10-inner">
          <h2 className="method-m10-title">{tr('method_b10_title')}</h2>
          <span className="method-m10-center"><span>{renderRich(tr('method_b10_center'))}</span></span>
          {B10_CARDS.map((c) => {
            const inner = (
              <>
                <span className="method-m10-ic" aria-hidden="true">
                  <img src={`/images/icons/method/gde-${c.icon}.svg`} alt="" />
                </span>
                <span className="method-m10-label">{renderRich(tr(c.key))}</span>
                {/* На телефоне карточки идут списком под центром — стрелка «↑» (201:2833…) */}
                <span className="method-m10-label-m">{tr(c.key).replace(/\s*[←→↑]\s*/g, ' ').replace(/\n/g, ' ').trim()} ↑</span>
              </>
            );
            return c.href ? (
              <a key={c.key} href={localizePath(c.href, lang)} className={`method-m10-card method-m10-${c.cls}`}>{inner}</a>
            ) : (
              <span key={c.key} className={`method-m10-card method-m10-card--off method-m10-${c.cls}`} aria-disabled="true">{inner}</span>
            );
          })}
          {/* на телефоне — свои переносы, как в макете 201:2825 */}
          <p className="method-m10-note">
            <span className="method-m10-note-d">{renderRich(tr('method_b10_note'))}</span>
            <span className="method-m10-note-m">{tr('method_b10_note_m')}</span>
          </p>
        </div>

        {/* ── Мобильная версия (375×900): новый фон дизайнера — карточки
            увеличены под текст 15px. Запечены спираль, 6 карточек с иконками и
            делители; HTML — заголовок, 6 подписей и сноска. ── */}
        <div className="method-m10-m">
          <div className="m10m-bg" aria-hidden="true">
            <Image
              src="/images/backgrounds/method-block10-mobile-v6.webp"
              alt=""
              fill
              sizes="100vw"
              quality={90}
              style={{ objectFit: 'fill' }}
            />
          </div>

          <h2 className="m10m-title">{tr('method_b10_title')}</h2>
          <span className="m10m-center">{renderRich(tr('method_b10_center_m'))}</span>
          <span className="m10m-card m10m-c1">{renderRich(tr('method_b10_c1'))}</span>
          <span className="m10m-card m10m-c2">{renderRich(tr('method_b10_c2'))}</span>
          <span className="m10m-card m10m-c3">{renderRich(tr('method_b10_c3'))}</span>
          <span className="m10m-card m10m-c4">{renderRich(tr('method_b10_c4'))}</span>
          <span className="m10m-card m10m-c5">{renderRich(tr('method_b10_c5'))}</span>
          <p className="m10m-note">{renderRich(tr('method_b10_note_m'))}</p>
        </div>
      </section>

      {/* ── Блок 11 — CTA «исследовать глубже» ──
          Тёмный фон method-block11.png (панель, руки, 3 карточки с иконками и
          стрелками запечены). HTML: заголовок, подзаголовок, 3 подписи карточек. */}
      <section className="method-m11">
        <div className="method-m11-bg" aria-hidden="true">
          <Image
            src="/images/backgrounds/method-deeper-v2.jpg"
            alt=""
            fill
            sizes="100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div className="method-m11-inner">
          <h2 className="method-m11-title">{renderRich(tr('method_b11_title'))}</h2>
          <p className="method-m11-sub">{renderRich(tr('method_b11_sub'))}</p>
          <span className="method-m11-card method-m11-c1">{renderRich(tr('method_b11_card1'))}</span>
          <span className="method-m11-card method-m11-c2">{renderRich(tr('method_b11_card2'))}</span>
          <span className="method-m11-card method-m11-c3">{renderRich(tr('method_b11_card3'))}</span>

          {/* Кликабельные оверлеи — вся карточка ведёт на релевантную страницу */}
          <a
            className="method-m11-link method-m11-l1"
            href={localizePath('/consultation', lang)}
            aria-label={tr('method_b11_card1')}
          />
          <a
            className="method-m11-link method-m11-l2"
            href={localizePath('/academy', lang)}
            aria-label={tr('method_b11_card2')}
          />
          <a
            className="method-m11-link method-m11-l3"
            href={`${localizePath('/shop', lang)}?price=free`}
            aria-label={tr('method_b11_card3')}
          />
        </div>

        {/* ── Мобильная версия — макет 201:2861 (375×667, пересборка 10.11.2026):
            фон «созвездия» (201:2862), руки отдельными слоями (201:2889/2890),
            заголовок и подзаголовок, три живые карточки-ссылки (иконка, подпись,
            стрелка — 201:2876…2887), растушёвка к FAQ (201:2888). Каменная рамка
            201:2863 в макете битая (координаты слоя) и на рендере не видна. ── */}
        <div className="method-m11-m">
          <div className="m11m-bg" aria-hidden="true">
            <Image
              src="/images/backgrounds/method-m11-mobile-bg-v1.jpg"
              alt=""
              fill
              sizes="(max-width: 767px) 100vw, 1px"
              quality={75}
              style={{ objectFit: 'cover' }}
            />
          </div>
          <h2 className="m11m-title">{renderRich(tr('method_b11_title'))}</h2>
          <p className="m11m-sub">{tr('method_b11_sub')}</p>
          {([
            { key: 'method_b11_card1', icon: 'person', href: localizePath('/consultation', lang), ext: false },
            { key: 'method_b11_card2', icon: 'academy', href: localizePath('/academy', lang), ext: false },
            { key: 'method_b11_card3', icon: 'doc', href: `${localizePath('/shop', lang)}?price=free`, ext: false },   /* магазин, «Бесплатные» (11.11.2026; был Google Drive) */
          ] as { key: TranslationKey; icon: string; href: string; ext: boolean }[]).map((c, i) => (
            <a
              key={c.key}
              className={`m11n-card m11n-card--${i + 1}`}
              href={c.href}
              {...(c.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- иконки макета */}
              <img className={`m11n-ic m11n-ic--${c.icon}`} src={`/images/icons/method/deeper-m-${c.icon}.svg`} alt="" aria-hidden="true" />
              <span className="m11n-label">{tr(c.key).replace(/\n/g, ' ')}</span>
              {/* eslint-disable-next-line @next/next/no-img-element -- стрелка макета */}
              <img className="m11n-arrow" src="/images/icons/method/deeper-m-arrow.svg" alt="" aria-hidden="true" />
            </a>
          ))}
          <span className="m11n-fade" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element -- декоративные руки */}
          <img className="m11n-hand m11n-hand--robot" src="/images/content/method-m11-hand-robot-v1.webp" alt="" aria-hidden="true" loading="lazy" width={1398} height={640} />
          {/* eslint-disable-next-line @next/next/no-img-element -- декоративные руки */}
          <img className="m11n-hand m11n-hand--flowers" src="/images/content/method-m11-hand-flowers-v1.webp" alt="" aria-hidden="true" loading="lazy" width={1432} height={760} />
        </div>
      </section>


      {/* ── FAQ — макет 201:2251 (новый блок 03.11.2026) ── */}
      <FAQSection
        className="method-faq"
        bgSrc="/images/backgrounds/method-faq-bg-v1.jpg"
        bgSrcMobile="/images/backgrounds/method-faq-mobile-bg-v1.jpg"
        defaultOpen={0}
        contactLink
        items={([1, 2, 3, 4, 5] as const).map((n) => ({ q: tr(`method_faq_q${n}`), a: tr(`method_faq_a${n}`) }))}
      />
      <Footer onApply={() => setLeadOpen(true)} />

      <LeadFormModal
        open={leadOpen}
        onClose={() => setLeadOpen(false)}
        source="method"
      />
    </main>
  );
}
