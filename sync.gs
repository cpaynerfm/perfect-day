/**
 * Perfect Day — habit log sync endpoint (Google Apps Script).
 *
 * Receives closed-out days from the Perfect Day app and writes them into the
 * spreadsheet this script is bound to. The morning brief reads that sheet.
 *
 * Write-only by design: doGet never returns log data, so the endpoint URL
 * alone cannot be used to read the record.
 *
 * Setup: see SYNC-SETUP.md
 */
const SHEET_NAME = 'Log';
// New columns go on the END. Inserting one in the middle would leave every
// row written before the change misaligned under the new headers.
const HEADERS = ['date', 'closed_out', 'top_three_done', 'habit_score', 'habit_total',
                 'perfect_day', 'appointments', 'linkedin_actions', 'synced_at',
                 'set_top_three_for_next_day'];

function doPost(e) {
  // Apps Script runs web-app requests concurrently. Without this lock two
  // overlapping syncs can read the same row indices, then one re-sorts the
  // sheet underneath the other and setValues() lands on the wrong day.
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
  } catch (busy) {
    return json({ ok: false, error: 'busy' });
  }
  try {
    const days = (JSON.parse(e.postData.contents) || {}).days;
    if (!Array.isArray(days) || !days.length) return json({ ok: true, written: 0 });
    // one request should never carry more than a few years of days; a cap
    // keeps a malformed or hostile payload from bloating the sheet
    if (days.length > 1000) return json({ ok: false, error: 'too many days' });

    const sh = getSheet();
    const last = sh.getLastRow();
    const dates = last > 1
      ? sh.getRange(2, 1, last - 1, 1).getDisplayValues().map(function (r) { return String(r[0]); })
      : [];

    let written = 0;
    days.forEach(function (d) {
      if (!d || !/^\d{4}-\d{2}-\d{2}$/.test(String(d.date))) return;
      const row = [String(d.date), d.closed ? 1 : 0, d.won ? 1 : 0,
                   Number(d.score) || 0, Number(d.total) || 0, d.perfect ? 1 : 0,
                   Number(d.appointments) || 0, Number(d.linkedin) || 0, new Date(),
                   d.setTopThree ? 1 : 0];
      const i = dates.indexOf(String(d.date));
      if (i >= 0) {
        sh.getRange(i + 2, 1, 1, row.length).setValues([row]);
      } else {
        sh.appendRow(row);
        dates.push(String(d.date));
      }
      written++;
    });

    if (written) sh.getRange(2, 1, sh.getLastRow() - 1, HEADERS.length).sort({ column: 1, ascending: true });
    return json({ ok: true, written: written });
  } catch (err) {
    // detail goes to the script's own log, not to the caller: exception text
    // can carry sheet names and row counts
    console.error(err);
    return json({ ok: false, error: 'write failed' });
  } finally {
    lock.releaseLock();
  }
}

// Deliberately returns no log data — this endpoint only accepts writes.
function doGet() {
  return json({ ok: true, msg: 'Perfect Day sync endpoint. POST only.' });
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  } else {
    // bring the header row forward when columns are added to an existing sheet
    const cur = sh.getRange(1, 1, 1, HEADERS.length).getValues()[0];
    const match = HEADERS.every(function (h, i) { return String(cur[i]) === h; });
    if (!match) sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  }
  // Keep column A as literal text. Left as a date value, Sheets reformats
  // '2026-08-14' to the locale display ('8/14/2026'), the existing-row lookup
  // stops matching, and every sync appends a duplicate row.
  sh.getRange('A2:A').setNumberFormat('@');
  return sh;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
