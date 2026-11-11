/**
 * Системный промпт AI-ассистента Анны Медведевой.
 *
 * Перенесён 15.10.2026 из отдельного Vercel-проекта `tg-bot-sales`
 * (123-theta-plum.vercel.app) — там же он лежал файлом `prompts/system-prompt.md`.
 * Общий для окна чата на сайте и для Telegram-бота продаж.
 *
 * Файл читается с диска, а не импортируется строкой: так его удобно править
 * как обычный текст. ⚠️ Поэтому он перечислен в `outputFileTracingIncludes`
 * в next.config.mjs — без этого Vercel не положит .md в серверную функцию.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const PROMPT_PATH = join(process.cwd(), 'src', 'lib', 'assistant', 'system-prompt.md');
const FALLBACK = 'Ты — AI-ассистент Анны Медведевой.';

let cached: string | null = null;

export function getSystemPrompt(): string {
  if (cached) return cached;
  try {
    const text = readFileSync(PROMPT_PATH, 'utf8').trim();
    cached = text || FALLBACK;
  } catch (err) {
    console.error('[assistant] не удалось прочитать системный промпт:', err);
    cached = FALLBACK;
  }
  return cached;
}

/** Модель OpenAI: та же переменная и то же значение по умолчанию, что у бота. */
export function getModel(): string {
  return process.env.OPENAI_MODEL?.trim() || 'gpt-4o-mini';
}
