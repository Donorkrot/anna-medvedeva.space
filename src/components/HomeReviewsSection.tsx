'use client';
import Image from 'next/image';
import ReviewsMarquee from '@/components/ReviewsMarquee';
import { useTranslation } from '@/components/LanguageProvider';

/**
 * Блок «Отзывы» — главная (макет 201:1748) и «Метод» (макет 201:2234).
 * Карточки — общий компонент ReviewsMarquee (те же отзывы, что на
 * «Первой ступени», с лайтбоксом «Читать полностью»); на десктопе он
 * раскладывается тремя колонками по сетке 155…1285 — см. `.home-reviews`.
 * Варианту для «Метода» передаются свой кадр, модификатор и кнопка.
 */
export default function HomeReviewsSection({
  id = 's-reviews',
  className = '',
  bgSrc = '/images/backgrounds/home-reviews-bg-v1.png',
  bgSrcMobile,
  cta,
}: {
  id?: string;
  className?: string;
  bgSrc?: string;
  /** Свой кадр для телефона (≤699 портрет); без него на телефоне — общий */
  bgSrcMobile?: string;
  /** Кнопка под карточками (на «Методе» — «О Мастере») */
  cta?: { href: string; label: string };
} = {}) {
  const { tr } = useTranslation();

  return (
    <section id={id} className={`section home-reviews${className ? ` ${className}` : ''}`}>
      <div className="home-reviews-bg" aria-hidden="true">
        <Image
          src={bgSrc}
          alt=""
          fill
          sizes={bgSrcMobile ? '(max-width: 699px) and (orientation: portrait) 1px, 100vw' : '100vw'}
          quality={75}
          className={bgSrcMobile ? 'home-reviews-bg-d' : undefined}
        />
        {bgSrcMobile && (
          <Image
            src={bgSrcMobile}
            alt=""
            fill
            sizes="(max-width: 699px) and (orientation: portrait) 100vw, 1px"
            quality={75}
            className="home-reviews-bg-m"
          />
        )}
      </div>
      <div className="home-reviews-inner">
        <h2 className="home-reviews-title">{tr('first_stage_reviews_title')}</h2>
        <p className="home-reviews-subtitle">{tr('first_stage_reviews_subtitle')}</p>
        <ReviewsMarquee pager />
        {cta && (
          <a href={cta.href} className="home-reviews-cta">{cta.label}</a>
        )}
      </div>
    </section>
  );
}
