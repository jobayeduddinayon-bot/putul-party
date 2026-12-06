/* =========================================================
   Putul Party shop — all site logic (no build step needed)
   ========================================================= */
(function () {
  "use strict";
  const S = window.SHOP, P = window.PRODUCTS, CATS = window.CATEGORIES, SIZES = window.SIZES;

  /* ---------------- size chart (inches) — edit to match your patterns ---------------- */
  const SIZE_CHART = [
    // size, min age (months), max age (months), height in, chest in, dress length in
    { size: "0-6M",  a: [0, 6],   h: "24–27", chest: 17, len: 14 },
    { size: "6-12M", a: [6, 12],  h: "27–30", chest: 18, len: 15 },
    { size: "1-2Y",  a: [12, 24], h: "30–34", chest: 19, len: 17 },
    { size: "2-3Y",  a: [24, 36], h: "34–38", chest: 20, len: 19 },
    { size: "3-4Y",  a: [36, 48], h: "38–41", chest: 21, len: 21 },
    { size: "4-5Y",  a: [48, 60], h: "41–44", chest: 22, len: 23 },
    { size: "5-6Y",  a: [60, 72], h: "44–47", chest: 23, len: 25 },
    { size: "6-7Y",  a: [72, 84], h: "47–50", chest: 24, len: 27 }
  ];

  /* ---------------- translations ---------------- */
  const T = {
    en: {
      home: "Home", shop: "Shop", sizeGuide: "Size Guide", exchange: "Exchange & Refund", contact: "Contact",
      wishlist: "Wishlist", cart: "Cart", myOrders: "My Orders",
      ann: ["🚚 Cash on delivery all over Bangladesh", "💗 Pay easily with bKash", "🔁 Easy size exchange within {d} days", "🎁 Free delivery over ৳{f}"],
      heroA: "Little dresses for", heroB: "big parties",
      heroLead: "Party frocks, festive sets and princess gowns for baby girls, from Dhaka with love.",
      shopNow: "Shop party dresses", findSize: "Find her size",
      chipCod: "Cash on delivery", chipBkash: "bKash", chipEx: "{d}-day size exchange", chipAll: "All over Bangladesh",
      byCat: "Shop by occasion", items: "items", featured: "Loved by little ones", seeAll: "See all →",
      howTitle: "How to order", how1: "Pick a dress", how1d: "Browse and tap the one she'll love.",
      how2: "Choose the size", how2d: "Use our size finder if you're not sure.",
      how3: "Pay your way", how3d: "Cash on delivery or bKash.",
      how4: "Party time!", how4d: "Delivered in 1–3 days in Dhaka, 3–5 outside.",
      finderTitle: "Find her size in 5 seconds", finderAge: "Her age", finderOr: "or height (inches)",
      months: "months", years: "years", finderRes: "Best size for her:", finderTip: "Between two sizes? Pick the bigger one, she'll grow into it.",
      finderNone: "Enter age or height to see her size.",
      all: "All", sortBy: "Sort", sortPop: "Popular", sortLow: "Price: low to high", sortHigh: "Price: high to low", sortNew: "Newest",
      sizeFilter: "Size", anySize: "Any size", noResults: "No dresses match. Try another size or category.",
      from: "Sizes", chooseSize: "Choose size", new: "NEW", best: "BESTSELLER", sold: "Sold out", left: "Only {n} left!",
      size: "Size", qty: "Quantity", addCart: "Add to cart", buyNow: "Buy now", pickSize: "Please choose a size first 👆",
      sizeHelp: "Not sure? Size guide", fabric: "Fabric", details: "Details", delivery: "Delivery", exchangeT: "Exchange & refund",
      perkCod: "Cash on delivery available", perkEx: "Wrong size? Exchange within {d} days", perkDel: "Dhaka ৳{i} · Outside Dhaka ৳{o}",
      delText: "Inside Dhaka: 1–3 days (৳{i}). Outside Dhaka: 3–5 days (৳{o}). Free delivery on orders over ৳{f}.",
      exText: "Size not right? Exchange within {d} days of delivery if unworn with tags. Damaged or wrong item? Tell us within {h} hours for a free exchange or full refund.",
      readPolicy: "Read full policy", related: "You may also love",
      added: "Added to cart 🎀", wishAdded: "Saved to wishlist 💗", wishRemoved: "Removed from wishlist",
      yourCart: "Your cart", emptyCart: "Your cart is empty", emptyCartD: "Let's find her a party dress!",
      subtotal: "Subtotal", deliveryC: "Delivery", total: "Total", checkout: "Checkout", keepShopping: "Keep shopping", remove: "Remove",
      freeLeft: "Add ৳{n} more for free delivery 🎁", freeGot: "Yay! You get free delivery 🎉", calcAtCheckout: "Calculated at checkout",
      coTitle: "Checkout", coInfo: "Your details", coDel: "Delivery area", coPay: "Payment", coSum: "Order summary",
      fName: "Full name", fPhone: "Mobile number", fPhoneHint: "We'll call this number to confirm", fCity: "District / City",
      fAddr: "Full address", fAddrPh: "House, road, area, landmark", fNote: "Note (optional)", fNotePh: "Gift wrap, delivery time, etc.",
      inDhaka: "Inside Dhaka", inDhakaD: "1–3 days", outDhaka: "Outside Dhaka", outDhakaD: "3–5 days, by courier",
      cod: "Cash on delivery", codD: "Pay when the dress arrives", bkash: "bKash", bkashD: "Pay now from your bKash account",
      bkSteps: ["Open the bKash app or dial *247#", "Choose “{type}” and enter our number: {num}", "Amount: ৳{amt}", "Enter your PIN and confirm. Copy the Transaction ID (TrxID)"],
      bkSend: "Send Money", bkPayment: "Payment",
      bkFrom: "Your bKash number", bkTrx: "Transaction ID (TrxID)", bkTrxPh: "e.g. 9KD7XXXXXX",
      codAdv: "For orders outside Dhaka, please pay the delivery charge (৳{amt}) in advance by bKash. The rest is paid on delivery.",
      copy: "Copy", copied: "Copied!",
      agree: "I've read the Exchange & Refund policy", placeOrder: "Place order", placing: "Placing order…",
      errName: "Please enter your name", errPhone: "Enter a valid 11-digit number (01XXXXXXXXX)", errCity: "Please enter district/city",
      errAddr: "Please enter the full address", errTrx: "Enter the TrxID from your bKash message", errAgree: "Please tick the box to continue",
      errForm: "Please check the highlighted fields",
      thanks: "Thank you! Your order is placed 🎉", orderNo: "Your order number",
      thanksCod: "We'll call you at {p} to confirm, then send the dress your way.",
      thanksBk: "We'll check your bKash payment (TrxID {t}) and call you at {p} to confirm.",
      sendWa: "Send order on WhatsApp", sendMs: "Send on Messenger", sendHint: "Tap to send us your order details. It helps us confirm faster!",
      orderCopied: "Order details copied. Paste them in Messenger.", noOrders: "No orders yet", status: "Status", placed: "Placed",
      payCod: "Cash on delivery", payBk: "bKash (to verify)",
      emptyWish: "No favourites yet", emptyWishD: "Tap the 💗 on any dress to save it here.",
      contactT: "Say hello!", contactD: "Questions about sizes, colours or delivery? We reply fast.",
      call: "Call us", fb: "Facebook page", ms: "Messenger", wa: "WhatsApp",
      footAbout: "Party dresses, festive sets and gowns for baby girls aged 0–7, made with love in Dhaka.",
      help: "Help", follow: "Follow & chat", weAccept: "We accept",
      sgTitle: "Size Guide", sgLead: "All measurements are in inches. Measure a dress that fits her well and compare.",
      sgHow: "How to measure", sgChest: "Chest: around the fullest part, under the arms.", sgLen: "Length: from shoulder to where you want the hem.", sgHeight: "Height: standing straight, without shoes.",
      age: "Age", height: "Height", chest: "Chest", length: "Length",
      exTitle: "Exchange & Refund Policy", backHome: "Back to home", notFound: "Oops, this page ran off to a party!"
    },
    bn: {
      home: "হোম", shop: "শপ", sizeGuide: "সাইজ গাইড", exchange: "এক্সচেঞ্জ ও রিফান্ড", contact: "যোগাযোগ",
      wishlist: "পছন্দের", cart: "কার্ট", myOrders: "আমার অর্ডার",
      ann: ["🚚 সারা বাংলাদেশে ক্যাশ অন ডেলিভারি", "💗 বিকাশে সহজ পেমেন্ট", "🔁 {d} দিনের মধ্যে সহজ সাইজ এক্সচেঞ্জ", "🎁 ৳{f} এর বেশি অর্ডারে ফ্রি ডেলিভারি"],
      heroA: "ছোট্ট পুতুলদের", heroB: "পার্টি ড্রেস",
      heroLead: "ছোট্ট মেয়েদের পার্টি ফ্রক, উৎসবের সেট আর প্রিন্সেস গাউন, ঢাকা থেকে ভালোবাসা নিয়ে।",
      shopNow: "পার্টি ড্রেস দেখুন", findSize: "সাইজ খুঁজুন",
      chipCod: "ক্যাশ অন ডেলিভারি", chipBkash: "বিকাশ", chipEx: "{d} দিনে সাইজ এক্সচেঞ্জ", chipAll: "সারা বাংলাদেশে",
      byCat: "অনুষ্ঠান অনুযায়ী দেখুন", items: "টি ড্রেস", featured: "ছোট্টদের প্রিয়", seeAll: "সব দেখুন →",
      howTitle: "কিভাবে অর্ডার করবেন", how1: "ড্রেস বাছাই", how1d: "পছন্দের ড্রেসে ট্যাপ করুন।",
      how2: "সাইজ বাছাই", how2d: "নিশ্চিত না হলে সাইজ ফাইন্ডার দেখুন।",
      how3: "পেমেন্ট", how3d: "ক্যাশ অন ডেলিভারি বা বিকাশ।",
      how4: "পার্টি টাইম!", how4d: "ঢাকায় ১–৩ দিন, ঢাকার বাইরে ৩–৫ দিন।",
      finderTitle: "৫ সেকেন্ডে সাইজ খুঁজুন", finderAge: "বয়স", finderOr: "অথবা উচ্চতা (ইঞ্চি)",
      months: "মাস", years: "বছর", finderRes: "ওর জন্য সেরা সাইজ:", finderTip: "দুই সাইজের মাঝে? বড়টা নিন, পরে আরও ভালো ফিট হবে।",
      finderNone: "সাইজ দেখতে বয়স বা উচ্চতা দিন।",
      all: "সব", sortBy: "সাজান", sortPop: "জনপ্রিয়", sortLow: "দাম: কম থেকে বেশি", sortHigh: "দাম: বেশি থেকে কম", sortNew: "নতুন",
      sizeFilter: "সাইজ", anySize: "যেকোনো সাইজ", noResults: "কোনো ড্রেস পাওয়া যায়নি। অন্য সাইজ বা ক্যাটাগরি দেখুন।",
      from: "সাইজ", chooseSize: "সাইজ বাছুন", new: "নতুন", best: "বেস্টসেলার", sold: "স্টক শেষ", left: "মাত্র {n}টি বাকি!",
      size: "সাইজ", qty: "পরিমাণ", addCart: "কার্টে যোগ করুন", buyNow: "এখনই কিনুন", pickSize: "আগে একটি সাইজ বাছুন 👆",
      sizeHelp: "নিশ্চিত না? সাইজ গাইড", fabric: "কাপড়", details: "বিস্তারিত", delivery: "ডেলিভারি", exchangeT: "এক্সচেঞ্জ ও রিফান্ড",
      perkCod: "ক্যাশ অন ডেলিভারি আছে", perkEx: "সাইজ না মিললে {d} দিনে এক্সচেঞ্জ", perkDel: "ঢাকা ৳{i} · ঢাকার বাইরে ৳{o}",
      delText: "ঢাকার ভেতরে: ১–৩ দিন (৳{i})। ঢাকার বাইরে: ৩–৫ দিন (৳{o})। ৳{f} এর বেশি অর্ডারে ফ্রি ডেলিভারি।",
      exText: "সাইজ না মিললে ডেলিভারির {d} দিনের মধ্যে এক্সচেঞ্জ করুন (না পরা, ট্যাগসহ)। ড্যামেজ বা ভুল পণ্য পেলে {h} ঘণ্টার মধ্যে জানান, ফ্রি এক্সচেঞ্জ বা পুরো টাকা ফেরত।",
      readPolicy: "পুরো নীতিমালা পড়ুন", related: "আরও পছন্দ হতে পারে",
      added: "কার্টে যোগ হয়েছে 🎀", wishAdded: "পছন্দের তালিকায় যোগ হয়েছে 💗", wishRemoved: "পছন্দের তালিকা থেকে সরানো হয়েছে",
      yourCart: "আপনার কার্ট", emptyCart: "কার্ট খালি", emptyCartD: "চলুন ওর জন্য একটা পার্টি ড্রেস খুঁজি!",
      subtotal: "সাবটোটাল", deliveryC: "ডেলিভারি", total: "মোট", checkout: "চেকআউট", keepShopping: "আরও দেখুন", remove: "সরান",
      freeLeft: "ফ্রি ডেলিভারির জন্য আর ৳{n} এর কেনাকাটা করুন 🎁", freeGot: "ইয়েই! ফ্রি ডেলিভারি পাচ্ছেন 🎉", calcAtCheckout: "চেকআউটে হিসাব হবে",
      coTitle: "চেকআউট", coInfo: "আপনার তথ্য", coDel: "ডেলিভারি এলাকা", coPay: "পেমেন্ট", coSum: "অর্ডার সারাংশ",
      fName: "পুরো নাম", fPhone: "মোবাইল নম্বর", fPhoneHint: "অর্ডার কনফার্ম করতে এই নম্বরে কল করব", fCity: "জেলা / শহর",
      fAddr: "পুরো ঠিকানা", fAddrPh: "বাসা, রোড, এলাকা, ল্যান্ডমার্ক", fNote: "নোট (ঐচ্ছিক)", fNotePh: "গিফট র‍্যাপ, ডেলিভারির সময় ইত্যাদি",
      inDhaka: "ঢাকার ভেতরে", inDhakaD: "১–৩ দিন", outDhaka: "ঢাকার বাইরে", outDhakaD: "৩–৫ দিন, কুরিয়ারে",
      cod: "ক্যাশ অন ডেলিভারি", codD: "ড্রেস হাতে পেয়ে টাকা দিন", bkash: "বিকাশ", bkashD: "এখনই বিকাশ থেকে পেমেন্ট করুন",
      bkSteps: ["বিকাশ অ্যাপ খুলুন বা *247# ডায়াল করুন", "“{type}” বেছে আমাদের নম্বর দিন: {num}", "পরিমাণ: ৳{amt}", "পিন দিয়ে কনফার্ম করুন। ট্রানজেকশন আইডি (TrxID) কপি করুন"],
      bkSend: "সেন্ড মানি", bkPayment: "পেমেন্ট",
      bkFrom: "আপনার বিকাশ নম্বর", bkTrx: "ট্রানজেকশন আইডি (TrxID)", bkTrxPh: "যেমন 9KD7XXXXXX",
      codAdv: "ঢাকার বাইরের অর্ডারে ডেলিভারি চার্জ (৳{amt}) বিকাশে অগ্রিম দিন। বাকি টাকা ডেলিভারির সময়।",
      copy: "কপি", copied: "কপি হয়েছে!",
      agree: "আমি এক্সচেঞ্জ ও রিফান্ড নীতিমালা পড়েছি", placeOrder: "অর্ডার করুন", placing: "অর্ডার হচ্ছে…",
      errName: "দয়া করে নাম লিখুন", errPhone: "সঠিক ১১ ডিজিটের নম্বর দিন (01XXXXXXXXX)", errCity: "জেলা/শহর লিখুন",
      errAddr: "পুরো ঠিকানা লিখুন", errTrx: "বিকাশ মেসেজ থেকে TrxID লিখুন", errAgree: "এগোতে বক্সে টিক দিন",
      errForm: "লাল চিহ্নিত ঘরগুলো দেখুন",
      thanks: "ধন্যবাদ! আপনার অর্ডার হয়েছে 🎉", orderNo: "আপনার অর্ডার নম্বর",
      thanksCod: "কনফার্ম করতে {p} নম্বরে কল করব, তারপর ড্রেস পাঠিয়ে দেব।",
      thanksBk: "আপনার বিকাশ পেমেন্ট (TrxID {t}) যাচাই করে {p} নম্বরে কল করব।",
      sendWa: "হোয়াটসঅ্যাপে অর্ডার পাঠান", sendMs: "মেসেঞ্জারে পাঠান", sendHint: "অর্ডারের তথ্য পাঠাতে ট্যাপ করুন, দ্রুত কনফার্ম করতে সুবিধা হবে!",
      orderCopied: "অর্ডারের তথ্য কপি হয়েছে। মেসেঞ্জারে পেস্ট করুন।", noOrders: "এখনো কোনো অর্ডার নেই", status: "অবস্থা", placed: "অর্ডার হয়েছে",
      payCod: "ক্যাশ অন ডেলিভারি", payBk: "বিকাশ (যাচাই হবে)",
      emptyWish: "পছন্দের তালিকা খালি", emptyWishD: "যেকোনো ড্রেসের 💗 চাপুন, এখানে জমা থাকবে।",
      contactT: "হ্যালো বলুন!", contactD: "সাইজ, রং বা ডেলিভারি নিয়ে প্রশ্ন? আমরা দ্রুত উত্তর দিই।",
      call: "কল করুন", fb: "ফেসবুক পেজ", ms: "মেসেঞ্জার", wa: "হোয়াটসঅ্যাপ",
      footAbout: "০–৭ বছরের মেয়েদের পার্টি ড্রেস, উৎসবের সেট আর গাউন। ঢাকায় ভালোবাসা দিয়ে তৈরি।",
      help: "সাহায্য", follow: "ফলো ও চ্যাট", weAccept: "পেমেন্ট মাধ্যম",
      sgTitle: "সাইজ গাইড", sgLead: "সব মাপ ইঞ্চিতে। ওর গায়ে ভালো ফিট হয় এমন একটি ড্রেস মেপে মিলিয়ে নিন।",
      sgHow: "কিভাবে মাপবেন", sgChest: "বুক: হাতের নিচে, সবচেয়ে চওড়া অংশ ঘুরিয়ে।", sgLen: "লম্বা: কাঁধ থেকে যেখানে ড্রেস শেষ হবে।", sgHeight: "উচ্চতা: জুতা ছাড়া সোজা দাঁড়িয়ে।",
      age: "বয়স", height: "উচ্চতা", chest: "বুক", length: "লম্বা",
      exTitle: "এক্সচেঞ্জ ও রিফান্ড নীতিমালা", backHome: "হোমে ফিরুন", notFound: "উফ, এই পেজটা পার্টিতে চলে গেছে!"
    }
  };

  /* ---------------- state ---------------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem("pp_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("pp_" + k, JSON.stringify(v)); } catch (e) {} }
  };
  let lang = store.get("lang", "en");
  let cart = store.get("cart", []).filter(l => P.find(p => p.id === l.id));
  let wish = store.get("wish", []).filter(id => P.find(p => p.id === id));
  let orders = store.get("orders", []);
  let checkoutState = store.get("checkout", { area: "dhaka", pay: "cod" });

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const BN = "০১২৩৪৫৬৭৮৯";
  const num = n => { const s = Number(n).toLocaleString("en-IN"); return lang === "bn" ? s.replace(/\d/g, d => BN[d]) : s; };
  const digits = s => lang === "bn" ? String(s).replace(/\d/g, d => BN[d]) : String(s);
  const tk = n => "৳" + num(n);
  function t(key, vars) {
    let s = (T[lang] && T[lang][key]) ?? T.en[key] ?? key;
    if (typeof s === "string" && vars) s = s.replace(/\{(\w+)\}/g, (_, k) => vars[k] != null ? vars[k] : "");
    return s;
  }
  const L = (o, k) => (lang === "bn" ? o[k + "Bn"] || o.bn : null) || o[k + "En"] || o.en; // localized field
  const pname = p => lang === "bn" ? p.bn : p.en;
  const catName = id => { const c = CATS.find(c => c.id === id); return c ? (lang === "bn" ? c.bn : c.en) : ""; };
  const sizeLabel = s => lang === "bn"
    ? s.replace(/(\d+)-(\d+)M/, (_, a, b) => digits(a) + "–" + digits(b) + " মাস").replace(/(\d+)-(\d+)Y/, (_, a, b) => digits(a) + "–" + digits(b) + " বছর")
    : s.replace("-", "–").replace("M", " mo").replace("Y", " yrs");
  const stockOf = (p, s) => (p.stock && p.stock[s]) || 0;
  const sizesOf = p => SIZES.filter(s => p.stock && s in p.stock);
  const inStock = p => sizesOf(p).some(s => stockOf(p, s) > 0);

  function saveCart() { store.set("cart", cart); updateCounts(); }
  function saveWish() { store.set("wish", wish); updateCounts(); }

  /* ---------------- dress illustrations ---------------- */
  const DOTS = [[95,200],[130,180],[165,195],[200,185],[118,230],[150,222],[185,232],[218,225],[90,262],[125,265],[160,258],[200,268],[232,262],[105,300],[145,298],[185,300],[222,298],[70,318],[250,318]];
  function dressArt(art, id) {
    const m = art.main, a = art.accent, d = art.dots || "#fff", uid = "g" + id.replace(/\W/g, "");
    const hanger = `<path d="M150 28c0-9 12-9 12-1 0 6-12 8-12 18" fill="none" stroke="#9C6B4A" stroke-width="4" stroke-linecap="round"/><path d="M150 45 L92 76 Q150 70 208 76 Z" fill="none" stroke="#9C6B4A" stroke-width="5" stroke-linejoin="round"/>`;
    let skirtPath, bodice, extra = "", dotsMaxY;
    const sleeves = `<ellipse cx="108" cy="98" rx="24" ry="19" fill="${m}" stroke="${a}" stroke-width="3"/><ellipse cx="192" cy="98" rx="24" ry="19" fill="${m}" stroke="${a}" stroke-width="3"/>`;
    const bod = (bottom) => `<path d="M118 80 Q150 96 182 80 L188 ${bottom} L112 ${bottom} Z" fill="${m}" stroke="${a}" stroke-width="3" stroke-linejoin="round"/><path d="M130 83 Q150 104 170 83" fill="none" stroke="${a}" stroke-width="3"/>`;
    const bow = (y) => `<rect x="110" y="${y}" width="80" height="11" rx="5" fill="${a}"/><path d="M150 ${y + 5} l-22 -12 v24 z M150 ${y + 5} l22 -12 v24 z" fill="${a}"/><circle cx="150" cy="${y + 5}" r="6" fill="${d}" stroke="${a}" stroke-width="2"/>`;
    if (art.style === "frock") {
      bodice = sleeves + bod(152);
      skirtPath = `M112 156 L188 156 L246 288 Q150 310 54 288 Z`; dotsMaxY = 290;
      extra = bow(148) + `<path d="M54 288 Q70 300 86 292 Q102 304 118 295 Q134 306 150 297 Q166 306 182 295 Q198 304 214 292 Q230 300 246 288" fill="none" stroke="${a}" stroke-width="3"/>`;
    } else if (art.style === "tutu") {
      bodice = `<path d="M124 64 L130 84 M176 64 L170 84" stroke="${a}" stroke-width="5" stroke-linecap="round"/>` + bod(150);
      skirtPath = `M112 154 L188 154 L250 260 L232 252 L222 272 L204 260 L190 282 L172 266 L150 288 L128 266 L110 282 L96 260 L78 272 L68 252 L50 260 Z`; dotsMaxY = 255;
      extra = `<path d="M112 154 L188 154 L232 236 L214 230 L200 248 L180 236 L150 256 L120 236 L100 248 L86 230 L68 236 Z" fill="#fff" opacity=".35"/>` + bow(146);
    } else if (art.style === "gown") {
      bodice = sleeves + bod(150);
      skirtPath = `M112 154 L188 154 L252 330 Q150 350 48 330 Z`; dotsMaxY = 320;
      extra = bow(146) + `<path d="M48 330 Q61 342 74 332 Q87 344 100 334 Q113 346 126 336 Q139 348 150 338 Q163 348 176 336 Q189 346 202 334 Q215 344 228 332 Q241 342 252 330" fill="${m}" stroke="${a}" stroke-width="3"/><path d="M80 272 Q150 290 220 272" fill="none" stroke="${a}" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/>`;
    } else { // lehenga
      bodice = `<ellipse cx="110" cy="96" rx="20" ry="15" fill="${m}" stroke="${a}" stroke-width="3"/><ellipse cx="190" cy="96" rx="20" ry="15" fill="${m}" stroke="${a}" stroke-width="3"/>` + bod(126) + `<rect x="112" y="122" width="76" height="6" fill="${a}"/>`;
      skirtPath = `M114 146 L186 146 L250 330 Q150 348 50 330 Z`; dotsMaxY = 300;
      extra = `<rect x="110" y="140" width="80" height="10" rx="4" fill="${a}"/><path d="M58 306 Q150 324 242 306 L250 330 Q150 348 50 330 Z" fill="${a}"/><path d="M66 284 Q150 300 234 284" fill="none" stroke="${a}" stroke-width="3"/>
        <path d="M182 82 Q240 140 214 250 Q206 300 230 340" fill="none" stroke="#fff" stroke-width="22" opacity=".45" stroke-linecap="round"/>`;
    }
    const dots = DOTS.filter(([x, y]) => y < dotsMaxY).map(([x, y], i) =>
      i % 3 === 0 ? `<g transform="translate(${x} ${y})" fill="${d}"><circle r="3.2" cx="0" cy="-5"/><circle r="3.2" cx="5" cy="0"/><circle r="3.2" cx="0" cy="5"/><circle r="3.2" cx="-5" cy="0"/><circle r="2.4" fill="${a}"/></g>`
        : `<circle cx="${x}" cy="${y}" r="3" fill="${d}" opacity=".9"/>`).join("");
    return `<svg viewBox="0 0 300 375" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <defs><clipPath id="c${uid}"><path d="${skirtPath}"/></clipPath>
      <radialGradient id="b${uid}" cx=".5" cy=".45" r=".65"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${m}" stop-opacity=".28"/></radialGradient></defs>
      <rect width="300" height="375" fill="url(#b${uid})"/>
      <g opacity=".5" fill="${a}"><path d="M40 60c-6-8 4-14 8-6 4-8 14-2 8 6l-8 8z"/><path d="M252 120c-5-6 3-11 6-5 3-6 11-1 6 5l-6 6z"/><circle cx="262" cy="52" r="3"/><circle cx="34" cy="150" r="3"/></g>
      ${hanger}
      <g class="dress">
        <path d="${skirtPath}" fill="${m}" stroke="${a}" stroke-width="3" stroke-linejoin="round"/>
        <g clip-path="url(#c${uid})">${dots}<path d="M150 150 L120 350 M150 150 L180 350 M150 150 L90 340 M150 150 L210 340" stroke="${a}" stroke-opacity=".12" stroke-width="10"/></g>
        ${bodice}${extra}
      </g>
    </svg>`;
  }
  function media(p, cls = "") {
    if (p.images && p.images.length) return `<img class="${cls}" src="${esc(p.images[0])}" alt="${esc(pname(p))}" loading="lazy" />`;
    return dressArt(p.art || { style: "frock", main: "#F7A1C4", accent: "#E0457B" }, p.id);
  }

  /* ---------------- shared bits ---------------- */
  const heartSvg = `<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.5 1.2 4.3 2.4.8-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>`;
  function card(p) {
    const sz = sizesOf(p), avail = inStock(p);
    const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    const first = sz[0], last = sz[sz.length - 1];
    return `<article class="card">
      <button class="heart ${wish.includes(p.id) ? "on" : ""}" data-act="wish" data-id="${p.id}" aria-label="${t("wishlist")}">${heartSvg}</button>
      <a href="#/product/${p.id}">
        <div class="thumb">
          ${p.badge ? `<span class="badge ${p.badge === "best" ? "best" : ""}">${p.badge === "best" ? "★ " + t("best") : t("new")}</span>` : ""}
          ${off ? `<span class="badge sale">-${digits(off)}%</span>` : ""}
          ${media(p)}
        </div>
        <div class="card-body">
          <h3>${esc(pname(p))}</h3>
          <div class="price">${tk(p.price)}${p.oldPrice ? `<s>${tk(p.oldPrice)}</s>` : ""}</div>
          <div class="sizes-mini">${avail ? `${t("from")}: ${sizeLabel(first)} → ${sizeLabel(last)}` : t("sold")}</div>
        </div>
      </a>
      <a class="btn btn-soft" href="#/product/${p.id}">${avail ? t("chooseSize") : t("sold")}</a>
    </article>`;
  }
  function finderHTML(id = "f") {
    return `<div class="finder">
      <h3>📏 ${t("finderTitle")}</h3>
      <div class="row">
        <div><label class="muted" for="${id}Age">${t("finderAge")}</label>
          <div style="display:flex;gap:6px"><input id="${id}Age" type="number" min="0" max="10" inputmode="decimal" placeholder="2" data-finder="${id}" />
          <select id="${id}Unit" data-finder="${id}" style="width:auto"><option value="y">${t("years")}</option><option value="m">${t("months")}</option></select></div></div>
        <div><label class="muted" for="${id}H">${t("finderOr")}</label><input id="${id}H" type="number" min="18" max="56" inputmode="decimal" placeholder="36" data-finder="${id}" /></div>
      </div>
      <div class="result" id="${id}Res">${t("finderNone")}</div>
      <small class="muted">${t("finderTip")}</small>
    </div>`;
  }
  function runFinder(id) {
    const age = parseFloat($("#" + id + "Age")?.value), unit = $("#" + id + "Unit")?.value, h = parseFloat($("#" + id + "H")?.value);
    let hit = null;
    if (!isNaN(h) && h > 0) {
      hit = SIZE_CHART.find(r => { const [lo, hi] = r.h.split("–").map(Number); return h >= lo && h < hi; })
        || (h < 24 ? SIZE_CHART[0] : h >= 50 ? SIZE_CHART[SIZE_CHART.length - 1] : null);
    } else if (!isNaN(age) && age >= 0) {
      const mo = unit === "m" ? age : age * 12;
      hit = SIZE_CHART.find(r => mo >= r.a[0] && mo < r.a[1]) || (mo >= 84 ? SIZE_CHART[SIZE_CHART.length - 1] : SIZE_CHART[0]);
    }
    const res = $("#" + id + "Res");
    if (!res) return;
    res.innerHTML = hit ? `${t("finderRes")} <span class="tag">${sizeLabel(hit.size)}</span>` : t("finderNone");
    $$("tr[data-size]").forEach(tr => tr.classList.toggle("hit", !!hit && tr.dataset.size === hit.size));
    if (hit && id === "pf") { // on product page: auto-select if available
      const btn = $(`.size[data-size="${hit.size}"]:not([disabled])`);
      if (btn) btn.click();
    }
  }
  function chartHTML() {
    return `<div class="table-scroll"><table>
      <thead><tr><th>${t("size")}</th><th>${t("height")}</th><th>${t("chest")}</th><th>${t("length")}</th></tr></thead>
      <tbody>${SIZE_CHART.map(r => `<tr data-size="${r.size}"><td><b>${sizeLabel(r.size)}</b></td><td>${digits(r.h)}"</td><td>${digits(r.chest)}"</td><td>${digits(r.len)}"</td></tr>`).join("")}</tbody>
    </table></div>`;
  }

  /* ---------------- pages ---------------- */
  const pages = {};

  pages.home = () => {
    const featured = P.filter(p => p.badge).concat(P.filter(p => !p.badge)).slice(0, 8);
    const hearts = Array.from({ length: 14 }, (_, i) =>
      `<i style="left:${(i * 7.3 + 3) % 100}%;font-size:${14 + (i * 7) % 18}px;animation-duration:${9 + (i * 3) % 9}s;animation-delay:-${(i * 1.7) % 9}s">${["💗", "🎀", "🌸", "✨"][i % 4]}</i>`).join("");
    return `
    <section class="hero"><div class="float-hearts">${hearts}</div>
      <div class="wrap hero-grid">
        <div>
          <h1>${t("heroA")} <span class="hl">${t("heroB")}</span> 🎀</h1>
          <p class="lead">${t("heroLead")}</p>
          <div class="hero-ctas">
            <a class="btn btn-primary" href="#/shop">${t("shopNow")} →</a>
            <a class="btn btn-soft" href="#/size-guide">📏 ${t("findSize")}</a>
          </div>
          <div class="chips">
            <span class="chip">🚚 ${t("chipCod")}</span>
            <span class="chip">💗 ${t("chipBkash")}</span>
            <span class="chip">🔁 ${t("chipEx", { d: digits(S.exchangeDays) })}</span>
            <span class="chip">🇧🇩 ${t("chipAll")}</span>
          </div>
        </div>
        <div class="hero-logo"><span class="ring"></span><img src="images/logo.webp" alt="${esc(S.nameBn)}" data-act="logo" /></div>
      </div>
    </section>
    <div class="wave"></div>
    <section style="background:var(--cream-2)"><div class="wrap">
      <div class="sec-head"><h2>${t("byCat")}</h2></div>
      <div class="cats">${CATS.map(c => `<a class="cat" href="#/shop?cat=${c.id}"><span class="em">${c.emoji}</span><b>${lang === "bn" ? c.bn : c.en}</b><small>${digits(P.filter(p => p.category === c.id).length)} ${t("items")}</small></a>`).join("")}</div>
    </div></section>
    <section><div class="wrap">
      <div class="sec-head"><h2>${t("featured")} 💗</h2><a href="#/shop">${t("seeAll")}</a></div>
      <div class="grid">${featured.map(card).join("")}</div>
    </div></section>
    <section><div class="wrap" style="max-width:760px">${finderHTML("hf")}</div></section>
    <section><div class="wrap">
      <div class="sec-head"><h2>${t("howTitle")}</h2></div>
      <div class="howto">
        ${[["👗", "how1"], ["📏", "how2"], ["💳", "how3"], ["🎉", "how4"]].map(([e, k], i) => `<div class="panel"><div class="em">${e}</div><h3>${digits(i + 1)}. ${t(k)}</h3><p class="muted" style="margin:0">${t(k + "d")}</p></div>`).join("")}
      </div>
    </div></section>`;
  };

  pages.shop = (q) => {
    const cat = q.get("cat") || "all", size = q.get("size") || "", sort = q.get("sort") || "pop";
    let list = P.filter(p => (cat === "all" || p.category === cat) && (!size || stockOf(p, size) > 0));
    if (sort === "low") list = list.slice().sort((a, b) => a.price - b.price);
    if (sort === "high") list = list.slice().sort((a, b) => b.price - a.price);
    if (sort === "new") list = list.slice().sort((a, b) => (b.badge === "new") - (a.badge === "new"));
    if (sort === "pop") list = list.slice().sort((a, b) => (b.badge === "best") - (a.badge === "best"));
    const link = (k, v) => { const n = new URLSearchParams(q); v ? n.set(k, v) : n.delete(k); const s = n.toString(); return "#/shop" + (s ? "?" + s : ""); };
    return `<section><div class="wrap">
      <h1 style="font-size:2rem">${cat === "all" ? t("shop") : catName(cat)}</h1>
      <div class="pills" role="tablist">
        <a class="pill ${cat === "all" ? "on" : ""}" href="${link("cat", "")}">✨ ${t("all")}</a>
        ${CATS.map(c => `<a class="pill ${cat === c.id ? "on" : ""}" href="${link("cat", c.id)}">${c.emoji} ${lang === "bn" ? c.bn : c.en}</a>`).join("")}
      </div>
      <div class="shop-bar">
        <label class="muted" for="sizeSel">${t("sizeFilter")}</label>
        <select id="sizeSel" data-nav="size">${[`<option value="">${t("anySize")}</option>`].concat(SIZES.map(s => `<option value="${s}" ${s === size ? "selected" : ""}>${sizeLabel(s)}</option>`)).join("")}</select>
        <label class="muted" for="sortSel" style="margin-left:auto">${t("sortBy")}</label>
        <select id="sortSel" data-nav="sort">${[["pop", "sortPop"], ["new", "sortNew"], ["low", "sortLow"], ["high", "sortHigh"]].map(([v, k]) => `<option value="${v}" ${v === sort ? "selected" : ""}>${t(k)}</option>`).join("")}</select>
      </div>
      ${list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<div class="empty"><span class="big">🧸</span><p>${t("noResults")}</p></div>`}
    </div></section>`;
  };

  let pdpSize = null, pdpQty = 1;
  pages.product = (q, id) => {
    const p = P.find(x => x.id === id);
    if (!p) return pages.notfound();
    pdpSize = null; pdpQty = 1;
    const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    const related = P.filter(x => x.id !== p.id && x.category === p.category).concat(P.filter(x => x.category !== p.category && x.id !== p.id)).slice(0, 4);
    const fr = { d: digits(S.exchangeDays), h: digits(S.damageReportHours), i: num(S.deliveryInsideDhaka), o: num(S.deliveryOutsideDhaka), f: num(S.freeDeliveryOver) };
    return `<div class="wrap">
      <div class="crumbs"><a href="#/">${t("home")}</a> › <a href="#/shop?cat=${p.category}">${catName(p.category)}</a> › ${esc(pname(p))}</div>
      <div class="pdp">
        <div class="pdp-media" id="pdpMedia">
          <button class="heart ${wish.includes(p.id) ? "on" : ""}" data-act="wish" data-id="${p.id}" aria-label="${t("wishlist")}">${heartSvg}</button>
          ${media(p)}
        </div>
        <div>
          <h1>${esc(pname(p))}</h1>
          <div class="price">${tk(p.price)}${p.oldPrice ? `<s>${tk(p.oldPrice)}</s><span class="off">-${digits(off)}%</span>` : ""}</div>
          <p class="muted">${esc(L(p, "desc"))}</p>
          <div class="label-row"><span>${t("size")}</span><button class="linkish" data-act="sizeguide">📏 ${t("sizeHelp")}</button></div>
          <div class="size-grid" id="sizeGrid">
            ${sizesOf(p).map(s => { const n = stockOf(p, s); return `<button class="size" data-act="size" data-size="${s}" ${n ? "" : "disabled"}>${sizeLabel(s)}<small>${n ? (n <= 2 ? t("left", { n: digits(n) }) : "&nbsp;") : t("sold")}</small></button>`; }).join("")}
          </div>
          <div class="size-warn" id="sizeWarn"></div>
          <div class="label-row"><span>${t("qty")}</span></div>
          <div class="qty"><button data-act="pdpQty" data-d="-1" aria-label="-">−</button><span id="pdpQty">${digits(1)}</span><button data-act="pdpQty" data-d="1" aria-label="+">+</button></div>
          <div class="buy-row">
            <button class="btn btn-primary" data-act="add" data-id="${p.id}">🛍️ ${t("addCart")}</button>
            <button class="btn btn-soft" data-act="buy" data-id="${p.id}">⚡ ${t("buyNow")}</button>
          </div>
          <div class="perks">
            <div class="perk"><span class="em">🚚</span>${t("perkCod")}</div>
            <div class="perk"><span class="em">🔁</span>${t("perkEx", fr)}</div>
            <div class="perk"><span class="em">📦</span>${t("perkDel", fr)}</div>
          </div>
          <details open><summary>${t("fabric")}</summary><p>${esc(L(p, "fabric"))}</p></details>
          <details><summary>${t("delivery")}</summary><p>${t("delText", fr)}</p></details>
          <details><summary>${t("exchangeT")}</summary><p>${t("exText", fr)} <a href="#/exchange" style="color:var(--magenta);font-weight:700">${t("readPolicy")}</a></p></details>
        </div>
      </div>
      <section><div class="sec-head"><h2>${t("related")}</h2></div><div class="grid">${related.map(card).join("")}</div></section>
    </div>`;
  };

  function totals(area) {
    const sub = cart.reduce((s, l) => s + (P.find(p => p.id === l.id)?.price || 0) * l.qty, 0);
    const free = S.freeDeliveryOver && sub >= S.freeDeliveryOver;
    const del = !sub || free ? 0 : area === "outside" ? S.deliveryOutsideDhaka : S.deliveryInsideDhaka;
    return { sub, del, total: sub + del, free };
  }
  function lineHTML(l, i, editable = true) {
    const p = P.find(x => x.id === l.id);
    return `<div class="line">
      <a class="mini" href="#/product/${p.id}">${media(p)}</a>
      <div><b>${esc(pname(p))}</b><small>${t("size")}: ${sizeLabel(l.size)} · ${tk(p.price)}</small>
        ${editable ? `<div style="display:flex;align-items:center;gap:10px;margin-top:4px">
          <div class="qty"><button data-act="lineQty" data-i="${i}" data-d="-1" aria-label="-">−</button><span>${digits(l.qty)}</span><button data-act="lineQty" data-i="${i}" data-d="1" aria-label="+">+</button></div>
          <button class="rm" data-act="rm" data-i="${i}">${t("remove")}</button></div>` : `<small> × ${digits(l.qty)}</small>`}
      </div>
      <b style="color:var(--magenta)">${tk(p.price * l.qty)}</b>
    </div>`;
  }

  pages.checkout = () => {
    if (!cart.length) return `<div class="wrap"><div class="empty"><span class="big">🛍️</span><h2>${t("emptyCart")}</h2><p>${t("emptyCartD")}</p><a class="btn btn-primary" href="#/shop">${t("shopNow")}</a></div></div>`;
    const c = checkoutState;
    return `<div class="wrap"><h1 style="font-size:2rem;margin-top:20px">${t("coTitle")} 🎀</h1>
    <form class="checkout" id="coForm" novalidate>
      <div>
        <div class="panel" style="margin-bottom:16px">
          <h2><span class="step">${digits(1)}</span>${t("coInfo")}</h2>
          <div class="field" data-f="name"><label for="fName">${t("fName")}</label><input id="fName" name="name" autocomplete="name" value="${esc(c.name || "")}" /><div class="msg">${t("errName")}</div></div>
          <div class="field" data-f="phone"><label for="fPhone">${t("fPhone")}</label><input id="fPhone" name="phone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="01XXXXXXXXX" maxlength="14" value="${esc(c.phone || "")}" /><div class="hint">${t("fPhoneHint")}</div><div class="msg">${t("errPhone")}</div></div>
        </div>
        <div class="panel" style="margin-bottom:16px">
          <h2><span class="step">${digits(2)}</span>${t("coDel")}</h2>
          <div class="two">
            <label class="opt ${c.area !== "outside" ? "on" : ""}"><input type="radio" name="area" value="dhaka" ${c.area !== "outside" ? "checked" : ""}/><span><b>${t("inDhaka")}</b><small>${t("inDhakaD")} · ${tk(S.deliveryInsideDhaka)}</small></span></label>
            <label class="opt ${c.area === "outside" ? "on" : ""}"><input type="radio" name="area" value="outside" ${c.area === "outside" ? "checked" : ""}/><span><b>${t("outDhaka")}</b><small>${t("outDhakaD")} · ${tk(S.deliveryOutsideDhaka)}</small></span></label>
          </div>
          <div class="field" data-f="city"><label for="fCity">${t("fCity")}</label><input id="fCity" name="city" autocomplete="address-level2" value="${esc(c.city || (c.area !== "outside" ? "Dhaka" : ""))}" /><div class="msg">${t("errCity")}</div></div>
          <div class="field" data-f="address"><label for="fAddr">${t("fAddr")}</label><textarea id="fAddr" name="address" rows="2" autocomplete="street-address" placeholder="${t("fAddrPh")}">${esc(c.address || "")}</textarea><div class="msg">${t("errAddr")}</div></div>
          <div class="field"><label for="fNote">${t("fNote")}</label><input id="fNote" name="note" placeholder="${t("fNotePh")}" value="${esc(c.note || "")}" /></div>
        </div>
        <div class="panel">
          <h2><span class="step">${digits(3)}</span>${t("coPay")}</h2>
          <label class="opt ${c.pay !== "bkash" ? "on" : ""}"><input type="radio" name="pay" value="cod" ${c.pay !== "bkash" ? "checked" : ""}/><span><b>${t("cod")}</b><small>${t("codD")}</small></span><span class="logo-cod">💵</span></label>
          <label class="opt ${c.pay === "bkash" ? "on" : ""}"><input type="radio" name="pay" value="bkash" ${c.pay === "bkash" ? "checked" : ""}/><span><b>${t("bkash")}</b><small>${t("bkashD")}</small></span><span class="logo-bk">bKash</span></label>
          <div id="bkashArea"></div>
          <div class="field" data-f="agree"><label class="agree"><input type="checkbox" name="agree" ${c.agree ? "checked" : ""}/> <span>${t("agree")} (<a href="#/exchange" target="_blank" style="color:var(--magenta)">${t("readPolicy")}</a>)</span></label><div class="msg">${t("errAgree")}</div></div>
        </div>
      </div>
      <div class="panel summary-panel">
        <h2>🧾 ${t("coSum")}</h2>
        ${cart.map((l, i) => lineHTML(l, i, false)).join("")}
        <div id="coTotals"></div>
        <button class="btn btn-primary btn-block" type="submit" id="placeBtn" style="margin-top:14px">${t("placeOrder")} 💗</button>
        <p class="muted center" style="font-size:.86rem;margin:10px 0 0">🔒 ${t("chipCod")} · ${t("chipBkash")}</p>
      </div>
    </form></div>`;
  };

  function renderCheckoutDynamic() {
    const form = $("#coForm"); if (!form) return;
    const area = form.area.value, pay = form.pay.value, tt = totals(area);
    $$(".opt", form).forEach(o => o.classList.toggle("on", $("input", o).checked));
    $("#coTotals").innerHTML = `
      <div class="sum"><span>${t("subtotal")}</span><span>${tk(tt.sub)}</span></div>
      <div class="sum"><span>${t("deliveryC")}</span><span>${tt.free ? "🎉 " + tk(0) : tk(tt.del)}</span></div>
      <div class="sum total"><span>${t("total")}</span><span>${tk(tt.total)}</span></div>`;
    const needAdvance = pay === "cod" && area === "outside" && S.codAdvanceOutsideDhaka && tt.del > 0;
    const amt = pay === "bkash" ? tt.total : needAdvance ? tt.del : 0;
    const box = $("#bkashArea");
    const prevFrom = $("#bkFrom")?.value ?? checkoutState.bkFrom ?? "", prevTrx = $("#bkTrx")?.value ?? checkoutState.trx ?? "";
    if (!amt) { box.innerHTML = ""; return; }
    const type = S.bkashType === "Merchant" ? t("bkPayment") : t("bkSend");
    box.innerHTML = `<div class="bkash-box">
      ${needAdvance ? `<p style="margin:0 0 6px;font-weight:600">${t("codAdv", { amt: num(amt) })}</p>` : ""}
      <ol>${t("bkSteps").map(s => `<li>${s.replace("{type}", type).replace("{num}", `<b>${esc(S.bkashNumber)}</b> <button type="button" class="copy" data-act="copy" data-text="${esc(S.bkashNumber)}">📋 ${t("copy")}</button>`).replace("{amt}", `<b>${num(amt)}</b>`)}</li>`).join("")}</ol>
      <div class="two">
        <div class="field" data-f="bkFrom"><label for="bkFrom">${t("bkFrom")}</label><input id="bkFrom" name="bkFrom" type="tel" inputmode="numeric" placeholder="01XXXXXXXXX" value="${esc(prevFrom)}"/><div class="msg">${t("errPhone")}</div></div>
        <div class="field" data-f="trx"><label for="bkTrx">${t("bkTrx")}</label><input id="bkTrx" name="trx" placeholder="${t("bkTrxPh")}" maxlength="12" style="text-transform:uppercase" value="${esc(prevTrx)}"/><div class="msg">${t("errTrx")}</div></div>
      </div></div>`;
  }

  const normPhone = v => String(v || "").replace(/[^\d]/g, "").replace(/^880/, "0").replace(/^88/, "");
  const validPhone = v => /^01[3-9]\d{8}$/.test(normPhone(v));

  async function placeOrder(form) {
    const data = Object.fromEntries(new FormData(form));
    data.agree = !!form.agree.checked;
    const area = data.area, pay = data.pay, tt = totals(area);
    const needBk = pay === "bkash" || (pay === "cod" && area === "outside" && S.codAdvanceOutsideDhaka && tt.del > 0);
    const errs = [];
    if (!data.name || data.name.trim().length < 2) errs.push("name");
    if (!validPhone(data.phone)) errs.push("phone");
    if (!data.city || !data.city.trim()) errs.push("city");
    if (!data.address || data.address.trim().length < 6) errs.push("address");
    if (needBk && !validPhone(data.bkFrom)) errs.push("bkFrom");
    if (needBk && !/^[A-Za-z0-9]{8,12}$/.test((data.trx || "").trim())) errs.push("trx");
    if (!data.agree) errs.push("agree");
    $$(".field[data-f]", form).forEach(f => f.classList.toggle("err", errs.includes(f.dataset.f)));
    if (errs.length) {
      toast(t("errForm"));
      const first = $(`.field[data-f="${errs[0]}"]`, form); first?.scrollIntoView({ behavior: "smooth", block: "center" });
      first?.classList.add("shake"); setTimeout(() => first?.classList.remove("shake"), 450);
      return;
    }
    const btn = $("#placeBtn"); btn.disabled = true; btn.textContent = t("placing");
    const now = new Date();
    const id = "PP-" + String(now.getFullYear()).slice(2) + String(now.getMonth() + 1).padStart(2, "0") + String(now.getDate()).padStart(2, "0") + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    const order = {
      id, date: now.toISOString(), name: data.name.trim(), phone: normPhone(data.phone), area: area === "outside" ? "Outside Dhaka" : "Inside Dhaka",
      city: data.city.trim(), address: data.address.trim(), note: (data.note || "").trim(),
      payment: pay === "bkash" ? "bKash" : "Cash on delivery",
      bkashFrom: needBk ? normPhone(data.bkFrom) : "", trxId: needBk ? data.trx.trim().toUpperCase() : "",
      advancePaid: pay === "cod" && needBk ? tt.del : 0,
      items: cart.map(l => { const p = P.find(x => x.id === l.id); return { id: p.id, name: p.en, size: l.size, qty: l.qty, price: p.price }; }),
      subtotal: tt.sub, delivery: tt.del, total: tt.total, lang
    };
    if (S.orderEndpoint) {
      try { await fetch(S.orderEndpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(order) }); }
      catch (e) { console.warn("Order endpoint failed; customer can still send via WhatsApp/Messenger", e); }
    }
    orders.unshift(order); store.set("orders", orders.slice(0, 30));
    checkoutState = { area, pay, name: order.name, phone: data.phone, city: order.city, address: order.address };
    store.set("checkout", checkoutState);
    cart = []; saveCart();
    confetti();
    location.hash = "#/order/" + id;
  }

  function orderText(o) {
    const lines = [
      `🎀 New order — ${S.name}`, `Order: ${o.id}`, "",
      ...o.items.map(i => `• ${i.name} (${i.size}) × ${i.qty} = ৳${i.price * i.qty}`), "",
      `Subtotal: ৳${o.subtotal}`, `Delivery: ৳${o.delivery}`, `Total: ৳${o.total}`,
      `Payment: ${o.payment}${o.trxId ? ` (from ${o.bkashFrom}, TrxID ${o.trxId}${o.advancePaid ? `, advance ৳${o.advancePaid}` : ""})` : ""}`, "",
      `Name: ${o.name}`, `Phone: ${o.phone}`, `Address: ${o.address}, ${o.city} (${o.area})`, o.note ? `Note: ${o.note}` : ""
    ];
    return lines.filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n").trim();
  }

  pages.order = (q, id) => {
    const o = orders.find(x => x.id === id);
    if (!o) return pages.notfound();
    const wa = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(orderText(o))}`;
    return `<div class="wrap"><div class="thanks view">
      <span class="big">🎉</span>
      <h1 style="font-size:2rem">${t("thanks")}</h1>
      <div class="muted">${t("orderNo")}</div><div class="order-id">${o.id}</div>
      <p>${o.trxId && o.payment === "bKash" ? t("thanksBk", { t: esc(o.trxId), p: digits(o.phone) }) : t("thanksCod", { p: digits(o.phone) })}</p>
      <p class="muted" style="font-size:.95rem">${t("sendHint")}</p>
      <div class="share-row">
        <a class="btn btn-wa" href="${wa}" target="_blank" rel="noopener">💬 ${t("sendWa")}</a>
        <button class="btn btn-ms" data-act="messenger" data-id="${o.id}">💙 ${t("sendMs")}</button>
      </div>
      <div class="panel">
        ${o.items.map(i => { const p = P.find(x => x.id === i.id); return p ? lineHTML({ id: i.id, size: i.size, qty: i.qty }, 0, false) : ""; }).join("")}
        <div class="sum"><span>${t("subtotal")}</span><span>${tk(o.subtotal)}</span></div>
        <div class="sum"><span>${t("deliveryC")}</span><span>${tk(o.delivery)}</span></div>
        <div class="sum total"><span>${t("total")}</span><span>${tk(o.total)}</span></div>
        <p class="muted" style="margin:10px 0 0">${esc(o.name)} · ${digits(o.phone)}<br>${esc(o.address)}, ${esc(o.city)}</p>
      </div>
      <a class="btn btn-soft" href="#/shop">${t("keepShopping")}</a>
    </div></div>`;
  };

  pages.orders = () => `<div class="page wrap"><h1 style="font-size:2rem">📦 ${t("myOrders")}</h1>
    ${orders.length ? orders.map(o => `<a class="panel" href="#/order/${o.id}" style="display:flex;justify-content:space-between;gap:10px;text-decoration:none;margin-bottom:10px">
      <span><b>${o.id}</b><br><small class="muted">${new Date(o.date).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", { day: "numeric", month: "short", year: "numeric" })} · ${o.payment === "bKash" ? t("payBk") : t("payCod")}</small></span>
      <b style="color:var(--magenta)">${tk(o.total)}</b></a>`).join("") : `<div class="empty"><span class="big">📦</span><p>${t("noOrders")}</p><a class="btn btn-primary" href="#/shop">${t("shopNow")}</a></div>`}
  </div>`;

  pages.wishlist = () => {
    const list = P.filter(p => wish.includes(p.id));
    return `<section><div class="wrap"><h1 style="font-size:2rem">💗 ${t("wishlist")}</h1>
      ${list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<div class="empty"><span class="big">💗</span><h2>${t("emptyWish")}</h2><p>${t("emptyWishD")}</p><a class="btn btn-primary" href="#/shop">${t("shopNow")}</a></div>`}
    </div></section>`;
  };

  pages.sizeGuide = () => `<div class="page wrap view">
    <h1 style="font-size:2.2rem">📏 ${t("sgTitle")}</h1><p class="muted">${t("sgLead")}</p>
    <div style="margin:18px 0">${finderHTML("sf")}</div>
    ${chartHTML()}
    <div class="panel" style="margin-top:16px"><h3>${t("sgHow")}</h3><ul><li>${t("sgChest")}</li><li>${t("sgLen")}</li><li>${t("sgHeight")}</li></ul><p class="muted" style="margin:0">${t("finderTip")}</p></div>
  </div>`;

  pages.exchange = () => {
    const d = digits(S.exchangeDays), h = digits(S.damageReportHours), r = digits(S.refundWorkingDays);
    const en = `
      <div class="panel"><h3>🔁 Size exchange</h3><ul>
        <li>Size didn't fit? You can exchange for another size within <b>${d} days</b> of delivery.</li>
        <li>The dress must be unworn, unwashed, and have its tags and original packaging.</li>
        <li>Message us on WhatsApp or Messenger with your order number to start an exchange.</li>
        <li>For size exchanges, the customer pays the delivery charge both ways. Each order can be exchanged once.</li>
        <li>If the new size is sold out, you can pick another dress or get store credit.</li></ul></div>
      <div class="panel"><h3>📦 Damaged, faulty or wrong item</h3><ul>
        <li>Please record an <b>unboxing video</b> when you open the parcel.</li>
        <li>Tell us within <b>${h} hours</b> of delivery with photos or the video.</li>
        <li>We'll send a free replacement or give you a full refund, including delivery charges.</li></ul></div>
      <div class="panel"><h3>💸 Refunds</h3><ul>
        <li>Refunds are sent by bKash within <b>${r} working days</b> after we receive the returned item.</li>
        <li>Refunds are given for damaged, faulty or wrong items, or if the item is out of stock after you paid.</li>
        <li>Change-of-mind returns are not refunded but can be exchanged within ${d} days.</li></ul></div>
      <div class="panel"><h3>🚚 Cash on delivery</h3><ul>
        <li>Please check the parcel in front of the delivery person.</li>
        <li>If you refuse a parcel without a valid reason, the delivery charge must still be paid.</li></ul></div>
      <div class="panel"><h3>❌ Not eligible</h3><ul><li>Worn, washed or altered items, or items without tags.</li><li>Items bought on clearance sale (unless damaged).</li></ul></div>`;
    const bn = `
      <div class="panel"><h3>🔁 সাইজ এক্সচেঞ্জ</h3><ul>
        <li>সাইজ না মিললে ডেলিভারির <b>${d} দিনের</b> মধ্যে অন্য সাইজের সাথে এক্সচেঞ্জ করা যাবে।</li>
        <li>ড্রেস না পরা, না ধোয়া, ট্যাগ ও মূল প্যাকেটসহ হতে হবে।</li>
        <li>এক্সচেঞ্জের জন্য অর্ডার নম্বরসহ হোয়াটসঅ্যাপ বা মেসেঞ্জারে মেসেজ দিন।</li>
        <li>সাইজ এক্সচেঞ্জের আসা-যাওয়ার ডেলিভারি চার্জ ক্রেতা দেবেন। প্রতিটি অর্ডার একবার এক্সচেঞ্জ করা যাবে।</li>
        <li>নতুন সাইজ স্টকে না থাকলে অন্য ড্রেস বা স্টোর ক্রেডিট নিতে পারবেন।</li></ul></div>
      <div class="panel"><h3>📦 ড্যামেজ, ত্রুটিপূর্ণ বা ভুল পণ্য</h3><ul>
        <li>পার্সেল খোলার সময় অবশ্যই <b>আনবক্সিং ভিডিও</b> করুন।</li>
        <li>ডেলিভারির <b>${h} ঘণ্টার</b> মধ্যে ছবি বা ভিডিওসহ আমাদের জানান।</li>
        <li>আমরা ফ্রি রিপ্লেসমেন্ট দেব অথবা ডেলিভারি চার্জসহ পুরো টাকা ফেরত দেব।</li></ul></div>
      <div class="panel"><h3>💸 রিফান্ড</h3><ul>
        <li>ফেরত পণ্য পাওয়ার পর <b>${r} কার্যদিবসের</b> মধ্যে বিকাশে টাকা ফেরত দেওয়া হবে।</li>
        <li>ড্যামেজ, ত্রুটিপূর্ণ বা ভুল পণ্য, অথবা পেমেন্টের পর স্টক শেষ হলে রিফান্ড দেওয়া হবে।</li>
        <li>মত পরিবর্তনের কারণে রিফান্ড হবে না, তবে ${d} দিনের মধ্যে এক্সচেঞ্জ করা যাবে।</li></ul></div>
      <div class="panel"><h3>🚚 ক্যাশ অন ডেলিভারি</h3><ul>
        <li>ডেলিভারিম্যানের সামনে পার্সেল চেক করে নিন।</li>
        <li>যুক্তিসঙ্গত কারণ ছাড়া পার্সেল ফেরত দিলে ডেলিভারি চার্জ দিতে হবে।</li></ul></div>
      <div class="panel"><h3>❌ যা এক্সচেঞ্জ/রিফান্ড হবে না</h3><ul><li>পরা, ধোয়া বা অল্টার করা অথবা ট্যাগ ছাড়া পণ্য।</li><li>ক্লিয়ারেন্স সেলের পণ্য (ড্যামেজ ছাড়া)।</li></ul></div>`;
    return `<div class="page wrap view"><h1 style="font-size:2.2rem">${t("exTitle")}</h1>${lang === "bn" ? bn : en}</div>`;
  };

  pages.contact = () => `<div class="page wrap view">
    <h1 style="font-size:2.2rem">${t("contactT")} 👋</h1><p class="muted">${t("contactD")}</p>
    <div class="contact-grid">
      <a class="contact-card" href="tel:${esc(S.phone)}"><span class="em">📞</span><span><b>${t("call")}</b><br><span class="muted">${esc(S.phone)}</span></span></a>
      <a class="contact-card" href="https://wa.me/${esc(S.whatsapp)}" target="_blank" rel="noopener"><span class="em">💬</span><span><b>${t("wa")}</b><br><span class="muted">+${esc(S.whatsapp)}</span></span></a>
      <a class="contact-card" href="${esc(S.messenger)}" target="_blank" rel="noopener"><span class="em">💙</span><span><b>${t("ms")}</b><br><span class="muted">${esc(S.nameBn)}</span></span></a>
      <a class="contact-card" href="${esc(S.facebook)}" target="_blank" rel="noopener"><span class="em">📘</span><span><b>${t("fb")}</b><br><span class="muted">${esc(S.nameBn)}</span></span></a>
    </div>
    <div class="panel" style="margin-top:16px"><b>📍</b> ${esc(S.address)}</div>
  </div>`;

  pages.notfound = () => `<div class="wrap"><div class="empty"><span class="big">🎈</span><h2>${t("notFound")}</h2><a class="btn btn-primary" href="#/">${t("backHome")}</a></div></div>`;

  /* ---------------- chrome: nav, footer, drawer ---------------- */
  const NAV = [["#/", "home", "🏠"], ["#/shop", "shop", "👗"], ["#/size-guide", "sizeGuide", "📏"], ["#/exchange", "exchange", "🔁"], ["#/contact", "contact", "💬"]];
  let annIdx = 0;
  function renderChrome() {
    document.documentElement.lang = lang === "bn" ? "bn" : "en";
    $("#langBtn").textContent = lang === "bn" ? "English" : "বাংলা";
    $("#desktopNav").innerHTML = NAV.map(([h, k]) => `<a href="${h}" data-route="${h}">${t(k)}</a>`).join("");
    $("#bottomNav").innerHTML = `
      <a href="#/" data-route="#/"><span class="em">🏠</span>${t("home")}</a>
      <a href="#/shop" data-route="#/shop"><span class="em">👗</span>${t("shop")}</a>
      <a href="#/wishlist" data-route="#/wishlist"><span class="em">💗</span>${t("wishlist")}</a>
      <button data-act="openCart"><span class="em">🛍️</span>${t("cart")}<span class="count" id="cartCount2" hidden>0</span></button>`;
    $("#footer").innerHTML = `<div class="wrap"><div class="foot-grid">
      <div><div class="brand" style="margin-bottom:8px"><img src="images/logo-small.webp" alt="" width="52" height="52"/><span class="brand-name" style="color:#fff">পুতুল <b>Party</b></span></div>
        <p style="margin:0 0 6px">${t("footAbout")}</p>
        <div class="muted" style="color:#ffc9dc">${t("weAccept")}:</div>
        <div class="pay-badges"><span>💵 ${t("cod")}</span><span class="bk">bKash</span></div></div>
      <div><h3>${t("help")}</h3><ul>
        <li><a href="#/size-guide">${t("sizeGuide")}</a></li><li><a href="#/exchange">${t("exchange")}</a></li>
        <li><a href="#/orders">${t("myOrders")}</a></li><li><a href="#/contact">${t("contact")}</a></li></ul></div>
      <div><h3>${t("follow")}</h3><ul>
        <li><a href="${esc(S.facebook)}" target="_blank" rel="noopener">📘 Facebook</a></li>
        <li><a href="${esc(S.messenger)}" target="_blank" rel="noopener">💙 Messenger</a></li>
        <li><a href="https://wa.me/${esc(S.whatsapp)}" target="_blank" rel="noopener">💬 WhatsApp</a></li>
        <li><a href="tel:${esc(S.phone)}">📞 ${esc(S.phone)}</a></li></ul></div>
    </div><div class="copyright">© ${digits(new Date().getFullYear())} ${esc(S.nameBn)} · ${esc(S.address)}</div></div>`;
    showAnnouncement();
    updateCounts(); markActive();
  }
  function showAnnouncement() {
    const list = t("ann").map(s => s.replace("{d}", digits(S.exchangeDays)).replace("{f}", num(S.freeDeliveryOver))).filter(s => S.freeDeliveryOver || !s.includes("🎁"));
    $("#announce").innerHTML = `<span>${list[annIdx % list.length]}</span>`;
  }
  setInterval(() => { annIdx++; showAnnouncement(); }, 4000);

  function markActive() {
    const h = location.hash.split("?")[0] || "#/";
    $$("[data-route]").forEach(a => {
      const r = a.dataset.route;
      a.classList.toggle("active", r === "#/" ? (h === "#/" || h === "" || h === "#") : h.startsWith(r) || (r === "#/shop" && h.startsWith("#/product")));
    });
  }
  function updateCounts() {
    const n = cart.reduce((s, l) => s + l.qty, 0);
    ["#cartCount", "#cartCount2"].forEach(sel => { const el = $(sel); if (el) { el.hidden = !n; el.textContent = digits(n); } });
    const w = $("#wishCount"); w.hidden = !wish.length; w.textContent = digits(wish.length);
  }
  function bumpCart() { ["#cartCount", "#cartCount2", "#cartBtn"].forEach(s => { const el = $(s); if (el) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); } }); }

  function renderDrawer() {
    const tt = totals(checkoutState.area);
    const goal = S.freeDeliveryOver, pct = goal ? Math.min(100, tt.sub / goal * 100) : 0;
    $("#drawer").innerHTML = `
      <div class="drawer-head"><h2>🛍️ ${t("yourCart")}</h2><button class="x" data-act="closeCart" aria-label="Close">×</button></div>
      <div class="drawer-body">${cart.length ? `
        ${goal ? `<div style="margin-bottom:14px"><small style="font-weight:600">${tt.sub >= goal ? t("freeGot") : t("freeLeft", { n: num(goal - tt.sub) })}</small><div class="progress"><i style="width:${pct}%"></i></div></div>` : ""}
        ${cart.map((l, i) => lineHTML(l, i)).join("")}` :
        `<div class="empty"><span class="big">🧸</span><h3>${t("emptyCart")}</h3><p>${t("emptyCartD")}</p></div>`}
      </div>
      <div class="drawer-foot">${cart.length ? `
        <div class="sum"><span>${t("subtotal")}</span><b>${tk(tt.sub)}</b></div>
        <div class="sum muted"><span>${t("deliveryC")}</span><span>${tt.free ? "🎉 " + tk(0) : t("calcAtCheckout")}</span></div>
        <a class="btn btn-primary btn-block" href="#/checkout" data-act="closeCart" style="margin-top:10px">${t("checkout")} →</a>` :
        `<a class="btn btn-primary btn-block" href="#/shop" data-act="closeCart">${t("shopNow")}</a>`}
      </div>`;
  }
  function openCart() { renderDrawer(); $("#scrim").hidden = false; $("#drawer").classList.add("open"); $("#drawer").setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; setTimeout(() => $("#drawer .x")?.focus(), 50); }
  function closeCart() { $("#scrim").hidden = true; $("#drawer").classList.remove("open"); $("#drawer").setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }

  function openModal(html) {
    const m = $("#modal"); m.innerHTML = `<div class="modal-card"><button class="x" data-act="closeModal" aria-label="Close">×</button>${html}</div>`; m.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() { $("#modal").hidden = true; $("#modal").innerHTML = ""; if (!$("#drawer").classList.contains("open")) document.body.style.overflow = ""; }

  /* ---------------- effects ---------------- */
  let toastTimer;
  function toast(msg) { const el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2200); }
  function burst(el, emojis = ["💗", "🎀", "✨", "🌸"]) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    for (let i = 0; i < 10; i++) {
      const s = document.createElement("span"); s.className = "burst"; s.textContent = emojis[i % emojis.length];
      const ang = (Math.PI * 2 * i) / 10 + Math.random() * .5, dist = 50 + Math.random() * 50;
      s.style.left = r.left + r.width / 2 - 10 + "px"; s.style.top = r.top + r.height / 2 - 12 + "px";
      s.style.setProperty("--dx", Math.cos(ang) * dist + "px"); s.style.setProperty("--dy", Math.sin(ang) * dist - 30 + "px");
      document.body.appendChild(s); setTimeout(() => s.remove(), 950);
    }
  }
  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = $("#confetti"), ctx = c.getContext("2d"); c.width = innerWidth; c.height = innerHeight;
    const cols = ["#C8195E", "#F59BBE", "#F2B33D", "#5E9E5A", "#FBC3D8", "#ffffff"];
    const ps = Array.from({ length: 160 }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .35, vx: (Math.random() - .5) * 16, vy: -Math.random() * 16 - 4, s: 6 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: cols[Math.floor(Math.random() * cols.length)], h: Math.random() < .3 }));
    let f = 0;
    (function tick() {
      ctx.clearRect(0, 0, c.width, c.height);
      ps.forEach(p => {
        p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
        if (p.h) { ctx.font = p.s * 2 + "px serif"; ctx.fillText("💗", 0, 0); } else ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        ctx.restore();
      });
      if (++f < 170) requestAnimationFrame(tick); else ctx.clearRect(0, 0, c.width, c.height);
    })();
  }

  /* ---------------- cart actions ---------------- */
  function addToCart(id, size, qty) {
    const p = P.find(x => x.id === id), max = stockOf(p, size);
    const line = cart.find(l => l.id === id && l.size === size);
    if (line) line.qty = Math.min(max, line.qty + qty); else cart.push({ id, size, qty: Math.min(max, qty) });
    saveCart(); bumpCart();
  }

  /* ---------------- events ---------------- */
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-act]"); if (!el) return;
    const act = el.dataset.act;
    if (act === "wish") {
      e.preventDefault(); e.stopPropagation();
      const id = el.dataset.id, on = wish.includes(id);
      wish = on ? wish.filter(x => x !== id) : wish.concat(id); saveWish();
      $$(`.heart[data-id="${id}"]`).forEach(h => h.classList.toggle("on", !on));
      if (!on) burst(el, ["💗", "💖", "💕"]);
      toast(on ? t("wishRemoved") : t("wishAdded"));
      if (route().name === "wishlist") render();
    }
    else if (act === "size") {
      $$(".size").forEach(b => b.classList.remove("on")); el.classList.add("on"); pdpSize = el.dataset.size; $("#sizeWarn").textContent = "";
      const p = P.find(x => x.id === route().arg); pdpQty = Math.min(pdpQty, stockOf(p, pdpSize)); $("#pdpQty").textContent = digits(pdpQty);
    }
    else if (act === "pdpQty") {
      const p = P.find(x => x.id === route().arg), max = pdpSize ? stockOf(p, pdpSize) : 10;
      pdpQty = Math.max(1, Math.min(max, pdpQty + +el.dataset.d)); $("#pdpQty").textContent = digits(pdpQty);
    }
    else if (act === "add" || act === "buy") {
      if (!pdpSize) { const w = $("#sizeWarn"); w.textContent = t("pickSize"); const g = $("#sizeGrid"); g.classList.remove("shake"); void g.offsetWidth; g.classList.add("shake"); g.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
      addToCart(el.dataset.id, pdpSize, pdpQty);
      if (act === "buy") { location.hash = "#/checkout"; return; }
      burst(el); toast(t("added")); setTimeout(openCart, 450);
    }
    else if (act === "lineQty") {
      const l = cart[+el.dataset.i], p = P.find(x => x.id === l.id);
      l.qty = Math.min(stockOf(p, l.size), l.qty + +el.dataset.d);
      if (l.qty <= 0) cart.splice(+el.dataset.i, 1);
      saveCart(); renderDrawer();
    }
    else if (act === "rm") { cart.splice(+el.dataset.i, 1); saveCart(); renderDrawer(); }
    else if (act === "openCart") openCart();
    else if (act === "closeCart") closeCart();
    else if (act === "closeModal") closeModal();
    else if (act === "sizeguide") { openModal(`<h2>📏 ${t("sgTitle")}</h2><p class="muted">${t("sgLead")}</p>${finderHTML("pf")}<div style="margin-top:14px">${chartHTML()}</div>`); }
    else if (act === "copy") { e.preventDefault(); copyText(el.dataset.text); toast(t("copied")); }
    else if (act === "messenger") {
      const o = orders.find(x => x.id === el.dataset.id); copyText(orderText(o)); toast(t("orderCopied"));
      setTimeout(() => window.open(S.messenger, "_blank", "noopener"), 700);
    }
    else if (act === "logo") { burst(el, ["🎀", "💗", "🌸", "✨", "👗"]); el.animate([{ transform: "rotate(0)" }, { transform: "rotate(-8deg) scale(1.05)" }, { transform: "rotate(6deg)" }, { transform: "rotate(0)" }], { duration: 700 }); }
  });
  function copyText(s) {
    if (navigator.clipboard) navigator.clipboard.writeText(s).catch(() => fallbackCopy(s)); else fallbackCopy(s);
  }
  function fallbackCopy(s) { const ta = document.createElement("textarea"); ta.value = s; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} ta.remove(); }

  document.addEventListener("input", e => {
    const f = e.target.dataset.finder; if (f) runFinder(f);
    const form = e.target.closest("#coForm");
    if (form) {
      e.target.closest(".field")?.classList.remove("err");
      const d = Object.fromEntries(new FormData(form)); d.agree = form.agree.checked;
      checkoutState = Object.assign({}, checkoutState, { name: d.name, phone: d.phone, city: d.city, address: d.address, note: d.note, area: d.area, pay: d.pay, bkFrom: d.bkFrom, trx: d.trx });
      store.set("checkout", checkoutState);
    }
  });
  document.addEventListener("change", e => {
    const f = e.target.dataset.finder; if (f) runFinder(f);
    if (e.target.dataset.nav) {
      const q = route().query; e.target.value ? q.set(e.target.dataset.nav, e.target.value) : q.delete(e.target.dataset.nav);
      location.hash = "#/shop" + (q.toString() ? "?" + q : "");
    }
    const form = e.target.closest("#coForm");
    if (form && (e.target.name === "area" || e.target.name === "pay")) {
      checkoutState.area = form.area.value; checkoutState.pay = form.pay.value; store.set("checkout", checkoutState);
      if (e.target.name === "area") { const city = $("#fCity"); if (form.area.value === "dhaka" && !city.value) city.value = "Dhaka"; if (form.area.value === "outside" && city.value === "Dhaka") city.value = ""; }
      renderCheckoutDynamic();
    }
    if (e.target.name === "agree") e.target.closest(".field")?.classList.remove("err");
  });
  document.addEventListener("submit", e => { if (e.target.id === "coForm") { e.preventDefault(); placeOrder(e.target); } });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeCart(); closeModal(); } });
  $("#cartBtn").addEventListener("click", openCart);
  $("#scrim").addEventListener("click", closeCart);
  $("#modal").addEventListener("click", e => { if (e.target.id === "modal") closeModal(); });
  $("#langBtn").addEventListener("click", () => { lang = lang === "en" ? "bn" : "en"; store.set("lang", lang); renderChrome(); render(); if ($("#drawer").classList.contains("open")) renderDrawer(); });

  // image zoom on product page
  document.addEventListener("click", e => { const m = e.target.closest("#pdpMedia"); if (m && e.target.tagName === "IMG") m.classList.toggle("zoom"); });
  document.addEventListener("mousemove", e => {
    const m = e.target.closest?.("#pdpMedia.zoom"); if (!m) return;
    const r = m.getBoundingClientRect(), img = $("img", m);
    img.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
  });

  /* ---------------- router ---------------- */
  function route() {
    const h = location.hash.replace(/^#/, "") || "/";
    const [path, qs] = h.split("?");
    const parts = path.split("/").filter(Boolean);
    const query = new URLSearchParams(qs || "");
    const map = { "": "home", shop: "shop", product: "product", checkout: "checkout", order: "order", orders: "orders", wishlist: "wishlist", "size-guide": "sizeGuide", exchange: "exchange", contact: "contact" };
    const name = map[parts[0] || ""] || "notfound";
    return { name, arg: parts[1] ? decodeURIComponent(parts[1]) : null, query };
  }
  let lastPath = null;
  function render() {
    const r = route();
    const app = $("#app");
    app.innerHTML = `<div class="view">${(pages[r.name] || pages.notfound)(r.query, r.arg)}</div>`;
    if (r.name === "checkout") renderCheckoutDynamic();
    const path = location.hash.split("?")[0];
    if (path !== lastPath) window.scrollTo(0, 0);
    lastPath = path;
    const titles = { shop: t("shop"), sizeGuide: t("sgTitle"), exchange: t("exTitle"), contact: t("contact"), checkout: t("coTitle"), wishlist: t("wishlist"), orders: t("myOrders") };
    const p = r.name === "product" ? P.find(x => x.id === r.arg) : null;
    document.title = (p ? pname(p) : titles[r.name] || t("heroA") + " " + t("heroB")) + " · পুতুল Party";
    markActive(); closeModal();
  }
  window.addEventListener("hashchange", () => { closeCart(); render(); });

  renderChrome();
  render();
})();
