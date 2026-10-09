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
}

export default function FAQSection({ items: customItems, noImage, className, bgSrc }: FAQSectionProps = {}) {
  const { tr, lang } = useTranslation();
  const [openIdx, setOpenIdx] = useState<number | null>(null);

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
            sizes="100vw"
            quality={90}
            style={{ objectFit: 'cover', objectPosition: 'right top' }}
          />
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

      </div>
    </section>
  );
}
