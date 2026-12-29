# Desta Dallas Ethiopian Restaurant

A responsive, bilingual restaurant website concept with English and Amharic (አማርኛ), the supplied Desta Dallas logo, burgundy/gold branding, searchable food catalog, demo cart, and an automated restaurant FAQ assistant.

**Status:** static front-end demonstration, not an official restaurant site or production ordering service. No user data, payments, order transmissions, or backend services are implemented.

## Features

- Responsive homepage, menu, restaurant story, contact and directions.
- 28 dishes, translated names and descriptions, category filtering, and search.
- Six individually matched food-photo references from Desta's publicly viewable Uber Eats listing, plus two listing images used on the homepage. Items without verified matching photos are displayed without a photo.
- English/Amharic language switching, with preference stored locally.
- Demonstration shopping cart and subtotal.
- Floating bilingual rule-based FAQ chatbot, including phone and website links.
- Original supplied logo stored locally, used in the header, favicon and chat avatar.

## Project structure

```
index.html                     # Website layout and content
assets/
  css/styles.css               # Responsive layouts and branded styles
  js/menu.js                   # Menu data, photo URLs, search, filters and cart
  js/chatbot.js                # English/Amharic FAQ rules and chat interaction
  js/localization.js           # Static translations and language switch
  images/desta-logo.webp       # Original supplied logo
scripts/
  validate.mjs                 # Source, asset, data and FAQ tests
  build.mjs                    # Copies website assets to dist/
.github/workflows/deploy.yml   # Optional GitHub Pages demo workflow
.nojekyll
.gitignore
package.json
README.md
```

## Run locally

No npm dependencies, API key, database, or build framework are required. Double-click `index.html` for a quick preview. For a local HTTP server, run the following from the project root (Python 3 is required for this server):

```bash
python3 -m http.server 8080
```

On Windows, use `py -m http.server 8080` if needed. Open http://localhost:8080.

## Test and build

Use Node.js 20 or later:

```bash
npm test
npm run build
```

The build writes the deployable static files into `dist/`. Tests validate local asset references, JavaScript syntax, the 28 bilingual menu records, six matching food photo references, and representative chatbot responses. They do not verify actual browser rendering, external image availability, restaurant prices, or live orders.

## Upload the source to your GitHub repository

1. Extract the ZIP and open the extracted folder in VS Code or a terminal.
2. Create an empty GitHub repository, for example `desta-dallas-restaurant`.
3. If the repo already contains code, clone it and review existing files before merging this project. Do not overwrite an existing website blindly.
4. For a new empty GitHub repository:

```bash
git init
git add .
git commit -m "Initial Desta Dallas restaurant website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/desta-dallas-restaurant.git
git push -u origin main
```

Replace YOUR-USERNAME with your GitHub account name and change the repository name if desired. Authenticate with your own configured GitHub credentials. Do not commit tokens or passwords.

## Optional demonstration deployment on GitHub Pages

GitHub Pages is intended for project showcases and is not an appropriate hosting service for an operating commercial restaurant or ecommerce business. Use this workflow only for an authorized noncommercial demonstration that complies with GitHub's terms.

1. Open the GitHub repository and select **Settings → Pages**.
2. Under **Build and deployment**, set Source to **GitHub Actions**.
3. Open **Actions** and run **Deploy restaurant website to GitHub Pages**, or push to the `main` branch.
4. After the build and deployment succeed, review the URL in the repository Pages settings.

References:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

## Commercial launch

Keep the source in GitHub and connect it to a static host with a plan that permits business use (or to the restaurant's approved hosting). Use `npm run build` as the build command, `dist` as the output directory, and Node 20+ for the build environment. The package has no server code.

Before going public, obtain approval to use the restaurant brand and food photographs; verify every menu item, translation, price, contact detail, ingredient description, and business hour. If image permission is unavailable, replace the image URLs with restaurant-approved local photography. External image and Google Fonts resources require an internet connection and may change or fail. 

For a real ordering system, integrate an approved POS/ordering provider and secure payment checkout; handle order submission, fulfillment, tax, receipts, accessibility, privacy and support. The demo cart does not accept payment or create orders. The chatbot is a local rule-based assistant, not a live agent or external AI service. 

## Photo sources and rights

- Restaurant information: https://destadallasethiopian.com/
- Verified photo references: https://www.ubereats.com/store/desta-ethiopian-restaurant/XGoSvo_zVlS-TxB9NjDcaQ
- Logo: supplied by the requester; original bytes retained.

The package links third-party menu photos rather than redistributing their image files. It grants no rights to restaurant branding or third-party photographs; obtain the applicable authorization before publication.

## Updating the site

- Edit `assets/js/menu.js` to change menu records and image URLs. Keep English and Amharic records in matching order, or update both sets together.
- Edit `assets/js/localization.js` for static text translations.
- Edit `assets/js/chatbot.js` for FAQ rules and restaurant links.
- Edit `assets/css/styles.css` for layout and colors.

After editing, run `npm test` and `npm run build`, review locally on desktop and mobile, and commit your changes.
