'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from '@/components/LanguageProvider';
import { localizePath } from '@/lib/i18n';
import type { TranslationKey } from '@/lib/translations';

/**
 * /links — навигационная страница в духе «таплинка»: один экран со списком
 * кнопок на все разделы сайта и внешние ресурсы. Используется как ссылка в
 * профиле соцсетей, поэтому свёрстана mobile-first: колонка кнопок во всю
 * ширину, на десктопе — та же колонка, центрированная и ограниченная 520px.
 *
 * Вёрстка здесь НЕ по схеме «запечённый фон + оверлей в %»: фонов-картинок
 * нет, всё резиновое (flex + clamp), поэтому список одинаково корректен на
 * 320, 375, 430 и на десктопе без vw-пересчёта под базу 375.
 *
 * Юридические страницы (/privacy, /offer) намеренно не выводятся — они
 * доступны из футера сайта.
 */

type Item = {
  key: TranslationKey;
  /** Внутренний путь (локализуется) — взаимоисключающе с `url`. */
  href?: string;
  /** Внешняя ссылка — открывается в новой вкладке. */
  url?: string;
};

/** Книга и аудиокнига — главный бесплатный вход в метод. */
const BOOK: Item[] = [
  { key: 'links_book_read', url: 'https://drive.google.com/drive/folders/1V5KF6JG-TGjbRFOk_Y0n7wxdmd0SG49V' },
  { key: 'links_book_listen', url: 'https://t.me/+VvkBk9x7J6cxNWQ6' },
];

/** Разделы сайта (без /privacy и /offer — они живут в футере).
 *  Порядок задан заказчиком — не пересортировывать. */
const SITE_PAGES: Item[] = [
  { key: 'links_academy', href: '/academy' },
  { key: 'links_first_stage', href: '/first-stage' },
  { key: 'links_about', href: '/about' },
  { key: 'links_method', href: '/reality-dna-method' },
  { key: 'links_mentorship', href: '/mentorship' },
  { key: 'links_consultation', href: '/consultation' },
  { key: 'links_home', href: '/' },
];

/** Внешние площадки: YouTube, магазин записей, Telegram-сообщества. */
const COMMUNITY: Item[] = [
  { key: 'links_youtube', url: 'https://www.youtube.com/playlist?list=PLUN2ypslFjMYiVH537Q-jvibMh7f2mckE' },
  { key: 'links_store', url: 'https://anna-medvedeva.store' },
  { key: 'links_tg_one', url: 'https://t.me/+317LqWEcuXw3MzIy' },
  { key: 'links_tg_transition', url: 'https://t.me/+Kjmb9UNDaNtmODAy' },
];

const SOCIALS = {
  instagram: 'https://instagram.com/medvedieva.anna',
  youtube: 'https://www.youtube.com/@medvedievaanna',
  telegram: 'https://t.me/wayofsoulanna',
} as const;

/** Стрелка в кнопке: «↗» для внешних ссылок, «→» для внутренних. */
function Arrow({ external }: { external: boolean }) {
  return (
    <svg className="tl-btn__arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {external ? (
        <>
          <path d="M5.5 10.5L10.5 5.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M6.2 5.5h4.3v4.3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <path d="M3.5 8h9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M9 4.5L12.5 8 9 11.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}

export default function LinksPage() {
  const { tr, lang } = useTranslation();

  const renderGroup = (titleKey: TranslationKey, items: Item[]) => (
    <section className="tl-group">
      <h2 className="tl-group__title">{tr(titleKey)}</h2>
      <ul className="tl-list">
        {items.map((item) => (
          <li key={item.key}>
            {item.url ? (
              <a className="tl-btn" href={item.url} target="_blank" rel="noopener noreferrer">
                <span className="tl-btn__text">{tr(item.key)}</span>
                <Arrow external />
              </a>
            ) : (
              <Link className="tl-btn" href={localizePath(item.href as string, lang)}>
                <span className="tl-btn__text">{tr(item.key)}</span>
                <Arrow external={false} />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <main className="tl">
      <div className="tl-inner">
        <header className="tl-head">
          <div className="tl-avatar">
            <Image
              src="/images/content/anna-avatar-v3.jpg"
              alt="Анна Медведева"
              fill
              sizes="128px"
              quality={95}
              priority
              style={{ objectFit: 'cover' }}
            />
          </div>
          <h1 className="tl-title">
            <span>{tr('links_title_1')}</span>
            <span>{tr('links_title_2')}</span>
          </h1>
        </header>

        {renderGroup('links_group_book', BOOK)}
        {renderGroup('links_group_site', SITE_PAGES)}
        {renderGroup('links_group_more', COMMUNITY)}

        <nav className="tl-socials" aria-label={tr('links_socials')}>
          <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer" className="tl-social" aria-label="Instagram">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href={SOCIALS.youtube} target="_blank" rel="noopener noreferrer" className="tl-social" aria-label="YouTube">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <rect x="2" y="5" width="20" height="14" rx="4" />
              <polygon points="10,8.5 16,12 10,15.5" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href={SOCIALS.telegram} target="_blank" rel="noopener noreferrer" className="tl-social" aria-label="Telegram">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M22 3L2 10.5l7 2.5M22 3L9.5 13m0 0v7l3.5-3.5M9.5 13L16 18l6-15" />
            </svg>
          </a>
        </nav>

        <footer className="tl-legal">
          <p className="tl-copy">© {new Date().getFullYear()} Reality DNA</p>
          <p className="tl-legal__entity">{tr('links_legal_entity')}</p>
          <p className="tl-legal__code">{tr('links_legal_code')}</p>
        </footer>
      </div>
    </main>
  );
}
