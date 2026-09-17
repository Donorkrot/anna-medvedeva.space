'use client';
import { useState } from 'react';
import Image from 'next/image';
import { useTranslation } from '@/components/LanguageProvider';
import { localizePath } from '@/lib/i18n';
import LeadFormModal from '@/components/LeadFormModal';
import LiteYouTube from '@/components/LiteYouTube';
import Footer from '@/components/Footer';
import type { TranslationKey } from '@/lib/translations';

/** Цепочка «Мысли → Чувства → Решения → Реальность». Иконки — inline SVG. */
type StepIcon = 'thoughts' | 'feelings' | 'decisions' | 'reality';
const STEPS: { key: TranslationKey; icon: StepIcon }[] = [
  { key: 'method_step_1', icon: 'thoughts' },
  { key: 'method_step_2', icon: 'feelings' },
  { key: 'method_step_3', icon: 'decisions' },
  { key: 'method_step_4', icon: 'reality' },
];

/** Блок 3 — 7 принципов. Иконки запечены в фон; текст центрируется по карточке.
 *  PRINCIPLE_TOPS — вертикальные центры карточек в % высоты секции (замерено
 *  по фону method-block3.png 1439×850). */
const PRINCIPLES: TranslationKey[] = [
  'method_b3_p1',
  'method_b3_p2',
  'method_b3_p3',
  'method_b3_p4',
  'method_b3_p5',
  'method_b3_p6',
  'method_b3_p7',
];
const PRINCIPLE_TOPS = [24.5, 35.2, 45.9, 56.6, 67.3, 78.0, 88.7];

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
const B4_PILL_TOPS = [17.3, 24.9, 32.4, 40.1, 47.7, 55.2, 62.8];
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
const B5_LIST_TOPS = [49.7, 54.1, 58.3, 62.8, 67.1, 71.4];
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
const B6_BAR_TOPS = [16.1, 27.4, 39.0, 50.5, 62.1, 73.6, 85.0];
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
const B7_BAR_TOPS = [19.14, 30.0, 40.37, 50.62, 60.74, 70.74, 80.99];
/** Мобильные центры плашек (% высоты, замер по method-block7-mobile.png 375×666). */
// Центры 7 запечённых плашек во второй части m7 (method-block7b-mobile-v2, 375×618).
const B7_BAR_TOPS_M = [12.9, 25.4, 37.5, 49.5, 61.5, 73.5, 85.6];

/** Блок 8 — сравнение (две колонки по 4 строки 01–04). Вертикальные центры
 *  строк (% высоты), замер по фону method-block8.png 1440×800. */
