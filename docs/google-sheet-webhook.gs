/**
 * Вебхук для приёма регистраций с сайта anna-medvedeva.space.
 * Вставить в Google Таблицу: Расширения → Apps Script → вставить этот код →
 * Развернуть → Новое развёртывание → Веб-приложение:
 *   - Выполнять от имени: от моего имени
 *   - У кого есть доступ: у всех
 * Скопировать URL веб-приложения → это значение env GOOGLE_SHEET_WEBHOOK_URL.
 *
 * В таблицу пишутся: дата, имя, email, язык. Паролей здесь нет и быть не должно.
 */
function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

  // Шапка при первом запуске
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Дата', 'Имя', 'Email', 'Язык']);
  }

  sheet.appendRow([
    new Date(data.date || Date.now()),
    data.name || '',
    data.email || '',
    (data.lang || '').toUpperCase(),
  ]);

  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
