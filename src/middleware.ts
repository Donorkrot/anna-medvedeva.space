import { NextRequest, NextResponse } from 'next/server';
import { PREFIXED_LOCALES, DEFAULT_LOCALE } from '@/lib/i18n';

/**
 * Локаль-маршрутизация (схема «скрытая локаль по умолчанию»):
 *  - /ua/*, /en/*  → проходят как есть (app/[lang]/* с lang=ua|en);
 *  - /auth/*       → проходят как есть (route-обработчики вне [lang]);
 *  - всё остальное → незаметно переписывается на /ru/* (URL не меняется).
 *
 * ВАЖНО: middleware намеренно СИНХРОННЫЙ и не делает сетевых вызовов.
 * Раньше здесь вызывался `supabase.auth.getUser()` для refresh сессии, но при
 * недоступном Supabase (проект удалён/на паузе/сетевой сбой) этот вызов висел
 * до лимита Vercel и обрывал КАЖДУЮ страницу с 504 MIDDLEWARE_INVOCATION_TIMEOUT.
 * Refresh сессии должен жить в route-хендлерах/клиентском коде, а не
 * блокировать рендер всего сайта. Не возвращать сюда сетевые вызовы.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const seg = pathname.split('/')[1] ?? '';

  // Префиксные локали и /auth/* — отдаём как есть.
  if ((PREFIXED_LOCALES as readonly string[]).includes(seg) || seg === 'auth') {
    return NextResponse.next();
  }

  // Локаль по умолчанию — внутренний rewrite на /ru<path>, URL без префикса.
  const url = req.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    // всё, кроме: api, _next/static, _next/image, файлов с точкой (расширением)
    '/((?!api|_next/static|_next/image|.*\\..*).*)',
  ],
};
