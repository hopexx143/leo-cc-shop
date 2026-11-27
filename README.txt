# LEO CC SHOP — Starter Website

## Run locally (Windows)
1. Extract `LEO_CC_SHOP.zip`.
2. Open the extracted `LEO_CC_SHOP` folder.
3. Double-click `index.html` to preview the storefront in Chrome/Edge.

No paid software or installation is required for this preview.

## Customize products
Open `app.js` in Notepad or VS Code. Edit the `initialProducts` list:
- `name`: preset name
- `category`: Vintage, Cinematic, or Gaming
- `price`: display price
- `desc`: short product description
- `label`: artwork text shown on the product card

## Add your .ffx preset
Copy your preset into `assets/presets/`. This starter does not expose a real download until you add secure order verification and protected file delivery.

## Important current limitations
This is a working static storefront starter, not a production payment or account system:
- Demo orders are stored only in the visitor's browser.
- No real payment is collected.
- Login/register buttons are placeholders.
- Product cards currently use generated CSS artwork; add your own preview images.
- Do not publish paid preset files in a public folder before adding protected downloads.

## Free hosting
You can publish the static preview using Cloudflare Pages (direct upload) or GitHub Pages. For real customer accounts, admin tools, verified payments, and protected downloads, connect a backend/database and a payment provider before taking orders.
