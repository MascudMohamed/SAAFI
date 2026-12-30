# Saafi Delights Coffee • Kitchen: digital QR menu

A static React website that guests open by scanning a QR code at the table.
There is no backend, database, ordering or payment.

## Run it on your computer

1. Install Node.js 22 (LTS) from https://nodejs.org.
2. Open this folder in VS Code: **File > Open Folder**.
3. Open **Terminal > New Terminal** and run each command:

   ```
   npm install
   npm run dev
   ```

4. Open the address it prints, usually http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site for editing |
| `npm run check` | Confirms every dish is present and every photo exists and is unique |
| `npm run build` | Creates the production site in `dist/` |
| `npm run preview` | Opens the production build locally |

## Change the menu

Everything is in `src/data/menu.js`. Edit a `price`, `name` or `description` and save.
Use `price: null` to show "Price on request". If you add or remove a dish, also update
the expected counts at the top of `scripts/check-menu.mjs`.

### Replace or add a photo

1. Prepare a landscape photo in two sizes, named after the dish `id`:
   - `<id>.jpg`, 1200 x 900, for the details window
   - `<id>-card.webp`, 640 x 480, for the card
2. Save both in the matching folder of `public/images/menu/`.
3. Check the dish's line in `src/data/menuImages.js` (folder, id, description).
4. Run `npm run check`.

If the new photo is your own, remove the old photographer's row from
`public/photo-credits.html`. Otherwise replace it with the new source.

### Contact details and social links

Fill in the `null` values in `src/config/site.js`. Until then the footer says "coming soon".

## Publish it

### Vercel (free Hobby plan; check that its terms suit business use)

1. Sign in at https://vercel.com with GitHub.
2. **Add New > Project**, import this repository and press **Deploy**. Vite is detected automatically.

### Netlify

1. Sign in at https://netlify.com with GitHub.
2. **Add new site > Import an existing project**, pick this repository.
3. Build command `npm run build`, publish directory `dist`.

Either way, each push to `main` is published automatically from then on.

### Automatic deployment (CI/CD)

`.github/workflows/ci-cd.yml` runs on every push and pull request. It installs, checks the
menu data and photos, and builds the site.

It can also publish to Vercel, and then only when those checks pass. To use that instead of
Vercel's own Git deployments:

1. In GitHub, open **Settings > Secrets and variables > Actions**.
2. Add the secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`.
3. Add the variable `VERCEL_DEPLOY` with the value `true`.
4. In Vercel, disconnect the Git repository from the project so it isn't published twice.

## Table QR code

Open `/#qr-code` on the published site, or **Table QR code** in the footer.

- The code uses the site's production address. On Vercel and Netlify that is detected
  at build time. For a custom domain, set the environment variable `VITE_SITE_URL`
  (for example `https://menu.your-domain.com`) and publish again.
- The address field on that page changes the code in your browser only.
- Localhost, private addresses and plain `http` are refused.
- Download PNG or SVG, or print the A5 card (A5 paper, no margins, background graphics on).
- Scan a printed card with a phone before placing it on tables.

The page is public, but it can't change the website for anyone else.

## Please verify with the owner

These were kept exactly as printed on the menu:

| Item | What to check |
|---|---|
| Ugali, Ksh 1,300 | Far above the other accompaniments (150 to 400). Possibly 130 or 300. |
| Potato Wedges | Listed twice: Ksh 400 (Accompaniments) and Ksh 489 (Additional Accompaniments). |
| Chicken Wings (Honey glazed, Pepper, BBQ) | No price printed, so it shows "Price on request". |
| 3 Samosa (pair) | "3" and "pair" conflict. How many are served? |
| Poussin Fries | A poussin is a young chicken. Is chicken included, or is this "poutine"? |
| Spanish Omlette, Egg white Omlette | Printed spelling kept. The usual spelling is "Omelette". |
| Hawaiian Pizza (Chickenham) | Printed spelling kept, probably "chicken ham". |

The second "Accompaniments" list on the last page is called "Additional Accompaniments" on the site.
Descriptions are neutral wording written for this site. The printed menu has none.

## Photos

Each of the 79 dishes has its own stock photo, stored locally. `IMAGE-AUDIT.md` lists every
file, its source and how closely it matches. Credits are at `/photo-credits.html` and must stay
online, because some Creative Commons licences require them. Saafi Delights' own food photos would be
the best replacement over time.
