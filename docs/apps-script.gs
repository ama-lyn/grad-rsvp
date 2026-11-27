/**
 * @OnlyCurrentDoc
 *
 * Graduation RSVP: Google Apps Script
 *
 * The line above limits this script to the one spreadsheet it is attached to. Without it,
 * Google asks for access to ALL of your spreadsheets. Keep it.
 *
 * Paste this into the Google Sheet that should hold the replies:
 *   Extensions > Apps Script, delete what is there, paste this, save.
 * Then follow "Collecting RSVPs in Google Sheets" in the project README.
 *
 * It creates two tabs by itself:
 *   RSVPs    one row per reply
 *   Summary  live totals (replies, people coming, can't make it)
 */

const SHEET_NAME = "Graduation RSVPs";
const SUMMARY_NAME = "Summary";
const TIME_ZONE = "Africa/Nairobi";
const HEADERS = ["Received", "Name", "Attending", "Guests", "Note", "Check"];
const MAX_GUESTS = 4;

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const data = JSON.parse(e.postData.contents);

    // Only your website knows this secret, so strangers cannot add rows
    const secret = PropertiesService.getScriptProperties().getProperty("RSVP_SECRET");
    if (!secret || data.secret !== secret) return json_({ ok: false, error: "unauthorized" });

    const name = String(data.name || "").trim().slice(0, 80);
    const attending = data.attending === true;
    const guests = attending ? Number(data.guests) : 0;
    const note = String(data.note || "").trim().slice(0, 300);
    if (name.length < 2) return json_({ ok: false, error: "name missing" });
    if (attending && !(Number.isInteger(guests) && guests >= 1 && guests <= MAX_GUESTS)) {
      return json_({ ok: false, error: "bad guest count" });
    }

    const sheet = ensureSheets_();
    const row = sheet.getLastRow() + 1;

    // Plain text for the free-text columns, so a name like "=1+1" can never run as a formula
    sheet.getRange(row, 1).setNumberFormat("@");
    sheet.getRange(row, 2).setNumberFormat("@");
    sheet.getRange(row, 5).setNumberFormat("@");
    sheet.getRange(row, 1, 1, 5).setValues([
      [Utilities.formatDate(new Date(), TIME_ZONE, "yyyy-MM-dd HH:mm"), name, attending ? "Yes" : "No", guests, note],
    ]);
    // Flags a name that appears more than once, so repeat replies are easy to spot
    sheet.getRange(row, 6).setFormula(`=IF(COUNTIF($B$2:$B,B${row})>1,"Possible duplicate","")`);

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Open the web app URL in a browser to check it is running
function doGet() {
  return json_({ ok: true, message: "RSVP endpoint is running" });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function ensureSheets_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight("bold");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(2, 200);
    sheet.setColumnWidth(5, 320);
  }

  if (!ss.getSheetByName(SUMMARY_NAME)) {
    const s = ss.insertSheet(SUMMARY_NAME);
    s.getRange("A1:B4").setValues([
      ["Replies received", "=COUNTA(RSVPs!B2:B)"],
      ["Parties coming", '=COUNTIF(RSVPs!C2:C,"Yes")'],
      ["People coming", '=SUMIF(RSVPs!C2:C,"Yes",RSVPs!D2:D)'],
      ["Can't make it", '=COUNTIF(RSVPs!C2:C,"No")'],
    ]);
    s.getRange("A1:A4").setFontWeight("bold");
    s.setColumnWidth(1, 180);
  }
  return sheet;
}
