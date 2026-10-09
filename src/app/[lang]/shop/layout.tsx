import type { Metadata } from 'next';
import { absUrl, SITE, altLanguages, canonicalFor } from '@/lib/seo';
import { OG_LOCALE } from '@/lib/i18n';
import type { Lang } from '@/lib/translations';

const PATH = '/shop';
const TITLE = 'Магазин — записи расстановок и курсы Анны Медведевой';
const DESCRIPTION =
  'Записи квантовых расстановок и курсы Анны Медведевой: доступ сразу после оплаты.';

/**
 * Витрина открыта для индексации (09.10.2026): страница собрана, оплата
 * подключена. До этого стоял `noindex, follow` и страницы не было в
 * sitemap.ts — снято вместе с запретом на лендингах товаров.
 */

// OG-превью — общее превью сайта: своего кадра для витрины пока нет.
const OG_IMAGE = SITE.ogImage;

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

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return children;
}
