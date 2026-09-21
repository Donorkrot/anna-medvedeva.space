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
 * Иерархия (иначе 13 одинаковых карточек читаются как реестр):
 *   1. книга — акцентная карточка с двумя действиями (читать / слушать);
 *   2. обычные карточки разделов со значком площадки;
 *   3. тёмная кнопка связи перед соцсетями.
 *
 * Юридические страницы (/privacy, /offer) намеренно не выводятся — они
 * доступны из футера сайта.
 */

/** Площадка, куда ведёт ссылка: её значок рисуется слева в карточке. */
type IconName = 'drive' | 'telegram' | 'youtube' | 'store' | 'site';

type Item = {
  key: TranslationKey;
  /** Внутренний путь (локализуется) — взаимоисключающе с `url`. */
  href?: string;
  /** Внешняя ссылка — открывается в новой вкладке. */
  url?: string;
  icon: IconName;
};

const BOOK_URL = 'https://drive.google.com/drive/folders/1V5KF6JG-TGjbRFOk_Y0n7wxdmd0SG49V';
const AUDIOBOOK_URL = 'https://t.me/+VvkBk9x7J6cxNWQ6';
const WRITE_URL = 'https://t.me/medvedieva_anna';

/** Платное — магазин записей курсов и расстановок плюс личная работа. */
const PAID: Item[] = [
  { key: 'links_store', url: 'https://anna-medvedeva.store', icon: 'store' },
  { key: 'links_consultation', href: '/consultation', icon: 'site' },
  { key: 'links_mentorship', href: '/mentorship', icon: 'site' },
];

/** Разделы сайта (без /privacy и /offer — они живут в футере).
 *  Порядок задан заказчиком — не пересортировывать. */
const SITE_PAGES: Item[] = [
  { key: 'links_academy', href: '/academy', icon: 'site' },
  { key: 'links_first_stage', href: '/first-stage', icon: 'site' },
  { key: 'links_method', href: '/reality-dna-method', icon: 'site' },
];

/** Бесплатные продукты помимо книги — идут в той же секции, под её карточкой. */
const FREE: Item[] = [
  { key: 'links_tg_one', url: 'https://t.me/+317LqWEcuXw3MzIy', icon: 'telegram' },
  { key: 'links_tg_transition', url: 'https://t.me/+Kjmb9UNDaNtmODAy', icon: 'telegram' },
];

/** Внешние площадки: YouTube-плейлист с разборами. */
const COMMUNITY: Item[] = [
  { key: 'links_youtube', url: 'https://www.youtube.com/playlist?list=PLUN2ypslFjMYiVH537Q-jvibMh7f2mckE', icon: 'youtube' },
];

const SOCIALS = {
  instagram: 'https://instagram.com/medvedieva.anna',
  youtube: 'https://www.youtube.com/@medvedievaanna',
  telegram: 'https://t.me/wayofsoulanna',
} as const;

