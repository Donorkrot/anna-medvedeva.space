import type { Metadata } from 'next';
import { absUrl, SITE, canonicalFor } from '@/lib/seo';
import { OG_LOCALE } from '@/lib/i18n';
import type { Lang } from '@/lib/translations';

// OG-превью — своё, под эту страницу: фото, имя и подпись на фирменном фоне.
// Общая картинка сайта здесь не подходит: ссылку кидают в мессенджеры как
// визитку, и превью должно показывать человека, а не главную страницу.
const OG_IMAGE = '/og/og-links-v4.jpg';
const PATH = '/links';

const TITLE = 'Мастер кодирования реальности — Анна Медведева';
const DESCRIPTION =
  'Навигация по проектам Анны Медведевой: книга и аудиокнига «ДНК Реальности», разделы сайта, Telegram-сообщества, курсы и примеры работ.';

/**
 * Страница-навигация для ссылки в профиле соцсетей.
 *
 * `robots: noindex, follow` — намеренно: это дубль навигации без собственного
 * контента, в поиске он конкурировал бы с реальными страницами. Ссылки при
 * этом обходятся (follow), и в sitemap.ts страница не добавлена.
 */
export async function generateMetadata({
  params,
}: {
  params: { lang: Lang };
}): Promise<Metadata> {
  const { lang } = params;
  const canonical = canonicalFor(PATH, lang);
  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical },
    robots: { index: false, follow: true },
    openGraph: {
      type: 'website',
      locale: OG_LOCALE[lang],
      siteName: SITE.brand,
      url: canonical,
      title: TITLE,
      description: DESCRIPTION,
      images: [{ url: absUrl(OG_IMAGE), width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: TITLE,
      description: DESCRIPTION,
      images: [absUrl(OG_IMAGE)],
    },
  };
}

export default function LinksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
