/**
 * POST /api/chat — ответы AI-ассистента в окне чата на сайте (`ChatWidget`).
 *
 * Перенесено 15.10.2026 из Vercel-проекта `tg-bot-sales` (`api/chat.ts`)
 * без изменения поведения: тот же промпт, модель, лимиты и формат потока.
 * CORS больше не нужен — окно чата и обработчик живут на одном домене.
 *
 * Протокол (его разбирает ChatWidget):
 *   запрос  — { message: string, history?: { role: 'user'|'assistant', content }[] }
 *   ответ   — text/event-stream: `data: {"text": "..."}` по кускам,
 *             при сбое `data: {"error": "..."}`, в конце `data: [DONE]`.
 *
 * Env: OPENAI_API_KEY (обязательно), OPENAI_MODEL (необязательно).
 */
import OpenAI from 'openai';
import { getModel, getSystemPrompt } from '@/lib/assistant/prompt';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

type Message = { role: 'user' | 'assistant'; content: string };

/** Сколько последних реплик истории уходит в модель — как у прежнего бота. */
const MAX_HISTORY = 20;
const MAX_TOKENS = 1200;
const ERROR_TEXT = 'Ошибка сервера. Попробуйте позже.';

function sanitizeHistory(raw: unknown): Message[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (m): m is Message =>
        !!m &&
        typeof m === 'object' &&
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.content === 'string',
    )
    .slice(-MAX_HISTORY)
    .map((m) => ({ role: m.role, content: m.content }));
}

export async function POST(req: Request) {
  let body: { message?: unknown; history?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Bad JSON' }, { status: 400 });
  }

  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!message) {
    return Response.json({ error: 'Missing message' }, { status: 400 });
  }

  const encoder = new TextEncoder();
  const sse = (payload: unknown) => encoder.encode(`data: ${JSON.stringify(payload)}\n\n`);

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        if (!process.env.OPENAI_API_KEY) throw new Error('OPENAI_API_KEY is not set');
        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
        const completion = await openai.chat.completions.create({
          model: getModel(),
          messages: [
            { role: 'system', content: getSystemPrompt() },
            ...sanitizeHistory(body.history),
            { role: 'user', content: message },
          ],
          stream: true,
          max_tokens: MAX_TOKENS,
        });
        for await (const chunk of completion) {
          const text = chunk.choices[0]?.delta?.content;
          if (text) controller.enqueue(sse({ text }));
        }
      } catch (err) {
        console.error('[api/chat] ошибка:', err);
        controller.enqueue(sse({ error: ERROR_TEXT }));
      }
      controller.enqueue(encoder.encode('data: [DONE]\n\n'));
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      // nginx на будущем VPS иначе копит поток и отдаёт ответ одним куском.
      'X-Accel-Buffering': 'no',
    },
  });
}
