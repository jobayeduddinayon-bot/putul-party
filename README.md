# পুতুল Party: shop website

A fast, mobile-first shop for Putul Party with:
- Product pages with sizes by age, stock per size and "only 2 left" alerts
- Cart (saved in the browser), wishlist, and "My Orders"
- Checkout with **Cash on Delivery** and **bKash** (customer enters their bKash number and TrxID)
- Inside/outside Dhaka delivery charges, free delivery over an amount, and optional bKash advance for COD outside Dhaka
- Size guide with a "find her size" tool, plus an Exchange & Refund policy page
- English / বাংলা switch
- Orders can be sent to you on WhatsApp/Messenger and, optionally, saved automatically into a Google Sheet

No build tools or coding needed: it's plain HTML, CSS and JavaScript.

---

## 1. Put in your details (5 minutes)

Open **`js/config.js`** and change:
- `phone`, `whatsapp`, `bkashNumber`: your real numbers
- `deliveryInsideDhaka`, `deliveryOutsideDhaka`, `freeDeliveryOver`
- `exchangeDays`, `damageReportHours`, `refundWorkingDays`

Open **`js/products.js`** to add your real dresses:
1. Put photos in `images/products/` (JPG, about 1000–1500px tall, under 300 KB each).
2. Copy one product block, change the `id` (no spaces), names, price, `images`, and `stock` per size.
3. Delete the sample products you don't sell. (Products without photos show a cute drawn dress instead.)

Check the size chart (`SIZE_CHART` at the top of `js/app.js`) against your own dresses' measurements, and read the Exchange & Refund page text (search `pages.exchange` in `js/app.js`) to make sure it matches how you want to work.

## 2. Put it online with Vercel (free)

**GitHub + Vercel (no terminal needed, site updates automatically):**
1. Make a free account at https://github.com and create a new repository called `putul-party`.
2. Click **"uploading an existing file"** and drag in everything inside this folder (not the folder itself). Commit.
3. On https://vercel.com click **Add New → Project → Import** your `putul-party` repo.
   Framework preset: **Other**. Leave build settings empty. Click **Deploy**.
4. You get a link like `putul-party.vercel.app`. Every time you change a file on GitHub, Vercel updates the site automatically.

(If you're comfortable with a terminal: `npm i -g vercel`, then run `vercel --prod` inside this folder.)

**Your own domain:** buy one (e.g. `putulparty.com` or `.com.bd`) and add it in Vercel → Project → Settings → Domains.

## 3. Get orders automatically (optional but recommended)

Without this, customers send you their order on WhatsApp/Messenger from the thank-you page.
To also save every order in a Google Sheet, follow the steps at the top of **`google-sheets-orders.gs`**, then paste the URL into `orderEndpoint` in `js/config.js`.

## Good to know
- **Stock does not go down automatically.** Update `stock` in `products.js` when items sell out.
- **bKash is manual:** check the TrxID in your bKash app before sending the parcel. Automatic bKash checkout (bKash Payment Gateway) needs a bKash merchant account and a server; it can be added later.
- Cart, wishlist and "My Orders" are saved in the customer's own browser.
- To preview on your computer: open the folder in VS Code and use the "Live Server" extension, or run `python3 -m http.server` and open http://localhost:8000.
