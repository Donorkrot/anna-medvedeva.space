'use client';
import { createContext, useContext, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import t, { Lang, TranslationKey } from '@/lib/translations';
import { localizePath, stripLocale } from '@/lib/i18n';

type LangCtx = { lang: Lang; setLang: (l: Lang) => void };
const LanguageContext = createContext<LangCtx>({ lang: 'ru', setLang: () => {} });

/**
 * Локаль теперь приходит из URL-маршрута (param [lang]), а не из localStorage —
 * это даёт серверный рендер контента на нужном языке (SEO). Переключение языка
 * = навигация на локализованный URL текущей страницы.
 */
export function LanguageProvider({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  // CSS-хуки на язык (некоторые мобильные оверрайды зависят от длины строк,
  // различной по языкам). Дублируем серверный data-lang на клиенте.
  useEffect(() => {
    document.documentElement.setAttribute('data-lang', lang);
  }, [lang]);

  const setLang = (l: Lang) => {
    if (l === lang) return;
    const { path } = stripLocale(pathname); // голый путь без префикса локали
    router.push(localizePath(path, l));
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  const { lang, setLang } = useContext(LanguageContext);
  /* ⚠️ `t[lang]` может не существовать, и это НЕ гипотетический случай.
     Сегмент `[lang]` динамический, поэтому любой путь с точкой (`/foo.txt`)
     проходит мимо middleware — его matcher исключает такие пути, чтобы не
     ломать статику из `public/` — и совпадает с `app/[lang]/page.tsx` со
     значением lang="foo.txt". Без этой проверки рендер падал на первом же
     `tr()` в шапке: «Cannot read properties of undefined (reading
     'a11y_menu')» → HTTP 500 вместо 404 (чинилось 10.10.2026 вместе с
     guard'ом в `[lang]/layout.tsx`, который теперь отдаёт настоящий 404). */
  const dict = t[lang] ?? t['ru'];
  const tr = (key: TranslationKey): string => (dict[key] ?? t['ru'][key]) as string;
  return { lang, setLang, tr };
}
