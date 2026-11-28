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
 *   Graduation RSVPs   one row per reply, with the names of the guests who come with them
 *   Summary            totals, and a list of everyone who is coming
 *
 * The Summary is written by this script, not by spreadsheet formulas, so it works in any
 * language or region setting and cannot break if you rename a tab. It refreshes every time a
 * reply arrives, every time you open the sheet, and every time you edit the RSVPs tab.
 */

const SHEET_NAME = "Graduation RSVPs";
const SUMMARY_NAME = "Summary";
const TIME_ZONE = "Africa/Nairobi";
const HEADERS = ["Received", "Name", "Attending", "Party size", "Guests with them", "Note", "Check"];
const SAFETY_MAX_GUESTS = 10; // only a safety net. The website enforces the real limit.

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const data = JSON.parse(e.postData.contents);

    // Only your website knows this secret, so strangers cannot add rows
    const secret = PropertiesService.getScriptProperties().getProperty("RSVP_SECRET");
    if (!secret || data.secret !== secret) return json_({ ok: false, error: "unauthorized" });

    const name = cleanName_(data.name);
    const attending = data.attending === true;
    const guests = attending && Array.isArray(data.guests)
      ? data.guests.map(cleanName_).filter(function (g) { return g !== ""; }).slice(0, SAFETY_MAX_GUESTS)
      : [];
    const note = String(data.note || "").trim().slice(0, 300);
    if (name.length < 2) return json_({ ok: false, error: "name missing" });

    const sheet = ensureSheet_();
    const row = sheet.getLastRow() + 1;
    const partySize = attending ? 1 + guests.length : 0;

    // Plain text for the free-text columns, so a name like "=1+1" can never run as a formula
    [1, 2, 5, 6].forEach(function (c) { sheet.getRange(row, c).setNumberFormat("@"); });
    sheet.getRange(row, 1, 1, 6).setValues([[
      Utilities.formatDate(new Date(), TIME_ZONE, "yyyy-MM-dd HH:mm"),
      name,
      attending ? "Yes" : "No",
      partySize,
      guests.join(", "),
      note,
    ]]);

    refresh_();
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

// Keep the Summary fresh when you open the sheet or edit a reply by hand
function onOpen() {
  refresh_();
}
function onEdit(e) {
  if (e && e.range && e.range.getSheet().getName() === SHEET_NAME) refresh_();
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function cleanName_(v) {
  return String(v || "").replace(/,/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
}

/** The replies tab. If an older layout is found, it is kept under a new name, never deleted. */
function ensureSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (sheet && sheet.getLastRow() > 0) {
    const found = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0].join("|");
    if (found !== HEADERS.join("|")) {
      let archive = SHEET_NAME + " (old layout)";
      if (ss.getSheetByName(archive)) archive += " " + Utilities.formatDate(new Date(), TIME_ZONE, "yyyy-MM-dd HHmm");
      sheet.setName(archive);
      sheet = null;
    }
  }
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight("bold");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(2, 180);
    sheet.setColumnWidth(5, 260);
    sheet.setColumnWidth(6, 300);
  }
  return sheet;
}

/** Recalculates the duplicate flags and the whole Summary tab from the replies. */
function refresh_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 1) return;

  const count = Math.max(0, sheet.getLastRow() - 1);
  const rows = count ? sheet.getRange(2, 1, count, HEADERS.length).getValues() : [];

  // Flag names that appear more than once, so repeat replies are easy to spot
  const seen = {};
  rows.forEach(function (r) {
    const k = String(r[1]).trim().toLowerCase();
    if (k) seen[k] = (seen[k] || 0) + 1;
  });
  if (rows.length) {
    const flags = rows.map(function (r) {
      return [seen[String(r[1]).trim().toLowerCase()] > 1 ? "Possible duplicate" : ""];
    });
    const rg = sheet.getRange(2, 7, rows.length, 1);
    rg.setNumberFormat("@");
    rg.setValues(flags);
  }

  // Totals, and a list of everyone who is coming
  let replies = 0, parties = 0, people = 0, declined = 0;
  const everyone = [];
  rows.forEach(function (r) {
    const name = String(r[1]).trim();
    if (!name) return;
    replies++;
    if (r[2] === "Yes") {
      parties++;
      people += Number(r[3]) || 1;
      everyone.push([name, "Replied"]);
      String(r[4] || "").split(",").forEach(function (g) {
        g = g.trim();
        if (g) everyone.push([g, "Guest of " + name]);
      });
    } else if (r[2] === "No") {
      declined++;
    }
  });

  let s = ss.getSheetByName(SUMMARY_NAME);
  if (!s) s = ss.insertSheet(SUMMARY_NAME);
  s.clear();
  s.getRange(1, 1, 4, 2).setValues([
    ["Replies received", replies],
    ["Parties coming", parties],
    ["People coming", people],
    ["Can't make it", declined],
  ]);
  s.getRange(6, 1).setValue("Everyone coming").setFontWeight("bold");
  s.getRange(7, 1, 1, 2).setValues([["Name", "Reply from"]]).setFontWeight("bold");
  const list = everyone.length ? everyone : [["No one yet", ""]];
  const lr = s.getRange(8, 1, list.length, 2);
  lr.setNumberFormat("@"); // plain text, so a name can never run as a formula
  lr.setValues(list);
  s.getRange(1, 1, 4, 1).setFontWeight("bold");
  s.setColumnWidth(1, 200);
  s.setColumnWidth(2, 200);
}
