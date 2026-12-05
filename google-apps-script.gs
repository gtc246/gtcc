/* GTCELC registration -> Google Sheet.
   Paste this whole file into Extensions > Apps Script of your Google Sheet (see README.md). */
const SHEET = "Members";
const HEAD = ["Timestamp", "Name", "Roll", "Department", "Session", "Phone", "Email", "Facebook", "Method", "Transaction ID", "Status"];
const NOTIFY_EMAIL = "";   // optional: your email, to get a message for every registration

function sheet_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sh.getLastRow() === 0) { sh.appendRow(HEAD); sh.setFrozenRows(1); }
  return sh;
}

// Open the web app URL in a browser: it should say "GTCELC registration is ready."
function doGet() { return ContentService.createTextOutput("GTCELC registration is ready."); }

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const p = e.parameter || {};
    const row = [new Date(), p.name, p.roll, p.department, p.session, "'" + (p.phone || ""), p.email, p.facebook, p.method, p.txn, "Pending"];
    const sh = sheet_(SHEET);
    const txn = String(p.txn || "").trim().toLowerCase();
    const ids = sh.getLastRow() > 1 ? sh.getRange(2, 10, sh.getLastRow() - 1, 1).getValues().flat().map(v => String(v).trim().toLowerCase()) : [];
    if (!txn || ids.indexOf(txn) !== -1) {
      sheet_("Rejected").appendRow(row.concat(["duplicate or empty transaction ID"]));
      return ContentService.createTextOutput("duplicate");
    }
    sh.appendRow(row);
    if (NOTIFY_EMAIL) MailApp.sendEmail(NOTIFY_EMAIL, "New GTCELC member: " + p.name, "Name: " + p.name + "\nRoll: " + p.roll + "\nDepartment: " + p.department + "\nPhone: " + p.phone + "\nTransaction ID: " + p.txn);
    return ContentService.createTextOutput("ok");
  } finally { lock.releaseLock(); }
}
