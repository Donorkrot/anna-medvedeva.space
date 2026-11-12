'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from '@/components/LanguageProvider';
import { localizePath, stripLocale } from '@/lib/i18n';

const BOOK_HREF = 'https://drive.google.com/drive/folders/1V5KF6JG-TGjbRFOk_Y0n7wxdmd0SG49V';
/** Личка Анны — «Написать Анне» и «Другие способы оплаты» (как на лендингах товаров). */
const ANNA_TG_HREF = 'https://t.me/medvedieva_anna';

/**
 * Подвал. На страницах академии (/academy, /first-stage) используется
 * академический фон (золотой ключ + молнии), на остальных — оригинал (трещина).
 *
 * Страница /first-stage использует ОТДЕЛЬНЫЙ desktop-макет подвала (Figma 878:6079):
 * центральный ключ на чёрном фоне, два текстовых блока слева, справа — «Запись
 * в Академию» с кнопкой «Оставить заявку» (открывает форму через onApply).
 * Мобильный подвал у всех страниц общий.
 */
export default function Footer({ onApply }: { onApply?: () => void } = {}) {
  const { tr, lang } = useTranslation();
  // stripLocale — чтобы детект работал и на /ua/first-stage, /en/academy и т.п.
  const { path: pathname } = stripLocale(usePathname() || '');
  const isFirstStage = pathname.startsWith('/first-stage');
  const isAcademy = pathname.startsWith('/academy') || isFirstStage;
  /** /shop — свой подвал и на десктопе, и на телефоне (витрина и страницы
   *  товаров). Десктоп — светлый камень с золотой трещиной (Figma 893:1645).
   *  Мобильный — свой макет (Figma 965:2049, 375×612): светлый мрамор с золотым
   *  швом по диагонали и чёрный текст; раскладка своя — книга слева вверху,
   *  блок «Состояние» справа внизу, логотипа нет (см. блок `.s12-light` в
   *  мобильной части globals.css). До 07.10.2026 здесь был тёмный подвал по
   *  узлу 949:1923 («мраморная река из золота») — заменён по новому макету.
   *  Общие градиенты (.s12-m-grad-top/-bot) выключены: фон светлый. */
  const isShop = pathname.startsWith('/shop');
  /** Новый подвал по макету главной 201:2378 / 201:2338 (1440×664, правка
   *  макета 03.11.2026): без кнопки книги, с навигацией в четыре колонки.
   *  С 11.11.2026 — на ВСЕХ страницах, кроме магазина (свой светлый подвал),
   *  «Первой ступени» и «Академии» (свои подвалы); просьба заказчика. */
  const isHome = !isShop && !isAcademy;
  const bgDesktop = isShop
    ? '/images/shop/shop-footer-bg-v3.png'
    : isAcademy
      ? '/images/backgrounds/bg-s12-academy-desktop.jpg'
      : '/images/backgrounds/bg-s12-desktop.jpg';
  const bgMobile = isShop
    ? '/images/shop/shop-footer-mobile-seam-v1.jpg'
    : isAcademy
      ? '/images/backgrounds/bg-s12-academy-mobile.jpg'
      : '/images/backgrounds/bg-s12-mobile.jpg';

  const social = (
    <>
      <a href="https://instagram.com/medvedieva.anna" target="_blank" rel="noopener noreferrer" className="s12-social__link" aria-label="Instagram">
        <img loading="lazy" decoding="async" src="/images/icons/instagram.svg" alt="" width={40} height={40} draggable={false} />
      </a>
      <a href="https://www.youtube.com/@medvedievaanna" target="_blank" rel="noopener noreferrer" className="s12-social__link" aria-label="YouTube">
        <img loading="lazy" decoding="async" src="/images/icons/youtube.svg" alt="" width={40} height={40} draggable={false} />
      </a>
      <a href="https://t.me/wayofsoulanna" target="_blank" rel="noopener noreferrer" className="s12-social__link" aria-label="Telegram">
        <img loading="lazy" decoding="async" src="/images/icons/telegram.svg" alt="" width={40} height={40} draggable={false} />
      </a>
    </>
  );

  /* Навигация подвала главной — четыре колонки (макеты 201:2394 и 201:523):
     на десктопе в ряд, на телефоне сеткой 2×2 */
  const homeNavCols = (
    <>
    <div className="s12-h-col">
      <p className="s12-h-col__title">{tr('footer_col_approach')}</p>
      <Link href={localizePath('/reality-dna-method', lang)} className="s12-h-col__link">{tr('footer_l_method')}</Link>
      <Link href={localizePath('/about', lang)} className="s12-h-col__link">{tr('footer_l_about')}</Link>
      <a href={BOOK_HREF} target="_blank" rel="noopener noreferrer" className="s12-h-col__link">{tr('footer_l_book')}</a>
    </div>
    <div className="s12-h-col">
      <p className="s12-h-col__title">{tr('footer_col_formats')}</p>
      <Link href={localizePath('/shop', lang)} className="s12-h-col__link">{tr('home_hero_btn_shop')}</Link>
      <Link href={localizePath('/consultation', lang)} className="s12-h-col__link">{tr('footer_l_consult')}</Link>
      <Link href={localizePath('/mentorship', lang)} className="s12-h-col__link">{tr('footer_l_mentor')}</Link>
      <Link href={localizePath('/academy', lang)} className="s12-h-col__link">{tr('footer_l_academy')}</Link>
    </div>
    <div className="s12-h-col">
      <p className="s12-h-col__title">{tr('footer_col_help')}</p>
      <a href="#s-faq" className="s12-h-col__link">{tr('footer_l_faq')}</a>
      <a href={ANNA_TG_HREF} target="_blank" rel="noopener noreferrer" className="s12-h-col__link">{tr('footer_l_write')}</a>
      <a href={ANNA_TG_HREF} target="_blank" rel="noopener noreferrer" className="s12-h-col__link">{tr('footer_l_pay')}</a>
    </div>
    <div className="s12-h-col">
      <p className="s12-h-col__title">{tr('footer_col_docs')}</p>
      <Link href={localizePath('/offer', lang)} className="s12-h-col__link">{tr('s12_offer')}</Link>
      <Link href={localizePath('/privacy', lang)} className="s12-h-col__link">{tr('s12_privacy')}</Link>
    </div>
    </>
  );

  return (
    <footer id="s12" className={`s12-footer s12-figma${isShop ? ' s12-light' : ''}${isHome ? ' s12-home' : ''}`}>

      {/* ── Desktop ── */}
      {/* Единый подвал для всех страниц. На /academy и /first-stage используется
          академический фон (bgDesktop через isAcademy) — подвалы идентичны. */}
      <div className="s12-bg desktop-only">
        <Image src={bgDesktop} alt="" fill sizes="100vw" quality={65} />
      </div>

      <div className="s12-headline-block desktop-only">
        <h2 className="s12-headline">
          <span className="s12-headline__hl">{tr('s12_headline_hl')}</span>
          <span className="s12-headline__rest">{' — ' + tr('s12_headline')}</span>
        </h2>
        <p className="s12-tagline">{tr('s12_tagline')}</p>
      </div>

      <div className="s12-currency-block desktop-only">
        <h3 className="s12-currency-title">{tr('s12_currency_title').replace('\n', ' — ')}</h3>
        <p className="s12-currency-body">{tr('s12_currency_body')}</p>
      </div>

      {isHome ? (
        <>
          <div className="s12-social desktop-only">{social}</div>

          <span className="s12-h-divider s12-h-divider--top desktop-only" aria-hidden="true" />

          {/* Навигация — макет 201:2394: четыре колонки по 260, зазор 28 */}
          <nav className="s12-h-nav desktop-only" aria-label={tr('footer_col_approach')}>
            {homeNavCols}
          </nav>

          <span className="s12-h-divider s12-h-divider--bottom desktop-only" aria-hidden="true" />

          <p className="s12-h-copy desktop-only">REALITY DNA © 2026</p>
        </>
      ) : (
        <>
          <a href={BOOK_HREF} target="_blank" rel="noopener noreferrer" className="s12-book desktop-only" aria-label={tr('s12_dna_book')}>
            <span className="s12-book__title">{tr('s12_dna_book')}</span>
            <span className="s12-book__sub">{tr('s12_book')}</span>
          </a>

          <div className="s12-social desktop-only">{social}</div>

          <div className="s12-legal desktop-only">
            <Link href={localizePath('/offer', lang)} className="s12-legal__link">{tr('s12_offer')}</Link>
            <span className="s12-legal__sep" aria-hidden="true">|</span>
            <Link href={localizePath('/privacy', lang)} className="s12-legal__link">{tr('s12_privacy')}</Link>
          </div>

          <p className="s12-logo desktop-only">REALITY DNA <span className="s12-logo__year">© 2026</span></p>

        </>
      )}

      {/* ── Mobile: HTML from Figma node 1:469 (375×600) ── */}
      <div className="s12-mobile-html mobile-only">

        {/* Background image */}
        <div className="s12-m-bg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async"
            src={bgMobile}
            alt=""
            className="s12-m-bg-img"
            draggable={false}
          />
        </div>

        {/* Gradient top — h:180 dark→transparent */}
        <div className="s12-m-grad-top" aria-hidden="true" />

        {/* Gradient bottom — top:229px dark from below */}
        <div className="s12-m-grad-bot" aria-hidden="true" />

        {/* Left text block — element centre at (50%, calc(50%−244px)) = y≈56 */}
        {/* x:30 y:~16, Cormorant Medium 28px + Raleway 16px */}
        <div className="s12-m-left">
          <p className="s12-m-left-heading">
            <span className="s12-m-left-hl">{tr('s12_headline_hl')}</span>
            <br />
            <span className="s12-m-left-rest">{tr('s12_headline')}</span>
          </p>
          <p className="s12-m-left-tagline">{tr('s12_tagline')}</p>
        </div>

        {/* Right text block — element centre at (calc(50%+66.7px), calc(50%−9px)) */}
        {/* x:163 y:~241, Cormorant Medium 28px + Raleway 12px */}
        <div className="s12-m-right">
          <p className="s12-m-right-heading">{tr('s12_currency_title_m')}</p>
          <p className="s12-m-right-body">{tr('s12_currency_body')}</p>
        </div>

        {/* Book — x:162.2 y:377.5, Raleway 12px + Cormorant Light 20px */}
        <a href={BOOK_HREF} target="_blank" rel="noopener noreferrer" className="s12-m-book">
          <span className="s12-m-book-label">{tr('s12_book')}</span>
          <span className="s12-m-book-title">{tr('s12_dna_book')}</span>
        </a>

        {/* Logo "REALITY DNA" — x:33 y:465 w:92 */}
        <p className="s12-m-logo">REALITY DNA</p>

        {/* Social icons — x:158.2 y:455.5 w:190 */}
        <div className="s12-m-social">
          <a href="https://instagram.com/medvedieva.anna" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src="/images/icons/instagram.svg" alt="" width={40} height={40} draggable={false} />
          </a>
          <a href="https://www.youtube.com/@medvedievaanna" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src="/images/icons/youtube.svg" alt="" width={40} height={40} draggable={false} />
          </a>
          <a href="https://t.me/wayofsoulanna" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src="/images/icons/telegram.svg" alt="" width={40} height={40} draggable={false} />
          </a>
        </div>

        {/* Главная: навигация между двумя линиями вместо строки юр-ссылок (201:523) */}
        {isHome && (
          <>
            <span className="s12-m-h-divider s12-m-h-divider--top" aria-hidden="true" />
            <nav className="s12-m-nav" aria-label={tr('footer_col_approach')}>{homeNavCols}</nav>
            <span className="s12-m-h-divider s12-m-h-divider--bottom" aria-hidden="true" />
          </>
        )}

        {/* Legal links — x:30 y:515.5 w:315, gap:25, Raleway 12px opacity:50% */}
        <div className="s12-m-legal">
          <Link href={localizePath('/offer', lang)} className="s12-m-legal-link">{tr('s12_offer')}</Link>
          <Link href={localizePath('/privacy', lang)} className="s12-m-legal-link">{tr('s12_privacy')}</Link>
        </div>

        {/* Copyright — bottom centred */}
        <p className="s12-m-copy">© 2026</p>

      </div>
    </footer>
  );
}
