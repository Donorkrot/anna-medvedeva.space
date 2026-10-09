import { SITE } from '@/lib/seo';
import { SHOP_PRODUCTS } from '@/lib/shop-products';
import { SHOP_LANDINGS } from '@/lib/shop-landings';

/**
 * /llms.txt — карта сайта для ИИ-агентов и языковых моделей
 * (https://llmstxt.org). Доступ: https://anna-medvedeva.space/llms.txt
 *
 * Зачем: аудит Lighthouse «Агентный просмотр» проверяет наличие этого файла,
 * а ассистенты по нему понимают структуру сайта без разбора вёрстки — у нас
 * текст лежит абсолютным оверлеем поверх запечённых фонов, и краулеру без
 * подсказки тяжело.
 *
 * ⚠️ До 10.10.2026 `/llms.txt` отдавал **500, а не 404**: matcher middleware
 * исключает пути с точкой (`.*\..*`), такие запросы идут мимо rewrite на
 * `/ru/*`, под них нет маршрута, а корневого `app/not-found.tsx` в проекте
 * нет — все страницы живут под `app/[lang]/`. Тем же 500 отвечал любой
 * несуществующий путь с расширением (`/foo.txt`); пути без точки честно
 * отдают 404 через `[lang]/not-found.tsx`.
 *
 * Собирается из тех же источников, что `sitemap.ts`: новый товар с лендингом
 * появляется здесь сам, руками дописывать не нужно.
 *
 * Язык — русский (основная локаль); UA и EN доступны по префиксам /ua и /en,
 * про это сказано в самом файле.
 */

/** Разделы сайта: путь и о чём страница — в том же порядке, что в меню. */
const PAGES: { path: string; title: string; note: string }[] = [
  { path: '/', title: 'Главная', note: 'О проекте, методе и форматах работы' },
  { path: '/about', title: 'Об Анне', note: 'Биография, подход, опыт практики' },
  {
    path: '/reality-dna-method',
    title: 'Метод «ДНК Реальности»',
    note: 'Как состояние формирует реальность — основа всего обучения',
  },
  {
    path: '/academy',
    title: 'Академия мастеров',
    note: 'Ступени обучения работе с собой и с другими людьми',
  },
  {
    path: '/first-stage',
    title: 'Первая ступень',
    note: 'Программа первой ступени и условия поступления',
  },
  {
    path: '/mentorship',
    title: 'Наставничество',
    note: 'Индивидуальное сопровождение больших жизненных переходов, ретриты',
  },
  {
    path: '/consultation',
    title: 'Консультация',
    note: 'Личная работа с Анной: форматы и запись',
  },
  {
    path: '/shop',
    title: 'Расстановки и курсы',
    note: 'Магазин: записи квантовых расстановок, курсы, бесплатные материалы',
  },
];

const LEGAL: { path: string; title: string }[] = [
  { path: '/offer', title: 'Публичная оферта' },
  { path: '/privacy', title: 'Политика конфиденциальности' },
];

export const dynamic = 'force-static';

export function GET(): Response {
  const lines: string[] = [];

  lines.push(`# ${SITE.brand} — Академия управления состоянием Анны Медведевой`);
  lines.push('');
  lines.push(
    `> ${SITE.description} Сайт ведётся на трёх языках: русский — без префикса, ` +
      'украинский — /ua, английский — /en (например, /ua/academy, /en/shop).',
  );
  lines.push('');

  lines.push('## Разделы сайта');
  lines.push('');
  for (const p of PAGES) {
    lines.push(`- [${p.title}](${SITE.url}${p.path}): ${p.note}`);
  }
  lines.push('');

  lines.push('## Продукты магазина');
  lines.push('');
  for (const product of SHOP_PRODUCTS) {
    /* Куда вести. Страница товара есть не у каждого продукта: без записи в
       SHOP_LANDINGS маршрут отдаёт 404. У бесплатных материалов вместо неё
       своя ссылка (`href` — например, книга на Google Drive), и вести надо
       на сам материал; если нет ни того ни другого — на витрину. */
    const url = SHOP_LANDINGS[product.id]
      ? `${SITE.url}/shop/${product.id}`
      : product.href ?? `${SITE.url}/shop`;
    const price = product.priceEur === 0 ? 'бесплатно' : `${product.priceEur} €`;
    /* Анонс берём как есть, вместе с многоточием: в каталоге оно стоит
       намеренно (полный текст живёт на странице товара), и заменять его
       точкой нельзя — фраза обрывается на полуслове, «…как выдерживать
       реакцию мира и не.» читается опечаткой. */
    lines.push(`- [${product.title.ru}](${url}): ${product.excerpt.ru} (${price})`);
  }
  lines.push('');

  lines.push('## Контакты');
  lines.push('');
  lines.push(`- [Telegram Анны](${SITE.socials.telegram}): личные вопросы, способы оплаты`);
  lines.push(`- [Instagram](${SITE.socials.instagram}): анонсы живых онлайн-потоков`);
  lines.push('');

  lines.push('## Служебное');
  lines.push('');
  for (const l of LEGAL) {
    lines.push(`- [${l.title}](${SITE.url}${l.path})`);
  }
  lines.push(`- [Карта сайта](${SITE.url}/sitemap.xml)`);
  lines.push('');

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=86400, stale-while-revalidate',
    },
  });
}
