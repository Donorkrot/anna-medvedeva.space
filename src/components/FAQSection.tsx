'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from '@/components/LanguageProvider';
import { localizePath } from '@/lib/i18n';
import type { Lang } from '@/lib/translations';

const TG_HREF = 'https://t.me/medvedieva_anna';

/** Ответы поддерживают markdown-ссылки `[текст](url)`.
 *  Внутренние (начинаются с «/») открываются в той же вкладке и получают
 *  префикс локали; внешние — в новой. */
function renderAnswer(text: string, lang: Lang) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) {
      const href = m[2];
      if (href.startsWith('/')) {
        return (
          <Link key={i} href={localizePath(href, lang)} className="faq-item__link">{m[1]}</Link>
        );
      }
      return <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="faq-item__link">{m[1]}</a>;
    }
    return part;
  });
}

interface FAQItem { q: string; a: string; }

interface FAQSectionProps {
  items?: FAQItem[];
  noImage?: boolean;
  className?: string;
  /** Свой фон секции. По умолчанию — тёмный фон сайта; /shop передаёт светлый
   *  (Figma 871:1056), к нему в паре идёт className="faq-light". */
  bgSrc?: string;
  /** Свой кадр для телефона (≤767 портрет, «Метод» — макет 201:2966);
   *  без него на телефоне — общий кадр по правилам страницы. */
  bgSrcMobile?: string;
  /** Какой вопрос раскрыт при загрузке (на главной — первый, как в макете). */
  defaultOpen?: number;
  /** Ссылка «Не нашли ответ? Напишите Анне в Telegram» под списком (главная). */
  contactLink?: boolean;
}

export default function FAQSection({ items: customItems, noImage, className, bgSrc, bgSrcMobile, defaultOpen, contactLink }: FAQSectionProps = {}) {
  const { tr, lang } = useTranslation();
  const [openIdx, setOpenIdx] = useState<number | null>(defaultOpen ?? null);

  const items: FAQItem[] = customItems ?? [
    { q: tr('faq_q1'), a: tr('faq_a1') },
    { q: tr('faq_q2'), a: tr('faq_a2') },
    { q: tr('faq_q3'), a: tr('faq_a3') },
    { q: tr('faq_q4'), a: tr('faq_a4') },
    { q: tr('faq_q5'), a: tr('faq_a5') },
    { q: tr('faq_q6'), a: tr('faq_a6') },
    { q: tr('faq_q7'), a: tr('faq_a7') },
    { q: tr('faq_q8'), a: tr('faq_a8') },
  ];

  return (
    <section id="s-faq" className={`faq-section${className ? ` ${className}` : ''}`}>
      {!noImage && (
        <div className="faq-bg" aria-hidden="true">
          <Image
            src={bgSrc ?? '/images/backgrounds/bg-faq-desktop.png'}
            alt=""
            fill
            sizes={bgSrcMobile ? '(max-width: 767px) and (orientation: portrait) 1px, 100vw' : '100vw'}
            quality={75}
            className={bgSrcMobile ? 'faq-bg-d' : undefined}
            style={{ objectFit: 'cover', objectPosition: 'right top' }}
          />
          {bgSrcMobile && (
            <Image
              src={bgSrcMobile}
              alt=""
              fill
              sizes="(max-width: 767px) and (orientation: portrait) 100vw, 1px"
              quality={75}
              className="faq-bg-m"
              style={{ objectFit: 'cover', objectPosition: 'center top' }}
            />
          )}
        </div>
      )}
      <div className="faq-inner">

        <h2 className="faq-title">FAQ</h2>

        <div className="faq-list">
          {items.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={i} className={`faq-item${isOpen ? ' faq-item--open' : ''}`}>
                <button
                  className="faq-item__btn"
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-item__q">{item.q}</span>
                  <span className="faq-item__icon" aria-hidden="true" />
                </button>
                <div className="faq-item__body">
                  <div className="faq-item__body-inner">
                    <p className="faq-item__a">{renderAnswer(item.a, lang)}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {contactLink && (
          <a href={TG_HREF} target="_blank" rel="noopener noreferrer" className="faq-contact">
            {tr('faq_contact_tg')}
          </a>
        )}

      </div>
    </section>
  );
}
