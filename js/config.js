/* =========================================================
   PUTUL PARTY — SHOP SETTINGS
   Change these values to match your business.
   You do not need to touch any other file for day-to-day changes
   (products live in js/products.js).
   ========================================================= */
window.SHOP = {
  name: "Putul Party",
  nameBn: "পুতুল Party",
  taglineEn: "Party dresses for little dolls",
  taglineBn: "ছোট্ট পুতুলদের পার্টি ড্রেস",

  // Contact — replace with your real numbers (format: 01XXXXXXXXX)
  phone: "01600773455",
  whatsapp: "8801600773455",          // country code + number, no "+" or spaces
  facebook: "https://www.facebook.com/people/%E0%A6%AA%E0%A7%81%E0%A6%A4%E0%A7%81%E0%A6%B2-Party/61597221664019/",
  messenger: "https://m.me/61597221664019",
  email: "",                          // optional
  address: "Dhaka, Bangladesh",

  // bKash — the number customers send money to
  bkashNumber: "01913773433",
  bkashType: "Personal",              // "Personal" -> customers use "Send Money", "Personal" -> "Payment"

  // Delivery charges (Taka)
  deliveryInsideDhaka: 70,
  deliveryOutsideDhaka: 120,
  freeDeliveryOver: 5000,             // set 0 to turn off free delivery

  // For Cash on Delivery outside Dhaka, ask the customer to pay the
  // delivery charge in advance by bKash (very common in Bangladesh).
  codAdvanceOutsideDhaka: true,

  // Exchange / refund windows shown on the site
  exchangeDays: 3,
  damageReportHours: 48,
  refundWorkingDays: "3–7",

  // OPTIONAL: where new orders are sent automatically.
  // Paste your Google Apps Script web-app URL here (see README.md, "Receive orders in Google Sheets").
  // Leave "" and orders will only be sent by the customer through WhatsApp / Messenger.
  orderEndpoint: ""
};
