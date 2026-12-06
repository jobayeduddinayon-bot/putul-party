/**
 * PUTUL PARTY: receive website orders in a Google Sheet (free).
 *
 * 1. Create a new Google Sheet (e.g. "Putul Party Orders").
 * 2. Extensions > Apps Script. Delete what's there and paste this whole file. Save.
 * 3. Deploy > New deployment > type "Web app"
 *      Execute as: Me      Who has access: Anyone
 *    Click Deploy, allow access, and copy the Web app URL.
 * 4. Paste that URL into js/config.js -> orderEndpoint: "https://script.google.com/macros/s/.../exec"
 * 5. Push/redeploy the website. Every new order now appears as a new row.
 *
 * Optional: put your email below to get an email for every order.
 */
const NOTIFY_EMAIL = ""; // e.g. "you@gmail.com"

function doPost(e) {
  const o = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Date", "Order ID", "Status", "Name", "Phone", "Area", "City", "Address", "Items",
      "Subtotal", "Delivery", "Total", "Payment", "bKash from", "TrxID", "Advance paid", "Note"]);
    sheet.setFrozenRows(1);
  }
  const items = (o.items || []).map(i => `${i.name} (${i.size}) x${i.qty}`).join("\n");
  sheet.appendRow([new Date(o.date), o.id, "New", o.name, "'" + o.phone, o.area, o.city, o.address, items,
    o.subtotal, o.delivery, o.total, o.payment, o.bkashFrom ? "'" + o.bkashFrom : "", o.trxId, o.advancePaid, o.note]);

  if (NOTIFY_EMAIL) {
    MailApp.sendEmail(NOTIFY_EMAIL, `New order ${o.id} — ৳${o.total}`,
      `${o.name} (${o.phone})\n${o.address}, ${o.city}\n\n${items}\n\nTotal: ৳${o.total}\nPayment: ${o.payment} ${o.trxId || ""}`);
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
