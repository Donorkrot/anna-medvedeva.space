import type { Metadata } from 'next';
import { SITE, canonicalFor } from '@/lib/seo';
import { OG_LOCALE } from '@/lib/i18n';
import type { Lang } from '@/lib/translations';

const PATH = '/shop';
const TITLE = 'Магазин — записи расстановок и курсы Анны Медведевой';
const DESCRIPTION =
  'Записи квантовых расстановок и курсы Анны Медведевой: доступ сразу после оплаты.';

/**
 * Пока витрина собирается — `noindex, follow`, и страницы нет в sitemap.ts.
 * Снять запрет отдельной правкой, когда магазин будет готов к индексации.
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
    },
  };
}

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return children;
}
