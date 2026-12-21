# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: prospective clients.** People who might hire Edward, such as companies, event organizers or individuals, browse the work to judge his eye and reliability, then get in touch.
- **Secondary: personal audience.** Friends, family and other photographers looking through the work for its own sake.

Clients come first, but the site is still a personal portfolio, not a services storefront.

## Product Purpose

Ed's Gallery is Edward's photography portfolio: one place for everything he shoots, browsable by category. It shows range and quality, and a visit should be able to end in a direct inquiry. Success means a visitor who likes the work can reach Edward easily.

No specific paid service is being promoted yet (confirmed). The site should not present packages, pricing or a services menu.

## Positioning

The work is personal and observational: street, travel and architecture, "capturing live and fleeting moments to look back on." Commissioned work (corporate/events, portraits) sits beside it. The portfolio is one photographer's full body of work, updated as he shoots, rather than a curated agency showcase.

## Operating Context

- Edward publishes by dropping photos into a category folder in this GitHub repository. Nothing else is needed.
- A GitHub Action (`.github/workflows/compress.yml`) resizes any image over 500KB to a 1920px long edge and about 500KB, then commits the result.
- At runtime the page reads the repository tree from the GitHub API (`Svrachi/edsgallery`, branch `main`) and builds the gallery from whatever it finds.
- Visitors browse on desktop and mobile, open photos full screen, and contact Edward by email or phone.

## Capabilities and Constraints

- **Must stay (confirmed):**
  - Folder-drop publishing: adding a photo to `images/<Category>/` publishes it with no code edit.
  - Static, free hosting: plain HTML/CSS/JS, no build step, no paid platform.
  - Categories: Portraits, Travel, Street, Corporate / Events (folders `images/Portraits`, `images/Travel`, `images/Street`, `images/Corporate`).
  - Contact by direct email and phone link, not a booking form.
- **Current features:** shuffled "All / Random" view, category filter, full-screen lightbox with keyboard and arrow navigation, contact modal.
- **Technical facts:** files are camera exports (`DSCF####.jpg`) with no titles, captions, dates or locations. The GitHub API is unauthenticated, so it is rate-limited and can fail.
- **Open:** the bio mentions architecture and future product/event work, but there is no architecture or product folder yet. Adding categories is undecided.

## Brand Commitments

- Name: **Ed's Gallery**. Byline: "Photography & Visual Artistry".
- Voice: first person, plain and friendly ("Hi, I'm Edward…"). Edward speaks for himself, with no agency "we".
- Contact details already live on the page (contact modal in `index.html`). Reuse them; don't change them.

## Evidence on Hand

- About 349 photos in `images/`: Corporate 150, Travel 103, Street 75, Portraits 21.
- Bio copy in `index.html`.
- There are no testimonials, client names, logos, press, awards, pricing or photo captions. Don't invent any of them.

## Product Principles

1. **The photographs lead.** Every other element exists to show the work or to help someone reach Edward.
2. **Publishing stays effortless.** A change that adds steps to "drop a photo in a folder" breaks the product.
3. **Contact is always one step away,** but the site never turns into a sales page.
4. **Honest and personal.** Only real work and real facts; it reads as one person's portfolio.
5. **Light to load, cheap to run.** Static, free to host, and kind to mobile data.

## Accessibility & Inclusion

No formal standard has been set. Baseline expectation: the gallery, lightbox and contact work by keyboard and on mobile. Photos currently have no alt text; there is no caption data to build it from yet.
