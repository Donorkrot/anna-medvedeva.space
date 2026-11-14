'use client';
import { useState } from 'react';
import Image from 'next/image';
import { useTranslation } from '@/components/LanguageProvider';
import LeadFormModal from '@/components/LeadFormModal';
import Footer from '@/components/Footer';
import type { TranslationKey } from '@/lib/translations';

/** Блок 2 — 6 «жизненных переходов». Порядок = раскладка плиток (1-2-3 / 4-5-6). */
const B2_TILES: { n: string; title: TranslationKey; desc: TranslationKey }[] = [
  { n: '01', title: 'mentor_b2_t1_title', desc: 'mentor_b2_t1_desc' },
  { n: '02', title: 'mentor_b2_t2_title', desc: 'mentor_b2_t2_desc' },
  { n: '03', title: 'mentor_b2_t3_title', desc: 'mentor_b2_t3_desc' },
  { n: '04', title: 'mentor_b2_t4_title', desc: 'mentor_b2_t4_desc' },
  { n: '05', title: 'mentor_b2_t5_title', desc: 'mentor_b2_t5_desc' },
  { n: '06', title: 'mentor_b2_t6_title', desc: 'mentor_b2_t6_desc' },
];

/** Блок 4 — «Кому подойдёт»: два столбца пунктов, у каждого свой золотой значок. */
type B4Item = {
  icon: 'disc' | 'ring' | 'triangle' | 'diamond' | 'square' | 'star';
  text: TranslationKey;
};
const B4_LEFT: B4Item[] = [
  { icon: 'disc', text: 'mentor_b4_i1' },
  { icon: 'ring', text: 'mentor_b4_i2' },
  { icon: 'triangle', text: 'mentor_b4_i3' },
];
const B4_RIGHT: B4Item[] = [
  { icon: 'diamond', text: 'mentor_b4_i4' },
  { icon: 'square', text: 'mentor_b4_i5' },
  { icon: 'star', text: 'mentor_b4_i6' },
];

/** Блок 8 — три карты-направления. Иконки и разделители запечены в фон;
 *  название карты кладётся над разделителем, текст — под ним. */
const B8_CARDS: { title: TranslationKey; body: TranslationKey[] }[] = [
  { title: 'mentor_b8_c1_title', body: ['mentor_b8_c1_p1', 'mentor_b8_c1_p2'] },
  { title: 'mentor_b8_c2_title', body: ['mentor_b8_c2_p1', 'mentor_b8_c2_p2'] },
  { title: 'mentor_b8_c3_title', body: ['mentor_b8_c3_p1'] },
];

/** Блок 9 — коллаж фото с ретрита (7 шт), отдельными изображениями (не запечены
 *  в фон) → чёткость на всех экранах. Порядок = слоты раскладки коллажа. */
const RETREAT_PHOTOS = [
  'retreat-1.png',
  'retreat-2.png',
  'retreat-3.png',
  'retreat-4b.png',
  'retreat-5.png',
  'retreat-6.jpg',
  'retreat-7.png',
];
function M4Icon({ name }: { name: B4Item['icon'] }) {
  const common = { className: 'm4-ic', viewBox: '0 0 14 14', 'aria-hidden': true } as const;
  switch (name) {
    case 'disc':
      return <svg {...common}><circle cx="7" cy="7" r="5" fill="currentColor" /></svg>;
    case 'ring':
      return <svg {...common}><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>;
    case 'triangle':
      return <svg {...common}><path d="M4 2.5 11.5 7 4 11.5Z" fill="currentColor" /></svg>;
    case 'diamond':
      return <svg {...common}><path d="M7 1.5 12.5 7 7 12.5 1.5 7Z" fill="currentColor" /></svg>;
    case 'square':
      return <svg {...common}><rect x="2.5" y="2.5" width="9" height="9" fill="currentColor" /></svg>;
    case 'star':
      return <svg {...common}><path d="M7 0.5 8.5 5.5 13.5 7 8.5 8.5 7 13.5 5.5 8.5 0.5 7 5.5 5.5Z" fill="currentColor" /></svg>;
  }
}

