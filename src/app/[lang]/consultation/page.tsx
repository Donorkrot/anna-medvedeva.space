'use client';
import { useState } from 'react';
import Image from "next/image";
import { useTranslation } from '@/components/LanguageProvider';
import type { TranslationKey } from '@/lib/translations';
import Footer from '@/components/Footer';
import LeadFormModal from '@/components/LeadFormModal';
import Breadcrumbs from '@/components/Breadcrumbs';
import { ConsultationServiceJsonLd } from '@/components/JsonLd';
import FAQSection from '@/components/FAQSection';

const ASSET_VERSION = 'r-' + 'a8f3d2e9b';
const v = (p: string) => `${p}?v=${ASSET_VERSION}`;

function consultPath(type: 'desk' | 'mob', section: number, lang: string): string {
  const base = type === 'desk' ? '/images/backgrounds/consultation' : '/images/mobile/consultation';
  const langDir = lang === 'ru' ? '' : `/${lang}`;
  return v(`${base}${langDir}/c${section}.jpg`);
}

const DESKTOP_RATIOS = ['1440 / 700', '1440 / 963', '1440 / 732'];
// Fallback mobile aspect ratios (RU baseline). Mobile CSS overrides .consult-section
// to `aspect-ratio: auto`, so the section actually takes the image's natural height;
// these values are only used during SSR before the media query kicks in.
const MOBILE_RATIOS  = ['375 / 827', '375 / 2184', '375 / 929'];
const DESKTOP_BGS    = ['#1a0d05', '#1a0d05', '#1a0d05'];

