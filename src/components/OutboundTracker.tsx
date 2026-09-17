'use client';
import { useEffect } from 'react';
import { trackLinkClick } from '@/lib/analytics';

/**
 * Считает клики по внешним конверсионным ссылкам (книга, аудиокнига, личка
 * Анны, магазин, соцсети) одним слушателем на документ.
 *
 * Почему делегирование, а не onClick на каждой ссылке: одни и те же ссылки
 * повторяются в 14 местах на 6 страницах; при точечных обработчиках их
 * стабильно забывают проставить на новых блоках. Здесь же любая новая ссылка
 * на книгу или Telegram считается автоматически.
 *
 * Слушатель пассивный, в фазе всплытия — навигации не мешает.
 */
export default function OutboundTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => trackLinkClick(e.target);
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
