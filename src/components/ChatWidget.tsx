'use client';
import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { stripLocale } from '@/lib/i18n';

interface ChatMessage {
  role: 'user' | 'bot';
  content: string;
  streaming?: boolean;
}

/* С 15.10.2026 у сайта есть свой обработчик чата — /api/chat (перенесён из
   Vercel-проекта tg-bot-sales). ⚠️ По умолчанию окно пока ходит к СТАРОМУ
   адресу: своему обработчику нужен OPENAI_API_KEY в env, а его на проде ещё
   нет, и любой push сломал бы чат. Переключение — заменить значение ниже на
   '/api/chat' после того, как ключ заведён (порядок в CLAUDE.md, «AI-ассистент»).
   Локально проверить новый обработчик: NEXT_PUBLIC_CHAT_API_URL=/api/chat. */
const CHAT_API = process.env.NEXT_PUBLIC_CHAT_API_URL ?? 'https://123-theta-plum.vercel.app/api/chat';

const WELCOME: ChatMessage = {
  role: 'bot',
  content: 'Здравствуйте! 👋\nЯ AI-ассистент Анны Медведевой.\n\nПомогу вам сориентироваться в направлениях Reality DNA: узнать больше об Анне и её методе.\n\nНапишите, что Вас сейчас интересует или с каким запросом вы пришли?',
};

function renderContent(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i}>{bold[1]}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className="chat-link">{link[1]}</a>;
    return <span key={i}>{part}</span>;
  });
}

export default function ChatWidget() {
  const pathname = usePathname();
  /** /links — навигационная страница: там только кнопки-ссылки, виджет чата
   *  по просьбе заказчика не показываем (он перекрывал правый нижний угол). */
  const isLinksPage = stripLocale(pathname).path === '/links';
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  async function send() {
    const msg = input.trim();
    if (!msg || loading) return;

    setInput('');
    if (inputRef.current) inputRef.current.style.height = 'auto';
    setLoading(true);

    const history = messages
      .filter(m => !m.streaming)
      .map(m => ({ role: m.role === 'bot' ? 'assistant' as const : 'user' as const, content: m.content }));

    setMessages(prev => [
      ...prev,
      { role: 'user', content: msg },
      { role: 'bot', content: '', streaming: true },
    ]);

    try {
      const res = await fetch(CHAT_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg, history }),
      });

      if (!res.ok || !res.body) throw new Error('Network error');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      outer: while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const data = line.slice(6).trim();
          if (data === '[DONE]') break outer;
          try {
            const parsed = JSON.parse(data) as { text?: string; error?: string };
            if (parsed.text) {
              setMessages(prev => {
                const arr = [...prev];
                const last = arr[arr.length - 1];
                if (last?.role === 'bot') arr[arr.length - 1] = { ...last, content: last.content + parsed.text };
                return arr;
              });
            }
            if (parsed.error) {
              setMessages(prev => {
                const arr = [...prev];
                arr[arr.length - 1] = { role: 'bot', content: parsed.error! };
                return arr;
              });
              break outer;
            }
          } catch { /* ignore parse errors */ }
        }
      }
    } catch {
      setMessages(prev => {
        const arr = [...prev];
        arr[arr.length - 1] = { role: 'bot', content: 'Произошла ошибка. Попробуйте позже.' };
        return arr;
      });
    }

    setMessages(prev => {
      const arr = [...prev];
      const last = arr[arr.length - 1];
      if (last?.role === 'bot' && last.streaming) arr[arr.length - 1] = { ...last, streaming: false };
      return arr;
    });
    setLoading(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  function handleInput(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
  }

  // Хуки выше вызваны безусловно — ранний выход только перед рендером.
  if (isLinksPage) return null;

  return (
    <div className="chat-widget">
      {open && (
        <div className="chat-window" role="dialog" aria-label="Чат с AI-ассистентом">
          <div className="chat-header">
            <span className="chat-header-title">Ai<span className="chat-online-dot" aria-label="онлайн" /></span>
            <button className="chat-close" onClick={() => setOpen(false)} aria-label="Закрыть чат">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M13 1L1 13M1 1L13 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg chat-msg--${m.role}`}>
                <div className="chat-msg-content">
                  {m.streaming && !m.content ? (
                    <span className="chat-typing"><span/><span/><span/></span>
                  ) : (
                    renderContent(m.content)
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="chat-input-area">
            <textarea
              ref={inputRef}
              className="chat-input"
              value={input}
              onChange={handleInput}
              onKeyDown={handleKeyDown}
              placeholder="Написать сообщение..."
              rows={1}
              disabled={loading}
              aria-label="Сообщение"
            />
            <button
              className="chat-send"
              onClick={send}
              disabled={loading || !input.trim()}
              aria-label="Отправить"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      )}

      <button
        className={`chat-btn${open ? ' chat-btn--open' : ''}`}
        onClick={() => setOpen(o => !o)}
        aria-label={open ? 'Закрыть чат' : 'Открыть чат с ассистентом'}
        aria-expanded={open}
      >
        <span className="chat-btn-glow" aria-hidden="true" />
        <svg className="chat-btn-icon chat-btn-icon--open" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <span className="chat-btn-icon chat-btn-icon--chat chat-btn-ai" aria-hidden="true">Ai</span>
      </button>
    </div>
  );
}
