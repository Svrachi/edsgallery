# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: prospective clients and employers.** People who might hire Edward for graphic/UI/UX design or for photography. They browse the field they care about to judge his eye and skill, then get in touch.
- **Secondary: personal audience.** Friends, family, other designers and photographers looking through the work for its own sake.

Clients come first, but the site is still a personal portfolio, not a services storefront.

## Product Purpose

Edward Rebutoc's personal site for two separate fields: **graphic design / UI/UX** and **photography**. The two are kept separate on purpose (confirmed):

- **Landing page (`/`):** leads with Edward's name and sends visitors into one field or the other. Nothing more.
- **Design portfolio (`/design/`):** two parts (confirmed).
  - **UI/UX** is the main showcase: a small, curated set of his best projects, each shown through finished visuals with a short "cliff notes" write-up of what the project or product was. There are no long case studies.
  - **Graphic design** is a plain gallery, like the photography page, with no write-ups.
  - Name and contact details sit at the top. The UI/UX projects scroll sideways, with 2–3 fully visible and the rest peeking in from the side.
- **Photography (`/photography/`):** the existing "Ed's Gallery" page, one place for everything he shoots, browsable by category.

In both fields the site shows range and quality, and a visit should be able to end in a direct inquiry. Success means a visitor who likes the work can reach Edward easily.

No specific paid service is being promoted yet (confirmed). The site should not present packages, pricing or a services menu.

## Positioning

One person who both designs and photographs, presenting each discipline on its own terms rather than as a blended "creative" grab-bag.

- **Design:** a few strong pieces, chosen and explained briefly.
- **Photography:** the work is personal and observational: street, travel and architecture, "capturing live and fleeting moments to look back on." Commissioned work (corporate/events, portraits) sits beside it. It is one photographer's full body of work, updated as he shoots, rather than a curated agency showcase.

## Operating Context

- Edward publishes photos by dropping them into a category folder in this GitHub repository. Nothing else is needed.
- Edward publishes design work the same way (confirmed). Each UI/UX project is a folder in `design/ui-ux/` with its images and short text files: a brief write-up per project, and an optional short note per image. Graphic design pieces are images dropped into `design/graphic/`.
- A GitHub Action (`.github/workflows/compress.yml`) resizes any image over 500KB to a 1920px long edge and about 500KB, then commits the result.
- The same action runs `.github/scripts/photo_wall.py`, which makes the small photos in `photography/thumbs/` and the list in `photography/photos.json` that the photography page reads. Neither is edited by hand. GitHub's file list is the page's backup.
- At runtime the page reads the repository tree from the GitHub API (`Svrachi/edsgallery`, branch `main`) and builds the gallery from whatever it finds.
- Visitors browse on desktop and mobile, open photos full screen, and contact Edward by email or phone.

## Capabilities and Constraints

- **Must stay (confirmed):**
  - The two fields stay separate, reached from one landing page.
  - Folder-drop publishing: adding a photo to `images/<Category>/` publishes it with no code edit, and adding a project folder to `design/ui-ux/` or an image to `design/graphic/` publishes design work the same way.
  - Static, free hosting: plain HTML/CSS/JS, no build step, no paid platform.
  - Categories: Portraits, Travel, Street, Corporate / Events (folders `images/Portraits`, `images/Travel`, `images/Street`, `images/Corporate`).
  - Contact by direct email and phone link, not a booking form.
- **Current features:** shuffled "All / Random" view, category filter, full-screen lightbox with keyboard and arrow navigation, contact modal.
- **Technical facts:** files are camera exports (`DSCF####.jpg`) with no titles, captions, dates or locations. The GitHub API is unauthenticated, so it is rate-limited and can fail.
- **Design portfolio content:** ten real UI/UX projects, with text taken from Edward's own Framer portfolio (edwardrebutoc.framer.website) where he had written it. Fiatgate, EBANQ and Mijn Visa have captions written from public pages, for him to check. Years are not known yet. Graphic design is still placeholders.
- **Open:** the bio mentions architecture and future product/event work, but there is no architecture or product folder yet. Adding categories is undecided.

## Brand Commitments

- Site-wide name: **Edward Rebutoc** (confirmed), leading the landing page.
- **Ed's Gallery** stays the name of the photography side. Byline: "Photography & Visual Artistry".
- The three pages should feel related (confirmed). The photography page keeps roughly its current look; the design portfolio is a little more elaborate, since it is itself a sample of his design skill, but subtle overall, with only a few bold elements (confirmed).
- Voice: first person, plain and friendly ("Hi, I'm Edward…"). Edward speaks for himself, with no agency "we".
- Contact details already live on the page (contact modal in `index.html`). Reuse them; don't change them.

## Evidence on Hand

- No design work collected yet. Placeholder design projects must be labelled as placeholders.
- About 349 photos in `images/`: Corporate 150, Travel 103, Street 75, Portraits 21.
- Bio copy in `index.html`.
- There are no testimonials, client names, logos, press, awards, pricing or photo captions. Don't invent any of them.

## Product Principles

1. **The work leads.** Every other element exists to show the photographs or design pieces, or to help someone reach Edward.
2. **Two fields, kept apart.** A visitor picks design or photography and stays in that field; neither dilutes the other.
3. **Publishing stays effortless.** A change that adds steps to "drop a photo in a folder" breaks the product.
4. **Contact is always one step away,** but the site never turns into a sales page.
5. **Honest and personal.** Only real work and real facts; it reads as one person's portfolio.
6. **Light to load, cheap to run.** Static, free to host, and kind to mobile data.

## Accessibility & Inclusion

No formal standard has been set. Baseline expectation: the gallery, lightbox and contact work by keyboard and on mobile. Photos currently have no alt text; there is no caption data to build it from yet.
