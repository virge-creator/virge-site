---
name: add-partner
description: Add, update or remove a Virge network partner (logo, link, Dutch and English description) on the homepage teaser and the /partners/ pages. Use when asked to add or change a partner or netwerkpartner.
---

# Network partner

Partners live in `src/data/partners.ts`; array order is display order. `NetworkPartners.astro` renders that list on both homepages and both `/partners/` pages, so a partner needs one entry and one logo, with no changes to pages or i18n files.

## Steps

1. **Collect the facts.** You need the name, the website URL and a logo. Open the partner's own site for what they do and how they spell their name. Ask the user only for what the site does not settle. Done when the URL returns 200 (`curl -s -o /dev/null -w '%{http_code}' -L <url>`) and every claim you will make is on their site or came from the user.
2. **Place the logo** in `public/images/partners/<kebab-name>.<png|svg>`. Use the file the user supplied or the official one from the partner's site, never a redrawn version. It sits on a white tile, so a white logo needs the partner's dark variant. Trim excess empty margin and keep a PNG around 400px wide. Done when you have looked at the image and know its real pixel dimensions (`file <path>`; for SVG, the `viewBox`).
3. **Add the entry** to `partners.ts`, at the end unless the user gives an order. Write one factual sentence per language that starts with the partner's name and says what they do for whom, at about the length of the Toren 7 entry. The Dutch reads as written Dutch, not a translation. Describe the partner, and leave out claims about joint work with Virge unless the user supplied them.
4. **Check it renders.** Run `npx astro build`. Then, against `npx astro dev`, screenshot `/nl/partners/`, `/en/partners/`, `/nl/` and `/en/` at 1440px and 390px wide with the Playwright Chromium in `~/.cache/ms-playwright/chromium-*/chrome-linux*/chrome`, and look at the images. Done when the build completes, the logo is legible and undistorted on its tile, and nothing overflows.

To remove a partner, delete its entry and its logo file, then do step 4.
