'use client';
import { useState, useRef, useEffect } from 'react';
import { useTranslation } from '@/components/LanguageProvider';

/* Click-to-play YouTube facade.
   Shows the video poster (i.ytimg.com thumbnail) with a play button until
   the user actually wants to watch — at which point the real iframe is
   inserted with `autoplay=1` so it starts immediately on the first click.

   Why a facade instead of <iframe> directly:
   · YouTube's bot/abuse detection sometimes throws a "confirm you're not
     a bot" interstitial for iframes loaded from non-warm origins (Vercel
     preview, fresh deploys, IPs new to YT). The facade defers iframe
     loading until an explicit user gesture, which YT counts as a real
     interaction and skips the challenge.
   · Page-load weight drops by ~500KB per video (no YT player JS until
     someone actually presses play).
   · Cumulative Layout Shift stays at 0 — the facade is the same size as
     the iframe.

   The facade swaps out for the real iframe on click, so once playing the
   experience is identical to a normal embed. */
type Props = {
  /** YouTube video ID, e.g. "i6vCzyWnE-o". */
  id: string;
  /** Accessible title — also used as the iframe title attribute. */
  title: string;
  /** Optional className applied to the wrapper. */
  className?: string;
  /** Свой постер вместо кадра YouTube (фото Анны на главной, макет 201:1742).
      С ним кнопка ▶ фирменная — оранжевый круг, а не красная плашка YT. */
  poster?: string;
  /** Подпись под кнопкой ▶ — только вместе с `poster`. */
  caption?: string;
  /** Вместо оранжевого круга — один светлый треугольник ▶ без подложки
      (главная, макет 201:1745 / 248:1599, 04.11.2026). */
  plainPlay?: boolean;
};

export default function LiteYouTube({ id, title, className = '', poster, caption, plainPlay = false }: Props) {
  const [active, setActive] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const { tr } = useTranslation();

  // Once the iframe is mounted, focus it so keyboard users can interact.
  // Using a ref rather than autoFocus to avoid layout-shift focus jumps.
  useEffect(() => {
    if (active && buttonRef.current) {
      const iframe = buttonRef.current.parentElement?.querySelector('iframe');
      iframe?.focus();
    }
  }, [active]);

  /* Постер — ОДИН <img>, а не два слоя background-image.
     10.10.2026, проход по скорости загрузки. Было:
     `background-image: url(maxres), url(hq)` — браузер качает ОБА слоя, и
     первый из них 1280×720: на /about два таких фасада весили 417 КБ из
     1.86 МБ страницы, на главной — 65 КБ. Плюс фон нельзя отдать лениво:
     он грузился сразу, даже когда врезка далеко внизу.
     Теперь кадр один и лениво, а какой именно — решает <picture> по ширине
     экрана: на телефоне врезка ~340px и ей хватает `sddefault` (640×480,
     130 КБ), на десктопе она до 1125px — там `maxresdefault` (1280×720),
     иначе кадр заметно мягкий. Через `srcset` без `media` не выходит:
     выбор зависит ещё и от DPR, и телефон с DPR 2 снова тянул бы maxres.
     `hqdefault` подставляется в onError — он есть у ЛЮБОГО ролика, тогда
     как sd и maxres бывают не у всех. */
  const [posterSrc, setPosterSrc] = useState(
    `https://i.ytimg.com/vi/${id}/sddefault.jpg`,
  );
  const posterMax = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  const posterFallback = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  const posterFailed = posterSrc === posterFallback;

  // youtube-nocookie + the params below produce the cleanest player:
  //   rel=0          — no related videos at the end
  //   modestbranding=1 — minimise YT logo
  //   playsinline=1  — iOS plays inline rather than launching the YT app
  //   autoplay=1     — start as soon as the iframe is mounted (this is
  //                   user-gesture-initiated so browsers allow it)
  //   color=white    — white progress bar (matches the brand)
  //   iv_load_policy=3 — hide annotations
  const src =
    `https://www.youtube.com/embed/${id}` +
    `?autoplay=1&rel=0&modestbranding=1&playsinline=1&color=white&iv_load_policy=3`;

  return (
    <div className={`lyt ${className}`} data-active={active ? 'true' : 'false'}>
      {active ? (
        <iframe
          src={src}
          title={title}
          loading="eager"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          ref={buttonRef}
          type="button"
          aria-label={`${tr('a11y_play')}: ${title}`}
          className={`lyt__btn${poster ? ' lyt__btn--brand' : ''}`}
          onClick={() => setActive(true)}
        >
          {poster ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element -- постер
                  в ленивой загрузке, как и кадр YouTube ниже */}
              <img className="lyt__poster" src={poster} alt="" aria-hidden="true" loading="lazy" decoding="async" />
              {plainPlay ? (
                <span className="lyt__brand-play lyt__brand-play--plain" aria-hidden="true">
                  {/* треугольник Figma, вписанный в круг 36 и повёрнутый на −90° */}
                  <svg viewBox="0 0 36 36" width="36" height="36">
                    <path d="M36 18 9 33.59 9 2.41Z" fill="#FFF5F0" />
                  </svg>
                </span>
              ) : (
                <span className="lyt__brand-play" aria-hidden="true">
                  <svg viewBox="0 0 96 96" width="96" height="96">
                    <circle cx="48" cy="48" r="48" fill="#DE8B23" fillOpacity="0.92" />
                    <path d="M38.5 32.4 65.5 48 38.5 63.6Z" fill="#FFF5F0" />
                  </svg>
                </span>
              )}
              {caption && <span className="lyt__caption">{caption}</span>}
            </>
          ) : (
          <>
          <picture>
            {!posterFailed && (
              <source media="(min-width: 769px)" srcSet={posterMax} />
            )}
            {/* eslint-disable-next-line @next/next/no-img-element -- кадр с
                i.ytimg.com, через next/image он шёл бы прокси-оптимизатором
                и стоил бы лишнего запроса к нашему серверу. */}
            <img
              className="lyt__poster"
              src={posterSrc}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              width={640}
              height={480}
              onError={() => {
                if (!posterFailed) setPosterSrc(posterFallback);
              }}
            />
          </picture>
          <span className="lyt__play" aria-hidden="true">
            <svg viewBox="0 0 68 48" width="68" height="48">
              <path
                d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
                fill="#f00"
              />
              <path d="M45 24 27 14v20" fill="#fff" />
            </svg>
          </span>
          </>
          )}
        </button>
      )}
    </div>
  );
}
