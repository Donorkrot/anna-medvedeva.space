import type { Metadata } from 'next';
import { absUrl, SITE, altLanguages, canonicalFor } from '@/lib/seo';
import { OG_LOCALE } from '@/lib/i18n';
import type { Lang } from '@/lib/translations';

// OG-превью — герой страницы «Наставничество» (пока используем hero-фон).
const OG_IMAGE = '/images/backgrounds/mentorship-hero.jpg';
const PATH = '/mentorship';

const TITLE = 'Наставничество и сопровождение — Академия Reality DNA';
const DESCRIPTION =
  'Индивидуальное наставничество и сопровождение для тех, кто проходит большие жизненные переходы. Персональная работа с состоянием по методу Reality DNA Анны Медведевой.';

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
    alternates: {
      canonical,
      languages: altLanguages(PATH),
    },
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

export default function MentorshipLayout({ children }: { children: React.ReactNode }) {
  return children;
}
