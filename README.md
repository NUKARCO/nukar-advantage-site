# NUKAR ADVANTAGE — Website

Website for **NUKAR ADVANTAGE**, which rents and leases vehicles to rideshare, delivery and contract courier drivers for commercial use. Operated by NUKAR COMPANY, INC (Murrieta, CA).

Plain static HTML/CSS/JS — no build step, nothing to install. Hosts free on GitHub Pages.

## Pages

| File | Page |
|---|---|
| `index.html` | Home — hero, how it works, fleet, what's included, requirements, rental application, FAQ |
| `vehicles.html` | Vehicles — sedan, hybrid, cargo van, what's included, requirements |
| `about.html` | About — story, values, why NUKAR, who we serve |
| `contact.html` | Contact — phone, email, address, hours, message form, map |

Shared files live in `assets/`: `css/site.css` (all styling), `js/config.js` (your business details), `js/site.js` (behavior), `img/` (logos and favicon).

## Edit your business details

Open **`assets/js/config.js`**. Phone, email, address, prices, legal name and links fill in across every page automatically.

- **Prices:** set `priceFrom`, `priceSedan`, `priceHybrid`, `priceVan` (e.g. `"$289"`). Blank shows "Call for rate".
- **Office hours:** the hours tables are in the footer of each page and on `contact.html`.
- **Service areas:** the "Areas we serve" list is in each page's footer.

## Vehicle photos

Put photos in `assets/img/vehicles/` with these names (`.jpg`, `.jpeg`, `.png` or `.webp` all work). Until a file is there, the card shows a drawn illustration instead.

| File name | Vehicle |
|---|---|
| `ford-fusion-white` | Ford Fusion, white (default color) |
| `ford-fusion-black` | Ford Fusion, black (color swatch) |
| `toyota-corolla` | Toyota Corolla |
| `toyota-prius` | Toyota Prius hybrid |
| `ford-edge` | Ford Edge SUV |
| `dodge-grand-caravan` | Dodge Grand Caravan minivan |
| `ford-transit` | Ford Transit cargo van |

Wide photos (about 16:10) look best. Vehicle names and specs are in `index.html` and `vehicles.html`.

## Forms

The rental application (home page) and the contact form open a pre-filled email to `email` by default. To receive submissions directly in your inbox, create a free form at [Formspree](https://formspree.io) and paste its endpoint into `formEndpoint` in `config.js`.

## Brand

Colors and fonts match nukarco.us and the NUKAR calculators (`nukarco.github.io/CALCULATORS`):

- NUKAR red `#C90D00` / bright `#E3261A` / accent `#FF1100`, deep red `#9E0A00`
- Charcoal `#16181B`, page `#0E0F11`, steel `#5D6168` · `#8A8E95` · `#A2A6AD`
- Amber `#F2BD4B` (status), green `#5FD38A` ("included")
- Headlines: Barlow Condensed · Body: Archivo

## Publish on GitHub Pages

In the GitHub repo go to **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save. The site goes live at `https://<account>.github.io/nukar-advantage-site/`. A custom domain can be added on the same screen.

## Before launch

- [ ] Fill in weekly prices in `config.js`
- [ ] Confirm the areas served list
- [ ] Terms & Privacy link to nukarco.us (dealership pages) — add rental-specific terms
- [ ] Have counsel review the FAQ wording on insurance and commercial use
- [ ] Add driver reviews once you have real ones
- [ ] Set up `formEndpoint` so applications arrive without relying on the driver's email app

## A2P 10DLC (text messaging) compliance

Added November 30, 2026. For carrier registration of your texting number:

- **Privacy Policy URL:** https://nukarco.github.io/nukar-advantage-site/privacy.html
- **Terms & Conditions URL:** https://nukarco.github.io/nukar-advantage-site/terms.html (SMS section: `terms.html#sms`)
- **Opt-in location:** the "Text messages (optional)" checkboxes at the bottom of the Rental request form (home page, `#apply`) and the Contact form (`contact.html`). Both are unchecked by default and optional.
- **Brand:** NUKAR COMPANY, INC, doing business as NUKAR ADVANTAGE.
- **Program name:** NUKAR ADVANTAGE Rental Alerts.
- Consent wording, timestamp and page are included in every form submission. Keep these records.
- If you change what you text people about, how often, or the opt-in wording, update the forms, `terms.html` and your campaign registration together so they match.
