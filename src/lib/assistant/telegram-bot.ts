/**
 * Telegram-бот продаж (AI-ассистент Анны Медведевой в Telegram).
 *
 * Перенесён 15.10.2026 из Vercel-проекта `tg-bot-sales` (`src/bot.ts`).
 * Логика ответов сохранена дословно: команды /start, /help, /reset,
 * подсказки модели по цене, консультациям, Reality Intelligence и видео,
 * «страховочные» ссылки, разметка под HTML Telegram.
 *
 * Что изменилось при переносе:
 *  - токен — `SALES_BOT_TOKEN`, а не `TELEGRAM_BOT_TOKEN`: под этим именем
 *    сайт уже держит бота, который присылает ЗАЯВКИ (`/api/lead`), и одна
 *    переменная на два разных бота отправила бы заявки не туда;
 *  - бот создаётся лениво, при первом апдейте: без env сайт не падает
 *    (раньше был `process.exit(1)` — для отдельного процесса это нормально,
 *    для сайта нет);
 *  - промпт общий с окном чата (`./prompt`).
 *
 * ⚠️ История диалога хранится в памяти процесса. На Vercel (serverless) она
 * теряется между вызовами, на постоянном сервере живёт до перезапуска.
 */
import { Bot, type Context } from 'grammy';
import OpenAI from 'openai';
import { getModel, getSystemPrompt } from './prompt';

const WELCOME_MESSAGE =
  process.env.WELCOME_MESSAGE?.trim() ||
  'Здравствуйте! 👋\nЯ AI-ассистент **Анны Медведевой**.\n\nПомогу вам сориентироваться в направлениях **Reality DNA**: узнать больше об Анне и её методе.\n\nНапишите, что Вас сейчас интересует или с каким запросом вы пришли?';

/** Сколько последних сообщений (user+assistant) хранить в истории на чат. */
const MAX_HISTORY = 20;
/** Сколько первых ответов всегда завершать вовлекающим вопросом. */
const ENGAGE_FIRST_N = 4;
/** Контакт носителя кода — куда направлять за стоимостью, датами и условиями набора. */
const SUPPORT_CONTACT = '@medvedieva_anna';
const FIRST_STAGE_URL = 'https://anna-medvedeva.space/first-stage';
const CONSULTATION_URL = 'https://anna-medvedeva.space/consultation';
const VIDEO_REALITY_INTELLIGENCE = 'https://www.youtube.com/watch?v=i6vCzyWnE-o';
const YOUTUBE_CHANNEL = 'https://www.youtube.com/@medvedievaanna/videos';
const TELEGRAM_MAX_LEN = 4096;

function isPricingQuery(text: string): boolean {
  return /(стоимост|сколько стоит|ст[оó]ит\b|цен[аыу]|по[чс][её]м|прайс|оплат|рассрочк|расписан|дат[аыуе]|когда старт|когда набор|когда поток)/i.test(
    text,
  );
}
function isRealityIntelligenceQuery(text: string): boolean {
  return /(reality\s*intelligence|интеллект\s*реальност)/i.test(text);
}
function isVideoRequest(text: string): boolean {
  return /(видео|ролик|youtube|ютуб|канал|что посмотреть|посоветуй посмотреть)/i.test(text);
}
function isConsultationQuery(text: string): boolean {
  return /(консультац|сесси[яюию]|разбор запроса)/i.test(text);
}

type ChatMessage = { role: 'user' | 'assistant'; content: string };

/** История диалога на каждый чат (в памяти; при перезапуске сбрасывается). */
const histories = new Map<number, ChatMessage[]>();

function getHistory(chatId: number): ChatMessage[] {
  let h = histories.get(chatId);
  if (!h) {
    h = [];
    histories.set(chatId, h);
  }
  return h;
}

let botInstance: Bot | null = null;

