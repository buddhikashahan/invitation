/**
 * Collect RSVPs and wishes in a Google Sheet.
 *
 * 1. Create a Google Sheet → Extensions → Apps Script.
 * 2. Paste this whole file, then Save.
 * 3. Deploy → New deployment → type "Web app"
 *      Execute as: Me      Who has access: Anyone
 * 4. Copy the Web app URL (ends in /exec) into js/config.js → submitEndpoint.
 *
 * Two tabs are created automatically: "RSVP" and "Wishes".
 */
function doGet(e) {
  const p = e.parameter || {};
  const isWish = p.formName === "wish";
  const sheetName = isWish ? "Wishes" : "RSVP";
  const headers = isWish
    ? ["Time", "Name", "Message", "Language", "Invited As"]
    : ["Time", "Name", "Attending", "Guests", "Phone", "Dietary Notes", "Language", "Invited As"];

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }

  const row = headers.map((h) => (h === "Time" ? new Date() : p[h] || ""));
  sheet.appendRow(row);

  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
