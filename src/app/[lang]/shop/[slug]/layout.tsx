import type { Metadata } from 'next';
import { SITE, canonicalFor } from '@/lib/seo';
import { OG_LOCALE } from '@/lib/i18n';
import type { Lang } from '@/lib/translations';
import { SHOP_PRODUCTS } from '@/lib/shop-products';
import { SHOP_LANDINGS } from '@/lib/shop-landings';

/**
 * Метаданные посадочной страницы товара. Заголовок и описание берутся из
 * каталога, чтобы не заводить их второй раз.
 *
 * Пока магазин собирается — `noindex, follow`, страниц нет в sitemap.ts.
 * Снять запрет отдельной правкой вместе с витриной.
 */
export async function generateMetadata({
  params,
}: {
  params: { lang: Lang; slug: string };
}): Promise<Metadata> {
  const { lang, slug } = params;
  const product = SHOP_PRODUCTS.find((p) => p.id === slug);
  const landing = SHOP_LANDINGS[slug];
  if (!product) return { robots: { index: false, follow: true } };

  const title = `${product.title[lang]} — квантовая расстановка Анны Медведевой`;
  const description = landing ? landing.tagline[lang] : product.excerpt[lang];
  const canonical = canonicalFor(`/shop/${slug}`, lang);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    robots: { index: false, follow: true },
    openGraph: {
      type: 'website',
      locale: OG_LOCALE[lang],
      siteName: SITE.brand,
      url: canonical,
      title,
      description,
    },
  };
}

export default function ShopLandingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