const B8_LEFT: TranslationKey[] = ['method_b8_l1', 'method_b8_l2', 'method_b8_l3', 'method_b8_l4'];
const B8_RIGHT: TranslationKey[] = ['method_b8_r1', 'method_b8_r2', 'method_b8_r3', 'method_b8_r4'];
const B8_ROW_TOPS = [46.4, 59.0, 71.4, 83.8];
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
            src="/images/backgrounds/method-hero-v2.webp"
            alt=""
            fill
            sizes="100vw"
            quality={90}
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

            <a
              href="https://drive.google.com/drive/folders/1V5KF6JG-TGjbRFOk_Y0n7wxdmd0SG49V"
              target="_blank"
              rel="noopener noreferrer"
              className="method-hero-btn"
            >
              {tr('s12_book')}
            </a>
          </div>
        </div>

        {/* ── Мобильный хиро (375×667) — отдельная сборка; десктоп скрыт на мобиле.
            Фон method-hero-mobile.png: спираль+закат, иконки-цепочка и кнопка
            запечены. HTML-оверлей: текст, подписи шагов и текст кнопки. ── */}
        <div className="method-hero-m">
          <div className="mh-bg" aria-hidden="true">
            <Image
              src="/images/backgrounds/method-hero-mobile.png"
              alt=""
              fill
              sizes="100vw"
              quality={95}
              style={{ objectFit: 'cover' }}
            />
          </div>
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
          <div className="mh-steps" aria-hidden="true">
            <span style={{ left: '14.7%' }}>{tr('method_step_1')}</span>
            <span style={{ left: '35.6%' }}>{tr('method_step_2')}</span>
            <span style={{ left: '58.2%' }}>{tr('method_step_3')}</span>
            <span style={{ left: '81.3%' }}>{tr('method_step_4')}</span>
          </div>
          <a
            className="mh-btn"
            href="https://drive.google.com/drive/folders/1V5KF6JG-TGjbRFOk_Y0n7wxdmd0SG49V"
            target="_blank"
            rel="noopener noreferrer"
          >
            {tr('s12_book')}
          </a>
        </div>
      </section>

      {/* ── Блок 2 — видео + текст ──
          Фон method-block2.jpg (рамка, гем-иконка, две иконки снизу и «плашка»
          плеера запечены). HTML даёт: верхний абзац, два нижних текста и
          реальный YouTube-плеер поверх запечённого места. */}
      <section className="method-m2" id="method-intro">
        <div className="method-m2-bg" aria-hidden="true">
          <Image
            src="/images/backgrounds/method-block2-v2.webp"
            alt=""
            fill
            sizes="100vw"
            quality={90}
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div className="method-m2-inner">
          {/* Верхний абзац (справа от запечённого гем-значка) */}
          <p className="method-m2-lead">
            <b>{tr('method_b2_lead_hl')}</b>{tr('method_b2_lead')}
          </p>

          {/* Реальный плеер поверх запечённого места */}
          <div className="method-m2-player">
            <LiteYouTube id="t_i7bb-U6yg" title={tr('method_video_title')} />
          </div>

          {/* Нижние подписи (справа от запечённых иконок) */}
          <p className="method-m2-note method-m2-note--left">{tr('method_b2_note_left')}</p>
          <p className="method-m2-note method-m2-note--right">{tr('method_b2_note_right')}</p>
        </div>

        {/* ── Мобильная версия: карточка — реальный CSS-элемент (скругление +
            золотой бордюр + тень) на градиентной «стене», которая перетекает
            из блока 1 в блок 3. Внутрь — только текстура света (без бордюра).
            Плеер уже (16:9), превью = то же видео, что на десктопе. ── */}
        <div className="method-m2-m">
          <div className="m2m-bg" aria-hidden="true">
            <Image
              src="/images/backgrounds/method-block2-card.png"
              alt=""
              fill
              sizes="100vw"
              quality={90}
              style={{ objectFit: 'cover', objectPosition: 'center top' }}
            />
          </div>
          {/* 3 группы, распределённые по высоте рамки (space-between):
              шапка / плеер / подписи — гармонично заполняют карточку. */}
          <div className="m2m-inner">
            <div className="m2m-head">
              <h2 className="m2m-title">{tr('method_b2_lead_hl')}</h2>
              <p className="m2m-lead">
                {tr('method_b2_lead')
                  .replace(/^\s*[—–-]\s*/, '')
                  .replace(/^./, (c) => c.toUpperCase())}
              </p>
            </div>
            <div className="m2m-player">
              <LiteYouTube id="t_i7bb-U6yg" title={tr('method_video_title')} />
            </div>
            <div className="m2m-notes">
              <div className="m2m-note">
                <img className="m2m-nic" src="/images/icons/principle/star.png" alt="" aria-hidden="true" />
                <p className="m2m-ntx">{tr('method_b2_note_left')}</p>
              </div>
              <span className="m2m-div" aria-hidden="true" />
              <div className="m2m-note">
                <img className="m2m-nic" src="/images/icons/principle/rosette.png" alt="" aria-hidden="true" />
                <p className="m2m-ntx">{tr('method_b2_note_right')}</p>
              </div>
              <span className="m2m-div" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Блок 3 — принципы метода ──
          Фон method-block3.png (иконки, карточки, заголовочный разделитель
          запечены). HTML даёт: заголовок и 7 текстов принципов — каждый
          вертикально отцентрован по своей карточке (top = центр карточки). */}
      <section className="method-m3">
        <div className="method-m3-bg" aria-hidden="true">
          <Image
            src="/images/backgrounds/method-block3-v2.webp"
            alt=""
            fill
            sizes="100vw"
            quality={90}
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div className="method-m3-inner">
          <h2 className="method-m3-title">{tr('method_b3_title')}</h2>

          {PRINCIPLES.map((key, i) => (
            <p
              key={key}
              className="method-m3-item"
              style={{ top: `${PRINCIPLE_TOPS[i]}%` }}
            >
              {tr(key).split('\n').map((line, j, arr) => (
                <span key={j}>
                  {line}
                  {j < arr.length - 1 && <br />}
                </span>
              ))}
            </p>
          ))}
        </div>

        {/* ── Мобильная версия: фон БЕЗ рамок (method-block3-mobile-v2.png —
            только сцена + верхний разделитель). Карточки-рамки и иконки
            рисуем в HTML/CSS, поэтому высота карточек тянется под текст 15px и
            ничего не вылезает; секция растёт под контент. ── */}
        <div className="method-m3-m">
          <div className="m3m-bg">
            <Image
              src="/images/backgrounds/method-block3-mobile-v2.png"
              alt=""
              fill
              sizes="100vw"
              quality={90}
              style={{ objectFit: 'cover' }}
            />
            <h2 className="m3m-title">{tr('method_b3_title')}</h2>
          </div>
          <div className="m3m-cards">
            {PRINCIPLES.map((key, i) => (
              <div className="m3m-card" key={key}>
                <img
                  className="m3m-ic"
                  src={`/images/icons/principle/p${i + 1}.png`}
                  alt=""
                  aria-hidden="true"
                />
                <p className="m3m-tx">
                  {tr(key).split('\n').map((line, j, arr) => (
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
            src="/images/backgrounds/method-block4-v2.webp"
            alt=""
            fill
            sizes="100vw"
            quality={90}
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
        </div>

        {/* ── Мобильная версия v3 (375×1200): фон method-block4-mobile-v3.webp
            (матрица + светящийся мозг + разделители, БЕЗ пилюль/подиума). Текст
            (заголовок 32px, тело 15px) — вокруг запечённого мозга. Бокс, 6 пилюль
            (иконки b4/iN.png) и подиум — HTML/CSS в нижней части: рисуем сами,
            поэтому текст 15px помещается свободно. ── */}
        <div className="method-m4-m">
          <div className="m4m-bg" aria-hidden="true">
            <Image
              src="/images/backgrounds/method-block4-mobile-v5.webp"
              alt=""
              fill
              sizes="100vw"
              quality={90}
              style={{ objectFit: 'cover' }}
            />
          </div>

          {/* Подложки-прямоугольники убраны — читаемость даёт мягкое свечение по
              контуру текста (text-shadow на .m4m-title/.m4m-para/.m4m-q/.m4m-func). */}

          <p className="m4m-overline">{renderRich(tr('method_b4_overline_m'))}</p>
          <h2 className="m4m-title">{renderRich(tr('method_b4_title'))}</h2>
          <p className="m4m-para">{renderRich(tr('method_b4_para_m'))}</p>
          <p className="m4m-q">{renderRich(tr('method_b4_q'))}</p>
          <p className="m4m-func">{renderRich(tr('method_b4_func'))}</p>

          {/* Нижняя часть в потоке: бокс + пилюли + подиум (рисуем сами). */}
          <div className="m4m-lower">
            <div className="m4m-box">
              <p className="m4m-box-t">{renderRich(tr('method_b4_box'))}</p>
            </div>

            <div className="m4m-pills">
              {B4_LABELS_M6.map((k, i) => (
                <div className="m4m-pill" key={k}>
                  <span className="m4m-ic" aria-hidden="true">
                    <img src={`/images/icons/b4/i${B4_ICONS_M6[i]}.png`} alt="" />
                  </span>
                  <span className="m4m-plabel">{tr(k)}</span>
                </div>
              ))}
            </div>

            <div className="m4m-podium">
              <span className="m4m-podium-q" aria-hidden="true">?</span>
              <div className="m4m-podium-cyl">
                <span className="m4m-podium-disk" aria-hidden="true" />
                <p className="m4m-podium-t">{renderRich(tr('method_b4_podium'))}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Блок 5 — исследуемая гипотеза ──
          Фон method-block5.png (мрамор + запечённые линии и 7 буллетов слева).
          Фото — отдельным <Image> справа (без потери качества). HTML слева:
          надзаголовок, основной текст, вводная строка и список из 6 пунктов. */}
      <section className="method-m5">
        <div className="method-m5-bg" aria-hidden="true">
          <Image
            src="/images/backgrounds/method-block5-v4.webp"
            alt=""
            fill
            sizes="100vw"
            quality={90}
            style={{ objectFit: 'cover' }}
          />
        </div>
        <div className="method-m5-photo" aria-hidden="true">
          <Image
            src="/images/backgrounds/method-block5-photo-v2.webp"
            alt=""
            fill
            sizes="46vw"
            quality={95}
            style={{ objectFit: 'cover', objectPosition: 'center top' }}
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
        </div>

        {/* ── Мобильная версия (375×801): фото сверху отдельным изображением
            без потери качества + запечённый крем-фон с декором на позициях
            референса + текст-оверлей. ── */}
        <div className="method-m5-m">
          <div className="m5m-bg" aria-hidden="true">
            <Image
              src="/images/backgrounds/method-block5-cream-mobile.png"
              alt=""
              fill
              sizes="100vw"
              quality={90}
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className="m5m-photo">
            <Image
              src="/images/backgrounds/method-block5-photo-mobile-v2.png"
              alt=""
              fill
              sizes="100vw"
              quality={90}
              style={{ objectFit: 'cover', objectPosition: 'center top' }}
            />
          </div>

          <p className="m5m-overline">{tr('method_b5_overline')}</p>
          <p className="m5m-main">{renderRich(tr('method_b5_main_m'))}</p>
          <p className="m5m-intro">{renderRich(tr('method_b5_intro'))}</p>
          {B5_LIST.map((k, i) => (
            <span
              key={k}
              className="m5m-item"
              style={{ top: `${B5_LIST_TOPS_M[i]}%` }}
            >
              {tr(k)}
            </span>
          ))}
        </div>
      </section>

      {/* ── Блок 6 — следствие ──
          Фон method-block6.png (тёмная карточка слева + 7 мраморных плашек
          со стрелками справа запечены). HTML: текст в карточке + подписи плашек. */}
      <section className="method-m6">
        <div className="method-m6-bg" aria-hidden="true">
          <Image
            src="/images/backgrounds/method-block6-v4.webp"
            alt=""
            fill
            sizes="100vw"
            quality={90}
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div className="method-m6-inner">
          <h2 className="method-m6-title">{tr('method_b6_title')}</h2>
          <p className="method-m6-main">{renderRich(tr('method_b6_main'))}</p>
          <p className="method-m6-sub">{renderRich(tr('method_b6_sub'))}</p>
          <p className="method-m6-bottom">{tr('method_b6_bottom')}</p>
          {B6_BARS.map((k, i) => (
            <span
              key={k}
              className="method-m6-bar"
              style={{ top: `${B6_BAR_TOPS[i]}%` }}
            >
              {tr(k)}
            </span>
          ))}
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

      {/* ── Блок 7 — что меняется ──
          Фон method-block7-v2 (1440×810): бумажная карточка + 7 ПУСТЫХ тёмных
          плашек (номера больше не запечены). HTML: слева заголовок, абзац,
          делитель и нижний абзац; справа — 7 строк «номер | подпись». */}
      <section className="method-m7">
        <div className="method-m7-bg" aria-hidden="true">
          <Image
            src="/images/backgrounds/method-block7-v2.webp"
            alt=""
            fill
            sizes="100vw"
            quality={90}
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div className="method-m7-inner">
          <h2 className="method-m7-title">{renderRich(tr('method_b7_title'))}</h2>
          <p className="method-m7-p1">{tr('method_b7_p1')}</p>
          <span className="method-m7-rule" aria-hidden="true" />
          <p className="method-m7-p2">{renderRich(tr('method_b7_p2'))}</p>
          {B7_BARS.map((k, i) => (
            <div key={k} className="method-m7-row" style={{ top: `${B7_BAR_TOPS[i]}%` }}>
              <span className="method-m7-num" aria-hidden="true">{`0${i + 1}`}</span>
              <span className="method-m7-bar">{renderRich(tr(k))}</span>
            </div>
          ))}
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
            src="/images/backgrounds/method-block8-v2.webp"
            alt=""
            fill
            sizes="100vw"
            quality={90}
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div className="method-m8-inner">
          <h2 className="method-m8-title">{tr('method_b8_title')}</h2>
          <p className="method-m8-sub">{renderRich(tr('method_b8_sub'))}</p>
          <span className="method-m8-col method-m8-col1">{tr('method_b8_col1')}</span>
          <span className="method-m8-col method-m8-col2">{tr('method_b8_col2')}</span>
          {B8_LEFT.map((k, i) => (
            <span key={k} className="method-m8-item method-m8-item--l" style={{ top: `${B8_ROW_TOPS[i]}%` }}>
              {tr(k)}
            </span>
          ))}
          {B8_RIGHT.map((k, i) => (
            <span key={k} className="method-m8-item method-m8-item--r" style={{ top: `${B8_ROW_TOPS[i]}%` }}>
              {tr(k)}
            </span>
          ))}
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

      {/* ── Блок 9 — метод не требует веры ──
          Светлый фон method-block9-v2 (1440×700): мраморный зал, кристалл-сердце
          с золотыми прожилками на стеклянном подиуме. HTML: заголовок, золотой
          делитель и два абзаца слева (координаты по референсу дизайнера). */}
      <section className="method-m9">
        <div className="method-m9-bg" aria-hidden="true">
          <Image
            src="/images/backgrounds/method-block9-v2.webp"
            alt=""
            fill
            sizes="100vw"
            quality={90}
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div className="method-m9-inner">
          <h2 className="method-m9-title">{renderRich(tr('method_b9_title'))}</h2>
          <span className="method-m9-rule" aria-hidden="true" />
          <p className="method-m9-p1">{renderRich(tr('method_b9_p1'))}</p>
          <p className="method-m9-p2">{renderRich(tr('method_b9_p2'))}</p>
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
            src="/images/backgrounds/method-block10-v2.webp"
            alt=""
            fill
            sizes="100vw"
            quality={90}
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div className="method-m10-inner">
          <h2 className="method-m10-title">{tr('method_b10_title')}</h2>
          <span className="method-m10-center">{tr('method_b10_center')}</span>
          <span className="method-m10-card method-m10-c1">{renderRich(tr('method_b10_c1'))}</span>
          <span className="method-m10-card method-m10-c2">{renderRich(tr('method_b10_c2'))}</span>
          <span className="method-m10-card method-m10-c3">{renderRich(tr('method_b10_c3'))}</span>
          <span className="method-m10-card method-m10-c4">{renderRich(tr('method_b10_c4'))}</span>
          <span className="method-m10-card method-m10-c5">{renderRich(tr('method_b10_c5'))}</span>
          <p className="method-m10-note">{renderRich(tr('method_b10_note'))}</p>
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
            src="/images/backgrounds/method-block11-v2.webp"
            alt=""
            fill
            sizes="100vw"
            quality={90}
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
            href="https://drive.google.com/drive/folders/1V5KF6JG-TGjbRFOk_Y0n7wxdmd0SG49V"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={tr('method_b11_card3')}
          />
        </div>

        {/* ── Мобильная версия (375×666): фон method-block11-mobile-v3.png (рамка,
            руки, 3 карточки с иконками запечены; стрелки убраны — на них наезжал
            текст; делитель ромб+линия поднят на 12px). Оверлей: заголовок,
            подзаголовок, 3 подписи карточек (одна строка) + кликабельные ссылки. ── */}
        <div className="method-m11-m">
          <div className="m11m-bg" aria-hidden="true">
            <Image
              src="/images/backgrounds/method-block11-mobile-v3.png"
              alt=""
              fill
              sizes="100vw"
              quality={90}
              style={{ objectFit: 'fill' }}
            />
          </div>
          <h2 className="m11m-title">{renderRich(tr('method_b11_title'))}</h2>
          <p className="m11m-sub">{renderRich(tr('method_b11_sub_m'))}</p>
          <span className="m11m-label m11m-la">{tr('method_b11_card1').replace(/\n/g, ' ')}</span>
          <span className="m11m-label m11m-lb">{tr('method_b11_card2').replace(/\n/g, ' ')}</span>
          <span className="m11m-label m11m-lc">{tr('method_b11_card3').replace(/\n/g, ' ')}</span>
          <a className="m11m-link m11m-lk1" href={localizePath('/consultation', lang)} aria-label={tr('method_b11_card1')} />
          <a className="m11m-link m11m-lk2" href={localizePath('/academy', lang)} aria-label={tr('method_b11_card2')} />
          <a
            className="m11m-link m11m-lk3"
            href="https://drive.google.com/drive/folders/1V5KF6JG-TGjbRFOk_Y0n7wxdmd0SG49V"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={tr('method_b11_card3')}
          />
        </div>
      </section>

      <Footer onApply={() => setLeadOpen(true)} />

      <LeadFormModal
        open={leadOpen}
        onClose={() => setLeadOpen(false)}
        source="method"
      />
    </main>
  );
}