/** Бот или `null`, если не заданы SALES_BOT_TOKEN / OPENAI_API_KEY. */
export function getSalesBot(): Bot | null {
  if (botInstance) return botInstance;
  const token = process.env.SALES_BOT_TOKEN;
  const apiKey = process.env.OPENAI_API_KEY;
  if (!token || !apiKey) return null;

  const openai = new OpenAI({ apiKey });
  const bot = new Bot(token);

  bot.command('start', (ctx) => {
    if (ctx.chat) histories.delete(ctx.chat.id);
    return ctx.reply(formatReply(WELCOME_MESSAGE), { parse_mode: 'HTML' });
  });

  bot.command('help', (ctx) =>
    ctx.reply(
      'Я AI-ассистент проекта Reality DNA. Помогу разобраться в методе Анны Медведевой, ' +
        'Академии, первой ступени и форматах консультаций.\n\n' +
        'Просто напишите свой вопрос. Команда /reset очистит историю диалога.',
    ),
  );

  bot.command('reset', (ctx) => {
    if (ctx.chat) histories.delete(ctx.chat.id);
    return ctx.reply('🧹 История диалога очищена.');
  });

  bot.on('message:text', async (ctx) => {
    const chatId = ctx.chat.id;
    const userText = ctx.message.text;
    const history = getHistory(chatId);

    history.push({ role: 'user', content: userText });

    // Показываем «печатает…», пока ждём ответ от модели.
    const typing = keepTyping(ctx);

    try {
      // Сколько ответов бот уже дал в этом чате (без учёта текущего).
      const assistantTurns = history.filter((m) => m.role === 'assistant').length;
      const consultation = isConsultationQuery(userText);
      // Про цену Академии/обучения → носитель кода. Для консультаций цена на сайте — это не сюда.
      const pricing = isPricingQuery(userText) && !consultation;
      const askedRI = isRealityIntelligenceQuery(userText);
      // Явная просьба видео (кроме случая RI — там даём конкретный ролик).
      const videoRequest = isVideoRequest(userText) && !askedRI;

      const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
        { role: 'system', content: getSystemPrompt() },
      ];

      if (consultation) {
        messages.push({
          role: 'system',
          content:
            'Пользователь спрашивает про консультацию. Кратко помоги сориентироваться по форматам. ' +
            `Обязательно дай ссылку на страницу консультаций: ${CONSULTATION_URL} ` +
            'и укажи, что там можно посмотреть стоимость и оплатить консультацию прямо на сайте.',
        });
      }

      if (pricing) {
        messages.push({
          role: 'system',
          content:
            'Пользователь спрашивает про стоимость или условия обучения. ' +
            'Назови конкретные условия первой ступени: стоимость 700$, длительность 10 недель. ' +
            `Добавь, что актуальная информация и запись — на странице первой ступени: ${FIRST_STAGE_URL}. ` +
            'Если вопрос касается стоимости 2-й или 3-й ступени — укажи контакт носителя кода: ' +
            SUPPORT_CONTACT +
            '. ' +
            'НЕ задавай уточняющих вопросов в этом ответе.',
        });
      }

      if (askedRI) {
        messages.push({
          role: 'system',
          content:
            'Пользователь спрашивает про Reality Intelligence. Кратко объясни суть простыми словами ' +
            `и мягко предложи посмотреть видео по теме: ${VIDEO_REALITY_INTELLIGENCE}`,
        });
      }

      if (videoRequest) {
        messages.push({
          role: 'system',
          content:
            'Пользователь интересуется видео. Мягко предложи посмотреть ролики на YouTube-канале Анны ' +
            `и дай ссылку: ${YOUTUBE_CHANNEL}. На канале много роликов на разные темы. Без давления, как вариант.`,
        });
      }

      // В начале диалога стараемся завершать ответ ОДНИМ вовлекающим вопросом.
      if (!pricing && assistantTurns < ENGAGE_FIRST_N) {
        messages.push({
          role: 'system',
          content:
            'Сейчас начало диалога. По возможности заверши ответ ОДНИМ коротким, ' +
            'естественным и вовлекающим уточняющим вопросом, чтобы мягко продолжить разговор. ' +
            'СТРОГО: не больше одного вопроса в сообщении, никогда не задавай два и более вопроса подряд. ' +
            'Если ты направляешь пользователя за стоимостью, датами или деталями к носителю кода (@medvedieva_anna) — ' +
            'НЕ добавляй вовлекающий вопрос, заверши ответ мягко и спокойно.',
        });
      }

      messages.push(...history);

      const completion = await openai.chat.completions.create({
        model: getModel(),
        messages,
      });

      let raw = completion.choices[0]?.message?.content?.trim() || '';

      // Страховки: нужная ссылка обязательно попадает в ответ.
      if (raw && pricing && !raw.includes(FIRST_STAGE_URL)) {
        raw += `\n\nАктуальная информация и запись — на сайте: ${FIRST_STAGE_URL}`;
      }
      if (raw && askedRI && !raw.includes(VIDEO_REALITY_INTELLIGENCE)) {
        raw += `\n\nЕсли интересно, можно посмотреть короткое видео на эту тему: ${VIDEO_REALITY_INTELLIGENCE}`;
      }
      if (raw && consultation && !raw.includes(CONSULTATION_URL)) {
        raw += `\n\nПосмотреть форматы, стоимость и оплатить консультацию можно на сайте: ${CONSULTATION_URL}`;
      }
      if (raw && videoRequest && !raw.includes('youtube.com') && !raw.includes('youtu.be')) {
        raw += `\n\nУ Анны есть YouTube-канал с роликами на разные темы — можно посмотреть: ${YOUTUBE_CHANNEL}`;
      }

      const reply = raw ? formatReply(raw) : '🤔 Пустой ответ от модели.';

      // В историю кладём ИСХОДНЫЙ текст (без HTML), чтобы модель не копировала теги.
      history.push({ role: 'assistant', content: raw || reply });
      trimHistory(history);

      await sendLong(ctx, reply);
    } catch (err) {
      // Откатываем добавленное сообщение пользователя, чтобы не копить «висящие» turn'ы.
      history.pop();
      console.error('[sales-bot] ошибка обращения к OpenAI:', err);
      await ctx.reply('⚠️ Не удалось получить ответ. Попробуйте ещё раз чуть позже.');
    } finally {
      typing.stop();
    }
  });

  bot.catch((err) => console.error('[sales-bot] ошибка бота:', err.error));

  botInstance = bot;
  return bot;
}

