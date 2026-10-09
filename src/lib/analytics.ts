/**
 * Отправка событий в Google Analytics 4.
 *
 * gtag.js подключается в `app/[lang]/layout.tsx` через next/script со
 * strategy="afterInteractive", поэтому `window.gtag` появляется не сразу.
 * Все вызовы здесь безопасны: до загрузки скрипта (или при включённом
 * блокировщике) событие просто не отправляется и ничего не падает.
 *
 * Имена событий — snake_case. Где есть подходящее рекомендованное событие
 * GA4 (`generate_lead`), используем его: такие события GA понимает
 * «из коробки» и их можно отметить ключевыми без настройки параметров.
 */

/** Значения параметров, которые принимает GA4. */
type EventParams = Record<string, string | number | boolean | undefined>;

type GtagWindow = Window & {
  gtag?: (command: 'event', name: string, params?: EventParams) => void;
};

/**
 * Отправить событие в GA4.
 * @example track('generate_lead', { lead_source: 'academy-hero' })
 */
export function track(name: string, params: EventParams = {}): void {
  if (typeof window === 'undefined') return;
  const gtag = (window as GtagWindow).gtag;
  if (typeof gtag !== 'function') return;
  gtag('event', name, {
    // Путь полезен во всех отчётах: одна и та же кнопка стоит на разных
    // страницах, а разбивка по странице показывает, откуда реально идут заявки.
    page_path: window.location.pathname,
    ...params,
  });
}

/** Ссылки, клики по которым считаем конверсионными. Порядок важен: первое совпадение.
 *
 *  ⚠️ Здесь только ВНЕШНИЕ адреса: `trackLinkClick` ниже отсеивает всё, что не
 *  начинается с `http`, — внутренние переходы считает штатный `page_view`.
 *
 *  10.10.2026 отсюда убрано правило `store_open` на `anna-medvedeva.store`:
 *  магазин переехал внутрь сайта (`/shop`), последние ссылки на старый адрес
 *  сняты в FAQ главной и на `/links`, и правилу больше не на чем срабатывать.
 *  Переходы в магазин теперь видны в GA как `page_view` по `/shop`. */
const LINK_EVENTS: { test: (href: string) => boolean; event: string; label: string }[] = [
  { test: (h) => h.includes('drive.google.com'), event: 'book_open', label: 'книга (Google Drive)' },
  { test: (h) => h.includes('t.me/+VvkBk9x7J6cxNWQ6'), event: 'audiobook_open', label: 'аудиокнига (Telegram)' },
  { test: (h) => h.includes('t.me/medvedieva_anna'), event: 'contact_telegram', label: 'личка Анны' },
  { test: (h) => h.includes('youtube.com'), event: 'youtube_open', label: 'YouTube' },
  { test: (h) => h.includes('instagram.com'), event: 'instagram_open', label: 'Instagram' },
  { test: (h) => h.startsWith('https://t.me/'), event: 'telegram_open', label: 'Telegram (прочее)' },
];

/**
 * Разбирает клик по документу и, если это конверсионная внешняя ссылка,
 * отправляет соответствующее событие. Вынесено сюда (а не в onClick каждой
 * ссылки), потому что одни и те же ссылки повторяются в 14 местах кода —
 * при точечных обработчиках их легко забыть на новой странице.
 */
export function trackLinkClick(target: EventTarget | null): void {
  const el = target instanceof Element ? target.closest('a[href]') : null;
  if (!el) return;
  const href = el.getAttribute('href') ?? '';
  if (!href.startsWith('http')) return; // внутренние переходы считает page_view
  const match = LINK_EVENTS.find((e) => e.test(href));
  if (!match) return;
  track(match.event, { link_url: href, link_label: match.label });
}
