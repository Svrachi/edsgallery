---
version: 1
slug: "design-index-html"
primary_target: "design/index.html"
related_targets: ["index.html"]
---

# Surface brief: landing + design portfolio

Scope: `/` (landing chooser) and `/design/` (design portfolio). `/photography/` is the incumbent Ed's Gallery page, moved, not redesigned yet.
Mode: landing = Persuade-lite (pick a field); design = Experience (the work leads).
Audience/job: prospective clients and employers pick a field, judge the work, reach Edward.
Proof: no design work collected yet; ship clearly labelled placeholder projects. Real photos exist for the landing's photography tile.
Constraints: static, no build; folder-drop publishing (`design/ui-ux/<slug>/about.txt`, images, optional same-name `.txt` captions); existing contact details; Hanken Grotesk on landing and design; photography still Jost + Spline Sans Mono.

## Direction contract

THESIS: The design portfolio is the front cover of a magazine printed on toothy paper: the name is the masthead, one abstract artwork sits framed on plain paper with no text over it, the project titles are the cover lines, and the UI/UX work is laid across the bottom as prints. Refuses the halftone/riso zine (v2, "looks a little weird"), the dark design-app costume (v1) and the generic card grid.

OWN-WORLD: Warm paper #F3E7DB with a lit paper-tooth texture multiplied over the whole page; near-black ink #1C1815; orange #FF5A1F for the masthead and email; cyan #3BC1CA, deep teal #043F39 and peach #F2C59F from the cover art (WebGL fluted glass over a soft gradient, assets/fluted.js). Images get lifted blacks and grain so they read as printed; the viewer stays clean. Hanken Grotesk only, 900 for display.

STORY: Visitor reads the name, sees the project titles and contact, looks across 2-3 UI/UX prints with short notes, scrolls sideways for more, browses graphic work, then emails.

FIRST VIEWPORT: Small nav strap, full-width masthead on plain paper; below it cover lines left, one framed fluted-glass plate in the middle column, contact right, UI/UX prints with the next one peeking from the right.

FORM: seed: none (pinned) - "really does look like the front page of a magazine", "a texture filter that adds a grainy/papery textured look to the site + the images", "tactile paper feel", the fluted gradient image the user made in pryzm.design, "the background with the fluted glass makes it unreadable ... something more subtle ... art magazines for reference"; layout cues from a24films.com/films; earlier pins still hold: 2-3 works visible with the rest peeking, UI/UX first with short write-ups, graphic as a plain gallery, orange + teal, Hanken Grotesk, light paper.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
