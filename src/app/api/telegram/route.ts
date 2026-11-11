/**
 * POST /api/telegram — вебхук Telegram-бота продаж (логика — `@/lib/assistant/telegram-bot`).
 *
 * Перенесено 15.10.2026 из Vercel-проекта `tg-bot-sales` (`api/webhook.ts`).
 * ⚠️ Пока Telegram шлёт апдейты на СТАРЫЙ адрес (123-theta-plum.vercel.app/api/webhook).
 * Этот маршрут начнёт работать после `setWebhook` на
 * https://anna-medvedeva.space/api/telegram — порядок переключения в CLAUDE.md.
 *
 * Env: SALES_BOT_TOKEN, OPENAI_API_KEY — без них маршрут отвечает 503.
 * SALES_BOT_WEBHOOK_SECRET (необязательно): если задан, принимаются только
 * запросы с заголовком X-Telegram-Bot-Api-Secret-Token — его ставит сам
 * Telegram, когда секрет передан в setWebhook (`secret_token`). Без проверки
 * любой, кто знает адрес, мог бы слать боту поддельные апдейты и тратить
 * лимит OpenAI.
 */
import { getSalesBot } from '@/lib/assistant/telegram-bot';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export async function GET() {
  return new Response(getSalesBot() ? 'Webhook active' : 'Bot is not configured', {
    status: getSalesBot() ? 200 : 503,
  });
}

export async function POST(req: Request) {
  const secret = process.env.SALES_BOT_WEBHOOK_SECRET;
  if (secret && req.headers.get('x-telegram-bot-api-secret-token') !== secret) {
    return Response.json({ ok: false }, { status: 401 });
  }

  const bot = getSalesBot();
  if (!bot) return Response.json({ ok: false, error: 'not configured' }, { status: 503 });

  try {
    const update = await req.json();
    await bot.init();
    // Ждём полной обработки, как и прежний обработчик: ответ модели
    // приходит за секунды, а Telegram ждёт ответа на вебхук до ~60 с.
    await bot.handleUpdate(update);
    return Response.json({ ok: true });
  } catch (err) {
    console.error('[api/telegram] ошибка:', err);
    return Response.json({ ok: false }, { status: 500 });
  }
}