/** Значок площадки — подсказывает, уведёт ссылка со страницы или нет. */
function PlatformIcon({ name }: { name: IconName }) {
  const stroke = {
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  return (
    <span className="tl-btn__icon" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        {name === 'drive' && (
          <>
            <path d="M4.5 5.5A1.5 1.5 0 0 1 6 4h8.5L19.5 9v9.5A1.5 1.5 0 0 1 18 20H6a1.5 1.5 0 0 1-1.5-1.5v-13Z" {...stroke} />
            <path d="M14 4v5h5M8 12.5h7M8 16h5" {...stroke} />
          </>
        )}
        {name === 'telegram' && (
          <path d="M21.5 4.5 2.8 11.2l5.6 1.9M21.5 4.5 9.4 13.6m0 0 .4 5.6 3-3.2M9.4 13.6l6 4.5 6.1-13.6" {...stroke} />
        )}
        {name === 'youtube' && (
          <>
            <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" {...stroke} />
            <path d="M10.2 9.4 15 12l-4.8 2.6V9.4Z" fill="currentColor" />
          </>
        )}
        {name === 'store' && (
          <>
            <path d="M4.8 8h14.4l-1 11.4a1.5 1.5 0 0 1-1.5 1.35H7.3a1.5 1.5 0 0 1-1.5-1.35L4.8 8Z" {...stroke} />
            <path d="M9 8V6.5a3 3 0 1 1 6 0V8" {...stroke} />
          </>
        )}
        {name === 'site' && (
          <>
            <circle cx="12" cy="12" r="8.5" {...stroke} />
            <path d="M3.5 12h17" {...stroke} />
            <path d="M12 3.5c2.2 2.3 3.4 5.3 3.4 8.5S14.2 18.2 12 20.5c-2.2-2.3-3.4-5.3-3.4-8.5S9.8 5.8 12 3.5Z" {...stroke} />
          </>
        )}
      </svg>
    </span>
  );
}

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

  const renderList = (items: Item[]) => (
    <ul className="tl-list">
      {items.map((item) => (
        <li key={item.key}>
          {item.url ? (
            <a className="tl-btn" href={item.url} target="_blank" rel="noopener noreferrer">
              <PlatformIcon name={item.icon} />
              <span className="tl-btn__text">{tr(item.key)}</span>
              <Arrow external />
            </a>
          ) : (
            <Link className="tl-btn" href={localizePath(item.href as string, lang)}>
              <PlatformIcon name={item.icon} />
              <span className="tl-btn__text">{tr(item.key)}</span>
              <Arrow external={false} />
            </Link>
          )}
        </li>
      ))}
    </ul>
  );

  const renderGroup = (titleKey: TranslationKey, items: Item[]) => (
    <section className="tl-group">
      <h2 className="tl-group__title">{tr(titleKey)}</h2>
      {renderList(items)}
    </section>
  );

  return (
    <main className="tl">
      <div className="tl-inner">
        <header className="tl-head">
          <div className="tl-avatar">
            <Image
              src="/images/content/anna-avatar-v4.jpg"
              alt="Анна Медведева"
              fill
              sizes="200px"
              quality={95}
              priority
              style={{ objectFit: 'cover' }}
            />
          </div>
          <h1 className="tl-title">
            <span>{tr('links_title_1')}</span>
            <span>{tr('links_title_2')}</span>
          </h1>
          <p className="tl-tagline">{tr('links_tagline')}</p>
        </header>

        {/* Книга — главный бесплатный вход: одна акцентная карточка вместо двух
            равнозначных кнопок, формат выбирается действием внутри неё. */}
        <section className="tl-group">
          <h2 className="tl-group__title">{tr('links_group_book')}</h2>
          <div className="tl-book">
            <div className="tl-book__head">
              <PlatformIcon name="drive" />
              <p className="tl-book__title">
                {tr('links_book_card')}
                <span className="tl-book__note">{tr('links_book_card_note')}</span>
              </p>
            </div>
            <div className="tl-book__actions">
              <a className="tl-book__btn" href={BOOK_URL} target="_blank" rel="noopener noreferrer">
                <span>{tr('links_book_read_btn')}</span>
                <Arrow external />
              </a>
              <a className="tl-book__btn" href={AUDIOBOOK_URL} target="_blank" rel="noopener noreferrer">
                <span>{tr('links_book_listen_btn')}</span>
                <Arrow external />
              </a>
            </div>
          </div>
          {renderList(FREE)}
        </section>

        {renderGroup('links_group_paid', PAID)}
        {renderGroup('links_group_site', SITE_PAGES)}
        {renderGroup('links_group_more', COMMUNITY)}

        {/* Прямой контакт: на мобильной кнопка «Консультация» из шапки скрыта,
            без этой кнопки написать со страницы было бы нечем. */}
        <a className="tl-cta" href={WRITE_URL} target="_blank" rel="noopener noreferrer">
          <span>{tr('links_cta_write')}</span>
        </a>

        <nav className="tl-socials" aria-label={tr('links_socials')}>
          <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer" className="tl-social" aria-label="Instagram">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href={SOCIALS.youtube} target="_blank" rel="noopener noreferrer" className="tl-social" aria-label="YouTube">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="5" width="20" height="14" rx="4" />
              <polygon points="10,8.5 16,12 10,15.5" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href={SOCIALS.telegram} target="_blank" rel="noopener noreferrer" className="tl-social" aria-label="Telegram">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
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