// ── Вспомогательные функции ──────────────────────────────────────────────────

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Текст модели → HTML для Telegram (parse_mode: "HTML").
 * **слово** / __слово__ → жирный; markdown-заголовки убираются; списки → тире «—».
 */
function formatReply(text: string): string {
  // Если модель прислала готовые HTML-теги — сначала приводим их к markdown,
  // чтобы не задвоить экранирование и не показать теги «сырыми».
  let t = text
    // [\s\S] вместо флага `s` (target проекта его не допускает) — то же поведение.
    .replace(/<a\s+href="([^"]+)"\s*>([\s\S]*?)<\/a>/gi, '[$2]($1)')
    .replace(/<\/?(b|strong)>/gi, '**')
    .replace(/<\/?(i|em)>/gi, '')
    .replace(/<\/?[a-z][^>]*>/gi, '');

  t = escapeHtml(t);
  t = t.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>');
  t = t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/__(.+?)__/g, '<b>$1</b>');
  t = t.replace(/```([\s\S]*?)```/g, '<code>$1</code>').replace(/`([^`]+)`/g, '<code>$1</code>');
  t = t.replace(/^\s{0,3}#{1,6}\s+/gm, '');
  t = t.replace(/^\s*[-*•]\s+/gm, '— ');
  // Каждое новое предложение — с новой строки (не трогаем «1. » в списках).
  t = t.replace(/(?<![0-9])([.!?]+)[ \t]+(?=[«"“A-ZА-ЯЁ])/g, '$1\n');
  t = t.replace(/\n{3,}/g, '\n\n');
  return t.trim();
}

/** Убирает HTML-теги (запасной вариант, если Telegram отверг разметку). */
function stripHtml(s: string): string {
  return s
    .replace(/<\/?[a-z][^>]*>/gi, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

/** Индикатор «печатает…» (Telegram сбрасывает его через ~5 секунд). */
function keepTyping(ctx: Context) {
  const send = () => ctx.replyWithChatAction('typing').catch(() => {});
  send();
  const interval = setInterval(send, 4500);
  return { stop: () => clearInterval(interval) };
}

/** Обрезает историю до MAX_HISTORY последних сообщений, не начиная с assistant. */
function trimHistory(history: ChatMessage[]) {
  if (history.length <= MAX_HISTORY) return;
  history.splice(0, history.length - MAX_HISTORY);
  while (history.length && history[0].role !== 'user') history.shift();
}

/** Длинный ответ режется по лимиту Telegram; при отказе разметки — обычным текстом. */
async function sendLong(ctx: Context, html: string) {
  for (let i = 0; i < html.length; i += TELEGRAM_MAX_LEN) {
    const chunk = html.slice(i, i + TELEGRAM_MAX_LEN);
    try {
      await ctx.reply(chunk, { parse_mode: 'HTML' });
    } catch {
      await ctx.reply(stripHtml(chunk));
    }
  }
}
