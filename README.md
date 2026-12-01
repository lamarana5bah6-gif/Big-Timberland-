# Big Timberland Boutique website

Static site: HTML5, CSS3, vanilla JavaScript. No build step, no frameworks.

## Run locally
Open `index.html` in a browser, or from this folder run `python3 -m http.server 8000` and visit http://localhost:8000.

## Where to edit
- **`js/script.js` → `CONFIG`**: WhatsApp number, displayed phone, Facebook URL, opening hours.
- **`js/script.js` → `CATEGORIES`**: products. To add one, drop an optimised photo (about 800 px wide, 4:5 portrait works best) into the right `images/` folder and add an entry with `img`, `name`, `note` and `alt`.
- **`css/style.css` → `:root`**: brand colours and fonts.

## Before launch
1. Confirm the WhatsApp number. `077237566` is converted to `23277237566` (Sierra Leone code 232, leading 0 dropped). Test one enquiry button from a phone.
2. Add the official Facebook page URL (`facebookUrl`). Until then the links read "coming soon".
3. Add shoe photographs (the Shoes section is a placeholder) and more jackets or blazers.
4. Replace the `og:image` path in `index.html` with a full `https://` URL after deployment.
5. Confirm delivery pricing wording and opening hours per day.

## Notes
- Collections are built from `CATEGORIES` by JavaScript. Without JavaScript, visitors see a prompt to message on WhatsApp.
- Fonts are system fonts (Didot / Bodoni where installed, Georgia otherwise), so there are no external font requests. The only external resource is the Google Maps embed.
- Respects `prefers-reduced-motion`.
