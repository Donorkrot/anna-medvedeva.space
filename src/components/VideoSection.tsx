'use client';
import Image from 'next/image';
import { useTranslation } from '@/components/LanguageProvider';
import { localizePath } from '@/lib/i18n';
import { bgDesktop } from '@/lib/imagePaths';
import LiteYouTube from '@/components/LiteYouTube';

export default function VideoSection() {
  const { lang, tr } = useTranslation();

  return (
    <section id="s6" className="section s6-video">

      {/* ── Desktop ── */}
      <div className="s10-bg desktop-only">
        <Image src={bgDesktop(6, lang)} alt="" fill style={{ objectFit: 'cover', objectPosition: 'center center' }} quality={95} sizes="(min-width: 769px) 100vw, (orientation: landscape) 100vw, 1px" />
      </div>

      <div className="s6-gradient desktop-only" aria-hidden="true" />

      <a href={localizePath('/reality-dna-method', lang)} className="s6-btn desktop-only">
        <span className="s6-btn__label">{tr('s6_btn')}</span>
      </a>

      <div className="s6-video-frame desktop-only">
        <LiteYouTube id="i6vCzyWnE-o" title={tr('video_title_method')} />
      </div>

      {/* ── Mobile: HTML from Figma node 1:213 (375×306) ── */}
      <div className="s6-mobile-html mobile-only">

        {/* Background — fills full frame */}
        <div className="s6-m-bg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async"
            src="/images/mobile/s6.webp"
            alt=""
            className="s6-m-bg-img"
            draggable={false}
          />
        </div>

        {/* Gradient top — y:0 h:189 #f8e8e0 → transparent */}
        <div className="s6-m-grad-top" aria-hidden="true" />

        {/* Video frame — x:30 y:0 w:315 h:199 (Figma node 1:216 placeholder) */}
        <div className="s6-m-video-wrap">
          <LiteYouTube id="i6vCzyWnE-o" title={tr('video_title_method')} />
        </div>

        {/* Button "Метод" — x:30 y:223 w:315 h:47 r:10 (Figma node 1:217) */}
        <a href={localizePath('/reality-dna-method', lang)} className="s6-m-btn">
          <span>{tr('s6_btn')}</span>
        </a>

      </div>
    </section>
  );
}
