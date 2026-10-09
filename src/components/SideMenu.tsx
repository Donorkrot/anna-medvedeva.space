'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { useTranslation } from '@/components/LanguageProvider';
import { localizePath } from '@/lib/i18n';
import type { TranslationKey } from '@/lib/translations';

interface SideMenuProps {
  open: boolean;
  onClose: () => void;
}

/** Значок раздела — рисуется слева в карточке пункта (см. SectionIcon). */
type IconName = 'home' | 'method' | 'about' | 'academy' | 'consult' | 'stage' | 'mentor' | 'shop';

/** `accent` — пункт в тёмной «фирменной» подаче, как кнопка AI-ассистента в
 *  шапке (по просьбе заказчика 01.10.2026 так выделен «Магазин»). */
const PAGE_ITEMS: { key: TranslationKey; href: string; icon: IconName; accent?: boolean }[] = [
  { key: 'menu_home',          href: '/',                    icon: 'home' },
  { key: 'menu_method',        href: '/reality-dna-method',  icon: 'method' },
  { key: 's7_btn2',            href: '/about',               icon: 'about' },
  { key: 'menu_academy',       href: '/academy',             icon: 'academy' },
  { key: 'menu_consultations', href: '/consultation',        icon: 'consult' },
  { key: 'menu_first_stage',   href: '/first-stage',         icon: 'stage' },
  { key: 'menu_mentorship',    href: '/mentorship',          icon: 'mentor' },
  { key: 'menu_shop',          href: '/shop',                icon: 'shop', accent: true },
];

const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/medvedieva.anna',
  youtube:   'https://www.youtube.com/@medvedievaanna',
  telegram:  'https://t.me/wayofsoulanna',
} as const;

/** Линейный значок раздела — та же манера, что у значков площадок на /links:
 *  24×24, обводка currentColor 1.5, без заливок. */
function SectionIcon({ name }: { name: IconName }) {
  const s = {
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  return (
    <span className="sidemenu-link__icon" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        {name === 'home' && (
          <path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.5Z" {...s} />
        )}
        {name === 'method' && (
          <>
            <path d="M8.5 3c0 4.5 7 5.3 7 9s-7 4.5-7 9" {...s} />
            <path d="M15.5 3c0 4.5-7 5.3-7 9s7 4.5 7 9" {...s} />
            <path d="M9.4 7.5h5.2M8.7 12h6.6M9.4 16.5h5.2" {...s} />
          </>
        )}
        {name === 'about' && (
          <>
            <circle cx="12" cy="8.5" r="3.6" {...s} />
            <path d="M5 20c.7-3.6 3.5-5.6 7-5.6s6.3 2 7 5.6" {...s} />
          </>
        )}
        {name === 'academy' && (
          <>
            <path d="M3 9.5 12 4l9 5.5" {...s} />
            <path d="M5.5 20V11M10 20V11M14 20V11M18.5 20V11" {...s} />
            <path d="M3.5 20h17" {...s} />
          </>
        )}
        {name === 'consult' && (
          <path d="M20 13.5a2.5 2.5 0 0 1-2.5 2.5H9l-4 3.2V7.5A2.5 2.5 0 0 1 7.5 5h10A2.5 2.5 0 0 1 20 7.5v6Z" {...s} />
        )}
        {name === 'stage' && (
          <>
            <path d="M3.5 19.5h4.2v-4.3h4.3v-4.3h4.3V6.5h4.2" {...s} />
            <path d="M17.5 4.2 20.5 6.5l-3 2.3" {...s} />
          </>
        )}
        {name === 'mentor' && (
          <path d="M12 3.4l2 5.9 5.9 2-5.9 2-2 5.9-2-5.9-5.9-2 5.9-2 2-5.9Z" {...s} />
        )}
        {name === 'shop' && (
          <>
            <path d="M5.8 8h12.4l-.9 11a1.6 1.6 0 0 1-1.6 1.5H8.3A1.6 1.6 0 0 1 6.7 19l-.9-11Z" {...s} />
            <path d="M9.2 10.2V7.4a2.8 2.8 0 0 1 5.6 0v2.8" {...s} />
          </>
        )}
      </svg>
    </span>
  );
}

/** Стрелка «→»: все пункты меню ведут на страницы сайта, внешних здесь нет. */
function Arrow() {
  return (
    <svg className="sidemenu-link__arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 8h9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M9 4.5L12.5 8 9 11.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SideMenu({ open, onClose }: SideMenuProps) {
  const { tr, lang } = useTranslation();

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // Lock scroll. Заодно помечаем body классом: по нему CSS прячет кнопку
  // AI-чата — она висит поверх панели в правом нижнем углу, где у меню
  // соцсети, и выглядит как часть меню.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    document.body.classList.toggle('sidemenu-open', open);
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('sidemenu-open');
    };
  }, [open]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`sidemenu-overlay${open ? ' open' : ''}`}
        onClick={onClose}
      />

      {/* Panel — светлая, в визуальном языке /links: фон-узор под вуалью,
          кнопки-карточки со значком раздела и стрелкой. */}
      <aside className={`sidemenu-panel${open ? ' open' : ''}`}>

        {/* Фон отдельным слоем: так его можно размыть, не размывая текст */}
        <div className="sidemenu-bg" aria-hidden="true" />

        {/* Close button */}
        <button className="sidemenu-close" onClick={onClose} aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
            <line x1="2" y1="2" x2="18" y2="18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            <line x1="18" y1="2" x2="2" y2="18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
        </button>

        <div className="sidemenu-inner">

          {/* Название (логотип-картинка убран) */}
          <div className="sidemenu-logo">
            <span className="sidemenu-logo-text">REALITY DNA</span>
          </div>

          {/* Nav links */}
          <nav className="sidemenu-nav">
            <ul className="sidemenu-list">
              {PAGE_ITEMS.map(item => (
                <li key={item.key}>
                  <Link
                    href={localizePath(item.href, lang)}
                    className={item.accent ? 'sidemenu-link sidemenu-link--accent' : 'sidemenu-link'}
                    onClick={onClose}
                  >
                    <SectionIcon name={item.icon} />
                    <span className="sidemenu-link__text">{tr(item.key)}</span>
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social icons */}
          <div className="sidemenu-socials">
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="sidemenu-social" aria-label="Instagram">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer" className="sidemenu-social" aria-label="YouTube">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="5" width="20" height="14" rx="4"/>
                <polygon points="10,8.5 16,12 10,15.5" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            <a href={SOCIAL_LINKS.telegram} target="_blank" rel="noopener noreferrer" className="sidemenu-social" aria-label="Telegram">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 3L2 10.5l7 2.5M22 3L9.5 13m0 0v7l3.5-3.5M9.5 13L16 18l6-15"/>
              </svg>
            </a>
          </div>

        </div>
      </aside>
    </>
  );
}
