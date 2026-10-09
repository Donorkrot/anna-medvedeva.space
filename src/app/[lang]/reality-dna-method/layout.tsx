import type { Metadata } from 'next';
import { absUrl, SITE, altLanguages, canonicalFor } from '@/lib/seo';
import { OG_LOCALE } from '@/lib/i18n';
import type { Lang } from '@/lib/translations';

/**
 * Своих метаданных у страницы метода не было: canonical наследовался от
 * корневого layout и указывал на главную, из-за чего страница читалась
 * дублем и не попадала в индекс. Здесь — свои canonical, hreflang и OG.
 */

// OG-превью — герой страницы метода (тот же кадр, что в первом блоке).
const OG_IMAGE = '/images/backgrounds/method-hero.jpg';
const PATH = '/reality-dna-method';

const TITLE = 'Метод «ДНК Реальности» — Reality DNA Анны Медведевой';
const DESCRIPTION =
  'Метод «ДНК Реальности» Анны Медведевой: как состояние формирует реальность и что с ним делать. Основа обучения в Академии управления состоянием.';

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

export default function MethodLayout({ children }: { children: React.ReactNode }) {
  return children;
}
