/* =========================================================
   PRODUCTS
   - Add, remove or edit products here.
   - images: put photos in images/products/ and list them here.
     If a product has no photos yet, "art" draws a cute illustrated dress instead.
   - stock: how many of each size you have. 0 = shows "Sold out" for that size.
   - oldPrice is optional (shows a discount).
   These are SAMPLE products: replace names, prices and photos with your own.
   ========================================================= */

window.CATEGORIES = [
  { id: "party",   en: "Party Frocks",     bn: "পার্টি ফ্রক",     emoji: "🎀" },
  { id: "festive", en: "Eid & Festive",    bn: "ঈদ ও উৎসব",       emoji: "🌙" },
  { id: "gown",    en: "Princess Gowns",   bn: "প্রিন্সেস গাউন",   emoji: "👑" },
  { id: "newborn", en: "Newborn & Aqiqah", bn: "নবজাতক ও আকিকা",  emoji: "🍼" }
];

// Sizes in age order. Measurements are in the size guide (js/app.js -> SIZE_CHART).
window.SIZES = ["0-6M", "6-12M", "1-2Y", "2-3Y", "3-4Y", "4-5Y", "5-6Y", "6-7Y"];

window.PRODUCTS = [
  {
    id: "magenta-zari-sharara",
    en: "Magenta Zari Sharara Set",
    bn: "ম্যাজেন্টা জরি শারারা সেট",
    category: "festive",
    price: 2450, oldPrice: 2850,
    badge: "new",
    images: ["images/products/magenta-sharara-set.jpg"],
    descEn: "A three-piece festive set: magenta kurti with gold thread embroidery and a pearl-drop tassel hem, a shimmering gold sharara with embroidered border, and a sheer golden dupatta.",
    descBn: "তিন পিসের উৎসবের সেট: সোনালি সুতার কাজ ও মুক্তার ঝালরওয়ালা ম্যাজেন্টা কুর্তি, এমব্রয়ডারি বর্ডারের ঝলমলে সোনালি শারারা আর পাতলা সোনালি ওড়না।",
    fabricEn: "Kurti: jacquard silk · Sharara & dupatta: tissue",
    fabricBn: "কুর্তি: জ্যাকার্ড সিল্ক · শারারা ও ওড়না: টিস্যু",
    stock: { "1-2Y": 3, "2-3Y": 5, "3-4Y": 4, "4-5Y": 2, "5-6Y": 0 }
  },
  {
    id: "pink-blossom-frock",
    en: "Pink Blossom Puff-Sleeve Frock",
    bn: "পিংক ব্লসম পাফ-স্লিভ ফ্রক",
    category: "party",
    price: 1350,
    badge: "best",
    art: { style: "frock", main: "#F7A1C4", accent: "#E0457B", dots: "#ffffff" },
    descEn: "Soft cotton-lined frock with puffy sleeves, a satin bow at the waist and a twirly flared skirt covered in tiny flowers.",
    descBn: "নরম সুতির লাইনিং, ফোলা হাতা, কোমরে সাটিনের বো আর ছোট ছোট ফুলের ঘের দেওয়া ঘুরানো স্কার্ট।",
    fabricEn: "Georgette with cotton lining",
    fabricBn: "জর্জেট, সুতির লাইনিং",
    stock: { "6-12M": 4, "1-2Y": 6, "2-3Y": 6, "3-4Y": 3, "4-5Y": 2 }
  },
  {
    id: "lavender-tutu-princess",
    en: "Lavender Tutu Princess Dress",
    bn: "ল্যাভেন্ডার টুটু প্রিন্সেস ড্রেস",
    category: "gown",
    price: 1650, oldPrice: 1900,
    art: { style: "tutu", main: "#C9B3F0", accent: "#8E6BD6", dots: "#FFF3B0" },
    descEn: "Layers of soft tulle, a sparkly sequin bodice and a little flower crown detail. Made for birthdays and cake-cutting photos.",
    descBn: "নরম টিউলের কয়েক স্তর, চিকচিকে সিকুইন বডিস আর ফুলের মুকুট ডিটেইল। জন্মদিন আর কেক কাটার ছবির জন্য পারফেক্ট।",
    fabricEn: "Tulle, sequin bodice, cotton lining",
    fabricBn: "টিউল, সিকুইন বডিস, সুতির লাইনিং",
    stock: { "1-2Y": 2, "2-3Y": 4, "3-4Y": 5, "4-5Y": 4, "5-6Y": 3, "6-7Y": 2 }
  },
  {
    id: "mint-mini-lehenga",
    en: "Mint Mini Lehenga Choli",
    bn: "মিন্ট মিনি লেহেঙ্গা চোলি",
    category: "festive",
    price: 2200,
    art: { style: "lehenga", main: "#9FDCC6", accent: "#E8B84A", dots: "#ffffff" },
    descEn: "A tiny lehenga with a gold-border flared skirt, short choli and a matching net dupatta. Perfect for weddings and holud.",
    descBn: "সোনালি পাড়ের ঘেরওয়ালা ছোট্ট লেহেঙ্গা, ছোট চোলি আর ম্যাচিং নেটের ওড়না। বিয়ে আর হলুদের জন্য দারুণ।",
    fabricEn: "Silk blend, net dupatta",
    fabricBn: "সিল্ক ব্লেন্ড, নেটের ওড়না",
    stock: { "2-3Y": 3, "3-4Y": 3, "4-5Y": 3, "5-6Y": 2, "6-7Y": 1 }
  },
  {
    id: "peach-birthday-gown",
    en: "Peach Birthday Gown",
    bn: "পিচ বার্থডে গাউন",
    category: "gown",
    price: 1950,
    badge: "best",
    art: { style: "gown", main: "#FFC7A8", accent: "#F08A6B", dots: "#ffffff" },
    descEn: "A floor-length gown with a ruffled hem, pearl buttons at the back and a big bow. Princess energy for the birthday girl.",
    descBn: "রাফল হেমের লম্বা গাউন, পেছনে মুক্তার বোতাম আর বড় একটা বো। জন্মদিনের রাজকন্যার জন্য।",
    fabricEn: "Satin and tulle, cotton lining",
    fabricBn: "সাটিন ও টিউল, সুতির লাইনিং",
    stock: { "1-2Y": 2, "2-3Y": 3, "3-4Y": 3, "4-5Y": 0, "5-6Y": 2 }
  },
  {
    id: "red-banarasi-frock",
    en: "Red Banarasi-Look Frock",
    bn: "লাল বেনারসি-লুক ফ্রক",
    category: "festive",
    price: 1850,
    art: { style: "frock", main: "#E0474C", accent: "#F2C14E", dots: "#F2C14E" },
    descEn: "Rich red frock with a gold woven-look pattern and a contrast gold waistband. Made for Pohela Boishakh, Eid and family dawats.",
    descBn: "সোনালি বুননের নকশা আর সোনালি কোমরবন্ধনী সহ গাঢ় লাল ফ্রক। পহেলা বৈশাখ, ঈদ আর দাওয়াতের জন্য।",
    fabricEn: "Jacquard, cotton lining",
    fabricBn: "জ্যাকার্ড, সুতির লাইনিং",
    stock: { "6-12M": 2, "1-2Y": 4, "2-3Y": 4, "3-4Y": 3, "4-5Y": 3, "5-6Y": 2 }
  },
  {
    id: "white-aqiqah-gown",
    en: "Pearl White Aqiqah Gown",
    bn: "মুক্তা সাদা আকিকা গাউন",
    category: "newborn",
    price: 1550,
    badge: "new",
    art: { style: "gown", main: "#FFFDF7", accent: "#E9C46A", dots: "#F4D6E0" },
    descEn: "Super-soft white gown with lace edges and a matching headband for aqiqah, first photos and naming ceremonies.",
    descBn: "লেস দেওয়া খুব নরম সাদা গাউন, সাথে ম্যাচিং হেডব্যান্ড। আকিকা, প্রথম ফটোশুট আর নামকরণের জন্য।",
    fabricEn: "Soft cotton and lace",
    fabricBn: "নরম সুতি ও লেস",
    stock: { "0-6M": 6, "6-12M": 5, "1-2Y": 2 }
  },
  {
    id: "sunny-haldi-frock",
    en: "Sunny Holud Frock",
    bn: "সানি হলুদ ফ্রক",
    category: "party",
    price: 1250, oldPrice: 1450,
    art: { style: "frock", main: "#FFD95A", accent: "#F28C28", dots: "#ffffff" },
    descEn: "A bright yellow frock with marigold flowers and orange bows. Holud-ready, and lovely for summer parties too.",
    descBn: "গাঁদা ফুল আর কমলা বো দেওয়া উজ্জ্বল হলুদ ফ্রক। হলুদের অনুষ্ঠানের জন্য রেডি, গরমের পার্টিতেও দারুণ।",
    fabricEn: "Breathable cotton",
    fabricBn: "আরামদায়ক সুতি",
    stock: { "0-6M": 3, "6-12M": 4, "1-2Y": 5, "2-3Y": 5, "3-4Y": 2 }
  }
];
