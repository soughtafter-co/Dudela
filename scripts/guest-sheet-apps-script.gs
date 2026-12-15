/**
 * Dudela Podcast Guests: receives /partners form submissions.
 *
 * Paste this into the "Dudela Podcast Guests" sheet (Extensions > Apps Script),
 * run setup() once (it creates the TOKEN), deploy as a web app, and put the /exec URL and
 * the same token into Cloudflare as GUEST_SHEET_WEBHOOK_URL and
 * GUEST_SHEET_WEBHOOK_TOKEN. src/pages/api/partner-inquiry.ts posts here.
 *
 * Each submission:
 *   1. lands untouched on the Submissions tab (nobody edits that tab), and
 *   2. gets a "New" row on the Scoring tab, where John and Mike score it and
 *      change Status. Status lives only on Scoring; the Dashboard reads it.
 */

const SUBMISSION_FIELDS = [
  'timestamp', 'type', 'name', 'email', 'organization', 'website', 'package',
  'topic', 'howFound', 'foundDetail', 'timing', 'source',
];

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: 'bad json' });
  }
  const token = PropertiesService.getScriptProperties().getProperty('TOKEN');
  if (!token || data.token !== token) return json_({ ok: false, error: 'bad token' });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const when = data.timestamp ? new Date(data.timestamp) : new Date();

    ss.getSheetByName('Submissions').appendRow(
      SUBMISSION_FIELDS.map(function (k) { return k === 'timestamp' ? when : clean_(data[k]); })
    );

    const scoring = ss.getSheetByName('Scoring');
    const row = firstEmptyRow_(scoring);
    // Date in | Name | Type | What they want to talk about | John | Michael | Total | Status | Next step | Email
    scoring.getRange(row, 1, 1, 10).setValues([[
      when, clean_(data.name), typeName_(data.type), clean_(data.topic), '', '',
      '=IF(AND(ISNUMBER(E' + row + '),ISNUMBER(F' + row + ')),E' + row + '+F' + row + ',"")',
      'New', '', clean_(data.email),
    ]]);
    scoring.getRange(row, 1).setNumberFormat('mmm d');
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// Visit the /exec URL in a browser to check the deployment is live.
function doGet() {
  return json_({ ok: true, service: 'dudela-guest-sheet' });
}

function firstEmptyRow_(sheet) {
  // Column B (Name) decides where the list ends, so formatting below it doesn't count.
  const names = sheet.getRange('B:B').getValues();
  for (let i = 1; i < names.length; i++) if (names[i][0] === '') return i + 1;
  return names.length + 1;
}

function typeName_(t) {
  return { guest: 'Guest', sponsor: 'Sponsor' }[t] || 'Partnership';
}

function clean_(v) {
  v = v == null ? '' : String(v).trim();
  // Stop a submission from being read as a formula.
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Run once from the editor (pick "setup" in the function menu, then Run).
// Creates the shared TOKEN if it doesn't exist yet and prints it in the
// Execution log, ready to paste into Cloudflare as GUEST_SHEET_WEBHOOK_TOKEN.
function setup() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('TOKEN')) props.setProperty('TOKEN', Utilities.getUuid() + Utilities.getUuid());
  SpreadsheetApp.getActiveSpreadsheet(); // asks for Sheets access now, not on the first submission
  Logger.log('GUEST_SHEET_WEBHOOK_TOKEN = ' + props.getProperty('TOKEN'));
}
