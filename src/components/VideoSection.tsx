'use client';
import Image from 'next/image';
import { useTranslation } from '@/components/LanguageProvider';
import { localizePath } from '@/lib/i18n';
import LiteYouTube from '@/components/LiteYouTube';

export default function VideoSection() {
  const { lang, tr } = useTranslation();
  // Заголовок в две строки разного кегля: «Reality Intelligence» и пояснение
  const [titleLead, titleSub] = tr('home_video_title').split('\n');

  return (
    <section id="s6" className="section s6-video">

      {/* ── Desktop — макет 201:1738 (1440×723): тёмный кадр с нитями ДНК,
           видео-постер с фото Анны и кнопка «Подробнее о методе» ── */}
      <div className="s6-bg desktop-only" aria-hidden="true">
        <Image src="/images/backgrounds/home-video-bg-v1.jpg" alt="" fill quality={75} sizes="(min-width: 769px) 100vw, (orientation: landscape) 100vw, 1px" />
      </div>

      {/* Заголовок — макет 232:699: Cormorant Medium 44 + Raleway Regular 18, строки по 44, top 64 */}
      <h2 className="s6-title desktop-only">
        <span className="s6-title__lead">{titleLead}</span>
        <span className="s6-title__sub">{titleSub}</span>
      </h2>

      <div className="s6-video-frame desktop-only">
        <LiteYouTube
          id="i6vCzyWnE-o"
          title={tr('video_title_method')}
          poster="/images/content/home-video-poster-v2.webp"
          plainPlay
        />
      </div>

      <a href={localizePath('/reality-dna-method', lang)} className="s6-btn desktop-only">
        <span className="s6-btn__label">{tr('s6_btn')}</span>
      </a>

      {/* ── Mobile: HTML from Figma node 1:213 (375×306) ── */}
      <div className="s6-mobile-html mobile-only">

        {/* Background — fills full frame */}
        <div className="s6-m-bg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async"
            src="/images/backgrounds/home-video-bg-mobile-v1.webp"
            alt=""
            className="s6-m-bg-img"
            draggable={false}
          />
        </div>

        {/* Затемнение 0.14 — тон как на десктопе (макет 201:405) */}
        <div className="s6-m-grad-top" aria-hidden="true" />

        {/* Заголовок — макет 232:700: SemiBold 28/32 + 20/32, по центру, top 47 */}
        <h2 className="s6-m-title">
          <span className="s6-title__lead">{titleLead}</span>
          <span className="s6-title__sub">{titleSub}</span>
        </h2>

        {/* Video frame — x:30 y:0 w:315 h:199 (Figma node 1:216 placeholder) */}
        <div className="s6-m-video-wrap">
          <LiteYouTube
            id="i6vCzyWnE-o"
            title={tr('video_title_method')}
            poster="/images/content/home-video-poster-v2.webp"
            plainPlay
          />
        </div>

        {/* Button "Метод" — x:30 y:223 w:315 h:47 r:10 (Figma node 1:217) */}
        <a href={localizePath('/reality-dna-method', lang)} className="s6-m-btn">
          <span>{tr('s6_btn')}</span>
        </a>

      </div>
    </section>
  );
}