export default function ConsultationPage() {
  const { lang, tr } = useTranslation();
  const [leadOpen, setLeadOpen] = useState(false);
  const [leadSource, setLeadSource] = useState('');
  const [leadTopic, setLeadTopic] = useState('');
  const openLead = (src: string, topic: string) => { setLeadSource(src); setLeadTopic(topic); setLeadOpen(true); };
  // Название + цена консультации по номеру карточки (для подстановки в форму).
  const cardTopic = (k: number) => `${tr(`c2_card${k}_title` as TranslationKey)} — ${tr(`c2_card${k}_price` as TranslationKey)}`;

  return (
    // `data-lang` lets CSS target language-specific button positions for c2
    // (exports have slightly different vertical alignment per language).
    <main data-lang={lang} className="consult-pg">
      <ConsultationServiceJsonLd lang={lang} />
      <Breadcrumbs
        lang={lang}
        items={[
          { name: 'Главная', path: '/' },
          { name: 'Консультация', path: '/consultation' },
        ]}
      />
      {[1, 2, 3].map((n, i) => (
        <section
          key={`c${n}`}
          className={`consult-section consult-section--c${n}`}
          style={{ aspectRatio: DESKTOP_RATIOS[i], background: DESKTOP_BGS[i] }}
        >
          {/* Desktop bg:
              c1 — чистые ассеты из Figma (copper + фото отдельно)
              c2 — чистый фон без карточек (ниже HTML 3 карточки)
              c3 — старый bake-in (пока) */}
          {n === 1 ? (
            <>
              <div className="c1-d-bg desktop-only">
                <Image
                  src={v("/images/backgrounds/consultation/c1-bg.jpg")}
                  alt=""
                  fill
                  sizes="(min-width: 769px) 100vw, (orientation: landscape) 100vw, 1px"
                  style={{ objectFit: 'cover', objectPosition: 'center center' }}
                  quality={75}
                  priority
                />
              </div>
              <div className="c1-d-photo desktop-only">
                <Image
                  src={v("/images/backgrounds/consultation/c1-photo.jpg")}
                  alt={tr('a11y_anna_alt')}
                  fill
                  sizes="(min-width: 769px) 37vw, (orientation: landscape) 37vw, 1px"
                  style={{ objectFit: 'cover', objectPosition: 'center bottom' }}
                  quality={75}
                />
              </div>
            </>
          ) : n === 2 ? (
            <div className="c2-d-bg desktop-only">
              <Image
                src="/images/backgrounds/consultation/c2-bg.jpg"
                alt=""
                fill
                sizes="100vw"
                style={{ objectFit: 'cover', objectPosition: 'center center' }}
                quality={75}
              />
            </div>
          ) : n === 3 ? (
            <>
              <div className="c3-d-bg desktop-only">
                <Image
                  src="/images/backgrounds/consultation/c3-bg.jpg"
                  alt=""
                  fill
                  sizes="100vw"
                  style={{ objectFit: 'cover', objectPosition: 'center bottom' }}
                  quality={75}
                />
              </div>
              <div className="c3-d-photo desktop-only">
                <Image
                  src="/images/backgrounds/consultation/c3-photo.jpg"
                  alt={tr('a11y_anna_alt')}
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  style={{ objectFit: 'cover', objectPosition: 'center bottom' }}
                  quality={75}
                />
              </div>
            </>
          ) : (
            <div className="s10-bg desktop-only">
              <Image
                src={consultPath('desk', n, lang)}
                alt=""
                fill
                sizes="100vw"
                style={{ objectFit: 'cover', objectPosition: 'center center' }}
                quality={90}
                {...(i === 0 ? { priority: true } : {})}
              />
            </div>
          )}
          {/* Mobile bg:
              c1 — чистые ассеты (copper top + фото снизу), HTML текст
              c2/c3 — старый baked image (пока) */}
          {n === 1 ? (
            <>
              <div className="c1-m-bg mobile-only">
                <Image
                  src={v("/images/backgrounds/consultation/c1-bg.jpg")}
                  alt=""
                  fill
                  sizes="(max-width: 768px) and (orientation: portrait) 100vw, 1px"
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                  quality={95}
                  priority
                />
              </div>
              <div className="c1-m-photo mobile-only">
                <Image
                  src={v("/images/backgrounds/consultation/c1-photo.jpg")}
                  alt={tr('a11y_anna_alt')}
                  fill
                  sizes="(max-width: 768px) and (orientation: portrait) 100vw, 1px"
                  style={{ objectFit: 'cover', objectPosition: 'center bottom' }}
                  quality={95}
                  priority
                />
              </div>
            </>
          ) : (
            <div className="s10-bg mobile-only">
              <Image
                src={consultPath('mob', n, lang)}
                alt=""
                fill
                sizes="100vw"
                style={{ objectFit: 'cover', objectPosition: 'center top' }}
                quality={90}
                {...(i === 0 ? { priority: true } : {})}
              />
            </div>
          )}

          {/* c1 desktop — HTML текст селектируемый, координаты Figma 1:1319. */}
          {n === 1 && (
            <div className="c1-text desktop-only">
              <h1 className="c1-title">{tr('c1_title')}</h1>
              <p className="c1-body">{tr('c1_body')}</p>
            </div>
          )}

          {/* c1 mobile — HTML текст по Figma 1:1192 (375×827). */}
          {n === 1 && (
            <div className="c1-m-text mobile-only">
              {/* Один h1 на страницу: семантический h1 — в desktop-блоке
                  (c1-title). Мобильный визуальный заголовок — <p> с тем же
                  классом, чтобы не плодить второй h1 в DOM. */}
              <p className="c1-m-title">{tr('c1_title')}</p>
              <p className="c1-m-body">{tr('c1_body')}</p>
            </div>
          )}

          {/* c2 desktop — 3 HTML карточки (селектируемый текст), позиции
              и размеры из Figma node 1:1323. Mobile продолжает использовать
              запечённое изображение + cons-hit overlay. */}
          {n === 2 && (
            <>
              <div className="c2-d-cards">
                {[1, 2, 3].map((k) => {
                  const titleKey = `c2_card${k}_title` as TranslationKey;
                  const bodyKey = `c2_card${k}_body` as TranslationKey;
                  const priceKey = `c2_card${k}_price` as TranslationKey;
                  const descKey = `c2_card${k}_desc` as TranslationKey;
                  // Платёжные ссылки WayForPay по каждой карточке.
                  const payHrefs: Record<number, string> = {
                    1: 'https://secure.wayforpay.com/button/b37e9508b6987',
                    2: 'https://secure.wayforpay.com/button/bfb1bc2d0ff4a',
                    3: 'https://secure.wayforpay.com/button/be98247d8ff2f',
                  };
                  const payHref = payHrefs[k];
                  return (
                    <article key={`c2-card-${k}`} className={`c2-card c2-card--${k}`}>
                      {/* Заменяем первый пробел на \n, чтобы заголовок
                          гарантированно шёл в 2 строки (как в Figma). */}
                      <h3 className="c2-card-title">{tr(titleKey).replace(' ', '\n')}</h3>
                      <div className="c2-line" aria-hidden="true" />
                      <p className="c2-card-body">{tr(bodyKey)}</p>
                      <div className="c2-line" aria-hidden="true" />
                      <div className="c2-row c2-row-price">
                        <span className="c2-row-label">{tr('c2_cost_label')}</span>
                        <span className="c2-price">{tr(priceKey)}</span>
                      </div>
                      <div className="c2-buttons">
                        <a href={payHref} target="_blank" rel="noopener noreferrer" className="c2-btn c2-btn-primary">{tr('consult_pay')}</a>
                        <button type="button" className="c2-btn c2-btn-secondary" onClick={() => openLead(`consultation-card-${k}`, cardTopic(k))}>{tr('consult_support')}</button>
                      </div>
                      <div className="c2-row">
                        <span className="c2-row-label">{tr('c2_duration_label')}</span>
                        <span className="c2-row-val">{tr('c2_duration_val')}</span>
                      </div>
                      <div className="c2-line" aria-hidden="true" />
                      <p className="c2-card-desc">{tr(descKey)}</p>
                      <ul className="c2-feelings">
                        <li className="c2-feelings-h">{tr('c2_feelings_header')}</li>
                        <li>{tr('c2_feelings_emo')}</li>
                        <li>{tr('c2_feelings_body')}</li>
                        <li>{tr('c2_feelings_perception')}</li>
                        <li className="c2-feelings-f">{tr('c2_feelings_footer')}</li>
                      </ul>
                    </article>
                  );
                })}
              </div>
              {/* Mobile only — старая раскладка с baked image + hit overlays */}
              <a href="https://t.me/medvedieva_anna" target="_blank" rel="noopener noreferrer" aria-label={tr('consult_pay')}     className="cons-hit cons-pay cons-col-1 mobile-only" />
              <button type="button" aria-label={tr('consult_support')} className="cons-hit cons-support cons-col-1 mobile-only" onClick={() => openLead('consultation-card-1', cardTopic(1))} />
              <a href="https://t.me/medvedieva_anna" target="_blank" rel="noopener noreferrer" aria-label={tr('consult_pay')}     className="cons-hit cons-pay cons-col-2 mobile-only" />
              <button type="button" aria-label={tr('consult_support')} className="cons-hit cons-support cons-col-2 mobile-only" onClick={() => openLead('consultation-card-2', cardTopic(2))} />
              <a href="https://t.me/medvedieva_anna" target="_blank" rel="noopener noreferrer" aria-label={tr('consult_pay')}     className="cons-hit cons-pay cons-col-3 mobile-only" />
              <button type="button" aria-label={tr('consult_support')} className="cons-hit cons-support cons-col-3 mobile-only" onClick={() => openLead('consultation-card-3', cardTopic(3))} />
            </>
          )}

          {/* c3 — HTML текст селектируемый, координаты из Figma node 1:1384. */}
          {n === 3 && (
            <div className="c3-text desktop-only">
              <h2 className="c3-title">{tr('c3_title')}</h2>
              <ul className="c3-bullets">
                <li>{tr('c3_bullet_1')}</li>
                <li>{tr('c3_bullet_2')}</li>
                <li>{tr('c3_bullet_3')}</li>
              </ul>
              <div className="c3-notes">
                <p>
                  {tr('c3_note_1_l1')}<br />
                  {tr('c3_note_1_l2')}
                </p>
                <p>
                  {tr('c3_note_2_l1')}<br />
                  {tr('c3_note_2_l2')}
                </p>
              </div>
            </div>
          )}
        </section>
      ))}
      <FAQSection
        noImage
        className="faq-section--black"
        items={[
          { q: tr('cons_faq_q1'), a: tr('cons_faq_a1') },
          { q: tr('cons_faq_q2'), a: tr('cons_faq_a2') },
          { q: tr('cons_faq_q3'), a: tr('cons_faq_a3') },
          { q: tr('cons_faq_q4'), a: tr('cons_faq_a4') },
          { q: tr('cons_faq_q5'), a: tr('cons_faq_a5') },
          { q: tr('cons_faq_q6'), a: tr('cons_faq_a6') },
          { q: tr('cons_faq_q7'), a: tr('cons_faq_a7') },
          { q: tr('cons_faq_q8'), a: tr('cons_faq_a8') },
          { q: tr('cons_faq_q9'), a: tr('cons_faq_a9') },
        ]}
      />
      <LeadFormModal open={leadOpen} onClose={() => setLeadOpen(false)} source={leadSource} topic={leadTopic} />
      <Footer />
    </main>
  );
}
