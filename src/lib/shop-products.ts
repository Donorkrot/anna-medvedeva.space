/**
 * Каталог интернет-магазина — записи расстановок и курсы Анны Медведевой.
 *
 * Пока это статический массив: товаров мало, они меняются редко, а подключать
 * БД до того, как собрана витрина, смысла нет. Структура нарочно плоская и
 * локализованная по полям — когда каталог переедет в БД/CMS, форма записи
 * останется той же, поменяется только источник.
 *
 * Тексты карточек — из Figma-макета витрины (node 883:1256). Многоточия в
 * excerpt стоят в самом макете: это анонс, полный текст живёт на странице
 * товара.
 *
 * ⚠️ UA/EN-описания — черновой перевод с RU, ждут вычитки заказчицы.
 */
import type { Lang } from '@/lib/translations';

/** Тип продукта — определяет надпись в шапке карточки и фильтр в панели.
 *  `book` кнопки в фильтре не имеет (так просила заказчица): книга видна во
 *  «Все» и в «Бесплатные», отдельного раздела под неё нет. */
export type ShopProductKind = 'constellation' | 'course' | 'webinar' | 'book';

/** Строка во всех трёх локалях сайта. */
export type Localized = Record<Lang, string>;

export interface ShopProduct {
  /** Стабильный slug: ляжет в URL страницы товара и в платёжный заказ. */
  id: string;
  kind: ShopProductKind;
  /** Название товара: выводится в карточке под типом, по нему идёт поиск. */
  title: Localized;
  /** Вторая строка карточки: длительность записи или состав курса. */
  meta: Localized;
  /** Анонс в карточке. */
  excerpt: Localized;
  /** Цена в евро — валюта витрины по макету. `0` = бесплатный продукт: в
   *  карточке вместо суммы выводится «Бесплатно», и он попадает в фильтр
   *  «Бесплатные». */
  priceEur: number;
  /** Обложка 1:1 — десктоп и планшет. */
  image: string;
  /** Отдельный кадр под мобильную карточку: там обложка не квадратная, а 2:1,
   *  и у квадрата обрезались бы верх и низ. Не задан — берётся `image`. */
  imageMobile?: string;
  /** Внешняя ссылка на сам материал. Пока нет страниц товаров, бесплатные
   *  материалы открываются по ней прямо из карточки. */
  href?: string;
  /** Платёжная страница WayForPay. На неё ведут все кнопки «Получить доступ»
   *  (hero, блок 2 на телефоне и CTA-полоса лендинга) и «Оплатить» на витрине.
   *  Ссылки заводит заказчик в кабинете WayForPay — здесь их только
   *  подставляют. Не задана — кнопка остаётся неактивной (у книги её нет:
   *  материал бесплатный и открывается по `href`). */
  payUrl?: string;
}

