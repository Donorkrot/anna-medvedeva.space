import type { Metadata } from 'next';
import { absUrl, SITE, altLanguages, canonicalFor } from '@/lib/seo';
import { OG_LOCALE } from '@/lib/i18n';
import type { Lang } from '@/lib/translations';
import { SHOP_PRODUCTS, type ShopProductKind } from '@/lib/shop-products';
import { SHOP_LANDINGS } from '@/lib/shop-landings';

/**
 * Метаданные посадочной страницы товара. Заголовок и описание берутся из
 * каталога, чтобы не заводить их второй раз.
 *
 * Страницы открыты для индексации (09.10.2026) вместе с витриной. Запрет
 * `noindex` остался только у фолбэка: товара с таким slug в каталоге нет.
 *
 * OG-превью — горизонтальный кадр обложки (`imageMobile`, 1200×600): он
 * близок к 1.91:1, которого ждут мессенджеры, а квадрат они обрезают.
 */

/** Чем товар назван в заголовке страницы: расстановка это или курс. */
const KIND_LABEL: Record<ShopProductKind, string> = {
  constellation: 'квантовая расстановка',
  course: 'курс',
  webinar: 'вебинар',
  book: 'книга',
};

/**
 * Страницы товаров пререндерятся статически (14.11.2026, скорость): без этого
 * маршрут был динамическим (ƒ) и каждая страница рендерилась на запрос.
 * Неизвестный slug по-прежнему отдаёт notFound() — dynamicParams не трогаем.
 */
export function generateStaticParams() {
  return Object.keys(SHOP_LANDINGS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { lang: Lang; slug: string };
}): Promise<Metadata> {
  const { lang, slug } = params;
  const product = SHOP_PRODUCTS.find((p) => p.id === slug);
  const landing = SHOP_LANDINGS[slug];
  if (!product) return { robots: { index: false, follow: true } };

  const title = `${product.title[lang]} — ${KIND_LABEL[product.kind]} Анны Медведевой`;
  const description = landing ? landing.tagline[lang] : product.excerpt[lang];
  const canonical = canonicalFor(`/shop/${slug}`, lang);
  const ogImage = absUrl(product.imageMobile ?? product.image);

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical,
      languages: altLanguages(`/shop/${slug}`),
    },
    openGraph: {
      type: 'website',
      locale: OG_LOCALE[lang],
      siteName: SITE.brand,
      url: canonical,
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 600 }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

export default function ShopLandingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