/**
 * /mentorship — «Наставничество».
 * Собирается по блокам. Пока реализован блок 1 (hero).
 *
 * Hero — Figma 166:1086 (1440×750). Фон без текста — Figma 282:269,
 * экспортируется в /images/backgrounds/mentorship-hero.jpg. Весь текст —
 * HTML поверх картинки (копируемый, индексируемый), визуально совпадает
 * с запечённым макетом.
 */
export default function MentorshipPage() {
  const { tr } = useTranslation();
  const [leadOpen, setLeadOpen] = useState(false);

  return (
    <main className="mentor">
      {/* ── Блок 1 — Hero ── */}
      <section className="mentor-hero">
        {/* Фон (без текста) */}
        <div className="mentor-hero-bg" aria-hidden="true">
          <Image
            className="mentor-hero-bg-d"
            src="/images/backgrounds/mentorship-hero.jpg"
            alt=""
            fill
            sizes="100vw"
            priority
            quality={75}
            style={{ objectFit: 'cover' }}
          />
          <Image
            className="mentor-hero-bg-m"
            src="/images/backgrounds/mentorship-hero-mobile-v4.webp"
            alt=""
            fill
            sizes="100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
        </div>

        {/* Карточка с копируемым текстом */}
        <div className="mentor-hero-card">
          <h1 className="mentor-hero-title">
            <span>{tr('mentor_hero_title_1')}</span>
            <span>{tr('mentor_hero_title_2')}</span>
          </h1>

          <span className="mentor-hero-diamond" aria-hidden="true" />

          <p className="mentor-hero-subtitle">
            <span>{tr('mentor_hero_subtitle_1')}</span>
            <span>{tr('mentor_hero_subtitle_2')}</span>
          </p>

          {/* Розетка (шар + кольца), разделитель, рамка и плашка кнопки
              запечены в фон mentorship-hero-mobile-v3.png — HTML даёт только
              копируемый текст поверх. Спейсер держит вертикальный ритм. */}
          <span className="mentor-hero-orb-gap" aria-hidden="true" />

          <p className="mentor-hero-body">{tr('mentor_hero_body')}</p>

          <button
            type="button"
            className="mentor-hero-btn"
            onClick={() => setLeadOpen(true)}
          >
            <span className="mentor-hero-btn-label">{tr('mentor_hero_btn')}</span>
            <svg
              className="mentor-hero-btn-arrow"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 12h15M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </section>

      {/* ── Блок 2 — «Большие жизненные переходы» (6 плиток) ── */}
      <section className="m2">
        {/* Фон (плитки на бетонной стене) — виден на desktop; на tablet/mobile
            плитки пересобираются как отдельные карточки-текстуры. */}
        <div className="m2-bg" aria-hidden="true">
          <Image
            className="m2-bg-d"
            src="/images/backgrounds/mentorship-block2.jpg"
            alt=""
            fill
            sizes="100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
          <Image
            className="m2-bg-m"
            src="/images/backgrounds/mentorship-block2-mobile.png"
            alt=""
            fill
            sizes="100vw"
            quality={95}
            style={{ objectFit: 'cover' }}
          />
        </div>

        <ul className="m2-grid">
          {B2_TILES.map((t) => (
            <li className="m2-cell" key={t.n}>
              <span className="m2-num">{t.n}</span>
              <span className="m2-line" aria-hidden="true" />
              <h2 className="m2-title">{tr(t.title)}</h2>
              <p className="m2-desc">{tr(t.desc)}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Блок 3 — эссе «Иногда проблема — это не проблема» ── */}
      <section className="m3">
        {/* Фон (без текста) — Figma-референс: пергамент слева → огненная текстура справа */}
        <div className="m3-bg" aria-hidden="true">
          <Image
            className="m3-bg-d"
            src="/images/backgrounds/mentorship-block3.jpg"
            alt=""
            fill
            sizes="100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
          <Image
            className="m3-bg-m"
            src="/images/backgrounds/mentorship-block3-mobile.png"
            alt=""
            fill
            sizes="100vw"
            quality={95}
            style={{ objectFit: 'cover' }}
          />
        </div>

        {/* Карточка с копируемым текстом (тонкая рамка) */}
        <div className="m3-card">
          <h2 className="m3-title">
            <span>{tr('mentor_b3_title_1')}</span>
            <span>{tr('mentor_b3_title_2')}</span>
          </h2>
          <div className="m3-body">
            <p>{tr('mentor_b3_p1')}</p>
            <p>{tr('mentor_b3_p2')}</p>
            <p>{tr('mentor_b3_p3')}</p>
          </div>
        </div>
      </section>

      {/* ── Блок 4 — «Кому подойдёт» (каменная плита) ── */}
      <section className="m4">
        <div className="m4-bg" aria-hidden="true">
          <Image
            className="m4-bg-d"
            src="/images/backgrounds/mentorship-block4.jpg"
            alt=""
            fill
            sizes="100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
          <Image
            className="m4-bg-m"
            src="/images/backgrounds/mentorship-block4-mobile-v2.png"
            alt=""
            fill
            sizes="100vw"
            quality={95}
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div className="m4-plate">
          <h2 className="m4-title">{tr('mentor_b4_title')}</h2>
          <span className="m4-divider" aria-hidden="true" />
          <p className="m4-sub">{tr('mentor_b4_sub')}</p>

          <div className="m4-cols">
            <ul className="m4-col">
              {B4_LEFT.map((it) => (
                <li className="m4-item" key={it.text}>
                  <M4Icon name={it.icon} />
                  <span>{tr(it.text)}</span>
                </li>
              ))}
            </ul>
            <ul className="m4-col">
              {B4_RIGHT.map((it) => (
                <li className="m4-item" key={it.text}>
                  <M4Icon name={it.icon} />
                  <span>{tr(it.text)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Блок 5 — «Что входит» (иконки, разделитель и декор запечены в фон) ── */}
      <section className="m5">
        <div className="m5-bg" aria-hidden="true">
          <Image
            className="m5-bg-d"
            src="/images/backgrounds/mentorship-block5.jpg"
            alt=""
            fill
            sizes="100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
          <Image
            className="m5-bg-m"
            src="/images/backgrounds/mentorship-block5-mobile.png"
            alt=""
            fill
            sizes="100vw"
            quality={95}
            style={{ objectFit: 'cover' }}
          />
        </div>

        <h2 className="m5-title">{tr('mentor_b5_title')}</h2>
        <ul className="m5-list">
          <li className="m5-item">{tr('mentor_b5_i1')}</li>
          <li className="m5-item">{tr('mentor_b5_i2')}</li>
          <li className="m5-item">{tr('mentor_b5_i3')}</li>
          <li className="m5-item">{tr('mentor_b5_i4')}</li>
          <li className="m5-item">{tr('mentor_b5_i5')}</li>
          <li className="m5-item">{tr('mentor_b5_i6')}</li>
        </ul>
      </section>

      {/* ── Блок 6 — «Почему этот формат существует» (сплит: текст слева, фото справа) ── */}
      <section className="m6">
        <div className="m6-bg" aria-hidden="true">
          <Image
            className="m6-bg-d"
            src="/images/backgrounds/mentorship-block6.jpg"
            alt=""
            fill
            sizes="100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
          <Image
            className="m6-bg-m"
            src="/images/backgrounds/mentorship-block6-mobile.jpg"
            alt=""
            fill
            sizes="100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div className="m6-panel">
          <h2 className="m6-title">
            <span>{tr('mentor_b6_title_1')}</span>
            <span>{tr('mentor_b6_title_2')}</span>
          </h2>
          <p className="m6-intro">{tr('mentor_b6_intro')}</p>
          <div className="m6-body">
            <p>{tr('mentor_b6_p1')}</p>
            <p>{tr('mentor_b6_p2')}</p>
          </div>
          <button
            type="button"
            className="m6-btn"
            onClick={() => setLeadOpen(true)}
          >
            {tr('mentor_hero_btn')}
          </button>
        </div>
      </section>

      {/* ── Блок 7 — «Авторские ретриты» (сплит: текст слева, кристалл справа) ── */}
      <section className="m7">
        <div className="m7-bg" aria-hidden="true">
          <Image
            className="m7-bg-d"
            src="/images/backgrounds/mentorship-block7.jpg"
            alt=""
            fill
            sizes="100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
          <Image
            className="m7-bg-m"
            src="/images/backgrounds/mentorship-block7-mobile-v4.png"
            alt=""
            fill
            sizes="100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div className="m7-panel">
          <h2 className="m7-title">{tr('mentor_b7_title')}</h2>
          <span className="m7-divider" aria-hidden="true" />
          <p className="m7-sub">{tr('mentor_b7_sub')}</p>
          <div className="m7-body">
            <p>{tr('mentor_b7_p1')}</p>
            <p>{tr('mentor_b7_p2')}</p>
            <p>{tr('mentor_b7_p3')}</p>
          </div>
        </div>
      </section>

      {/* ── Блок 8 — «Существует три направления» (карты/иконки/разделители в фоне) ── */}
      <section className="m8">
        <div className="m8-bg" aria-hidden="true">
          <Image
            className="m8-bg-d"
            src="/images/backgrounds/mentorship-block8.jpg"
            alt=""
            fill
            sizes="100vw"
            quality={75}
            style={{ objectFit: 'cover' }}
          />
          <Image
            className="m8-bg-m"
            src="/images/backgrounds/mentorship-block8-mobile-v3.webp"
            alt=""
            fill
            sizes="100vw"
            quality={100}
            unoptimized  /* AVIF-энкодер dev-сервера висел на PNG-версии; v3 — WebP q90 (963 → 86 КБ, 14.11.2026), отдаётся как есть */
            style={{ objectFit: 'cover' }}
          />
        </div>

        <h2 className="m8-title">
          {(() => {
            const t = tr('mentor_b8_title');
            const sp = t.indexOf(' ');
            return sp === -1 ? (
              t
            ) : (
              <>
                <span>{t.slice(0, sp)}</span> <span>{t.slice(sp + 1)}</span>
              </>
            );
          })()}
        </h2>
        <div className="m8-cards">
          {B8_CARDS.map((c) => (
            <div className="m8-card" key={c.title}>
              <h3 className="m8-card-title">{tr(c.title)}</h3>
              <span className="m8-card-div" aria-hidden="true" />
              <div className="m8-card-body">
                {c.body.map((p) => (
                  <p key={p}>{tr(p)}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Блок 9 — «Ближайший ретрит» (текст слева, коллаж фото справа) ── */}
      <section className="m9" id="retreat">
        <div className="m9-panel">
          <p className="m9-overline">{tr('mentor_b9_overline')}</p>
          <h2 className="m9-title">
            <span>{tr('mentor_b9_title_1')}</span>
            <span>{tr('mentor_b9_title_2')}</span>
          </h2>
          <p className="m9-date">
            <span className="m9-dot" aria-hidden="true" />
            {tr('mentor_b9_date')}
          </p>
          <div className="m9-status">
            <p className="m9-status-line">
              {tr('mentor_b9_status_label')} <b>Sold Out</b>
            </p>
            <p className="m9-status-note">{tr('mentor_b9_status_note')}</p>
          </div>
          <p className="m9-cta-q">{tr('mentor_b9_cta_q')}</p>
          <p className="m9-cta-note">
            <span className="m9-cta-note-lead">
              {tr('mentor_b9_cta_1')}
              <br />
            </span>
            {tr('mentor_b9_cta_2')}
          </p>
          <button
            type="button"
            className="m9-btn"
            onClick={() => setLeadOpen(true)}
          >
            {tr('mentor_hero_btn')}
          </button>
        </div>

        {/* Коллаж фото ретрита — отдельные изображения (чёткие на любом DPR),
            без запечённого фона и без белой рамки. Десктоп — наклонный разброс
            справа (позиции по исходному шаблону); мобайл — сетка под текстом. */}
        <div className="m9-collage">
          {RETREAT_PHOTOS.map((f, i) => (
            <div className={`m9-photo m9-photo--${i + 1}`} key={f}>
              <Image
                src={`/images/mentorship/retreat/${f}`}
                alt=""
                fill
                sizes="(max-width: 1023px) 46vw, 18vw"
                quality={90}
                style={{ objectFit: 'cover' }}
              />
            </div>
          ))}
        </div>
      </section>

      <Footer onApply={() => setLeadOpen(true)} />

      <LeadFormModal
        open={leadOpen}
        onClose={() => setLeadOpen(false)}
        source="mentorship"
      />
    </main>
  );
}