/** Книга «ДНК Реальности» — та же папка, что в подвале сайта и на /links. */
const BOOK_URL = 'https://drive.google.com/drive/folders/1V5KF6JG-TGjbRFOk_Y0n7wxdmd0SG49V';

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'proyavlennost',
    kind: 'constellation',
    title: {
      ru: 'Проявленность',
      ua: 'Проявленість',
      en: 'Visibility',
    },
    meta: {
      ru: 'Длительность · 1 ч 46 мин',
      ua: 'Тривалість · 1 год 46 хв',
      en: 'Duration · 1 h 46 min',
    },
    excerpt: {
      ru: 'Как проявляться в мир, оставаясь собой? Как выдерживать реакцию мира и не...',
      ua: 'Як проявлятися у світ, залишаючись собою? Як витримувати реакцію світу і не...',
      en: 'How to show up in the world while staying yourself? How to hold the world’s reaction and not...',
    },
    priceEur: 20,
    payUrl: 'https://secure.wayforpay.com/payment/proyavlennost',
    image: '/images/shop/shop-card-proyavlennost-v1.png',
    imageMobile: '/images/shop/shop-card-proyavlennost-mobile-v1.png',
  },
  {
    id: 'zrelaya-seksualnost',
    kind: 'constellation',
    title: {
      ru: 'Зрелая сексуальность',
      ua: 'Зріла сексуальність',
      en: 'Mature sexuality',
    },
    meta: {
      ru: 'Длительность · 1 ч 51 мин',
      ua: 'Тривалість · 1 год 51 хв',
      en: 'Duration · 1 h 51 min',
    },
    excerpt: {
      ru: 'Что на самом деле представляет собой сексуальная энергия и как она может...',
      ua: 'Що насправді являє собою сексуальна енергія і як вона може...',
      en: 'What sexual energy actually is and how it can...',
    },
    priceEur: 20,
    payUrl: 'https://secure.wayforpay.com/payment/zrelostfix',
    image: '/images/shop/shop-card-sexualnost-v1.png',
    imageMobile: '/images/shop/shop-card-sexualnost-mobile-v1.png',
  },
  {
    id: 'dary-smerti',
    kind: 'constellation',
    title: {
      ru: 'Дары Смерти',
      ua: 'Дари Смерті',
      en: 'The Gifts of Death',
    },
    meta: {
      ru: 'Длительность · 1 ч 14 мин',
      ua: 'Тривалість · 1 год 14 хв',
      en: 'Duration · 1 h 14 min',
    },
    excerpt: {
      ru: 'Тема, которая меняет всё, если начать исследовать её с любопытством...',
      ua: 'Тема, яка змінює все, якщо почати досліджувати її з цікавістю...',
      en: 'A theme that changes everything once you start exploring it with curiosity...',
    },
    priceEur: 20,
    payUrl: 'https://secure.wayforpay.com/payment/darofdeath',
    image: '/images/shop/shop-card-dary-smerti-v1.png',
    imageMobile: '/images/shop/shop-card-dary-smerti-mobile-v1.png',
  },
  {
    id: 'stan-toy-samoy',
    kind: 'course',
    title: {
      ru: 'Стань ТОЙ самой',
      ua: 'Стань ТІЄЮ самою',
      en: 'Become THAT woman',
    },
    meta: {
      ru: '4 видео записи',
      ua: '4 відеозаписи',
      en: '4 video recordings',
    },
    excerpt: {
      ru: 'Терапевтические встречи, которые разбирают тему отношений со всех сторон.',
      ua: 'Терапевтичні зустрічі, які розбирають тему стосунків з усіх боків.',
      en: 'Therapeutic sessions that explore relationships from every angle.',
    },
    priceEur: 80,
    payUrl: 'https://secure.wayforpay.com/payment/youaretheone',
    image: '/images/shop/shop-card-stan-toy-v1.png',
    imageMobile: '/images/shop/shop-card-stan-toy-mobile-v1.png',
  },
  /* Бесплатные видео (14.10.2026, просьба заказчика). Кнопка — «Смотреть».
     Обложки прислал заказчик (1254×1254). Видео открываются по `href`:
     вебинар — YouTube, курс — пост в закрытом Telegram-канале (`t.me/c/…`). */
  {
    id: 'kak-nayti-togo-samogo',
    kind: 'webinar',
    title: {
      ru: 'Как найти ТОГО самого',
      ua: 'Як знайти ТОГО самого',
      en: 'How to find THE ONE',
    },
    meta: {
      ru: 'Длительность · 1 ч',
      ua: 'Тривалість · 1 год',
      en: 'Duration · 1 h',
    },
    excerpt: {
      ru: 'Чего на самом деле мы хотим, когда ищем того самого.',
      ua: 'Чого насправді ми хочемо, коли шукаємо того самого.',
      en: 'What we really want when we search for the one.',
    },
    priceEur: 0,
    image: '/images/shop/shop-card-kak-nayti-togo-v1.png',
    imageMobile: '/images/shop/shop-card-kak-nayti-togo-mobile-v1.png',
    href: 'https://www.youtube.com/watch?v=Ie-Ps2AXtD8',
  },
  {
    id: 'zhertva-borba-spravedlivost',
    kind: 'course',
    title: {
      ru: 'Жертва, борьба, справедливость',
      ua: 'Жертва, боротьба, справедливість',
      en: 'Victim, struggle, justice',
    },
    meta: {
      ru: '4 видеозаписи',
      ua: '4 відеозаписи',
      en: '4 video recordings',
    },
    excerpt: {
      ru: 'Выход из программ жертвы, борьбы и справедливости.',
      ua: 'Вихід із програм жертви, боротьби та справедливості.',
      en: 'Breaking free from the victim, struggle and justice programs.',
    },
    priceEur: 0,
    image: '/images/shop/shop-card-zhertva-borba-v1.png',
    imageMobile: '/images/shop/shop-card-zhertva-borba-mobile-v1.png',
    href: 'https://t.me/c/4377085267/9',
  },
  {
    id: 'dnk-realnosti-kniga',
    kind: 'book',
    title: {
      ru: 'ДНК Реальности',
      ua: 'ДНК Реальності',
      en: 'Reality DNA',
    },
    meta: {
      ru: 'Книга · читать бесплатно',
      ua: 'Книга · читати безкоштовно',
      en: 'Book · read for free',
    },
    excerpt: {
      ru: 'Описание того, как функционирует наша реальность.',
      ua: 'Опис того, як функціонує наша реальність.',
      en: 'A description of how our reality works.',
    },
    priceEur: 0,
    image: '/images/shop/shop-card-dna-book-v1.png',
    imageMobile: '/images/shop/shop-card-dna-book-mobile-v1.png',
    href: BOOK_URL,
  },
];

export default SHOP_PRODUCTS;
