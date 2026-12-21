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
Constraints: static, no build; folder-drop publishing (`design/projects/<slug>/about.txt`, images, optional same-name `.txt` captions); existing contact details; Jost + Spline Sans Mono shared with photography.

## Direction contract

THESIS: The design portfolio is a design file you can walk through: frames on a dark canvas, selection boxes and layer lists, every visual pulled through a two-ink risograph print. It refuses the default card-grid portfolio. The landing plays the usual name-plus-two-tiles split straight (user's pick).

OWN-WORLD: Near-black ink ground with dot grid and rulers; two riso inks, fluorescent pink and aqua, misregistered; aqua is the selection/bounding-box colour, pink the label and frame-name colour; grain over everything; Jost uppercase display, Spline Sans Mono for measurements, coordinates and labels.

STORY: Visitor lands, picks Design or Photography. On Design they scan frames on the canvas or the Layers list, hover a frame to see it selected and printed in true colour, read the cliff notes in the Properties panel, open a visual full-size, then contact Edward.

FIRST VIEWPORT: Desktop: thin toolbar (home link, file name, contact); left Layers panel; canvas with rulers and a huge selected text layer "Design work" with handles and a W×H tag, intro line under it, first project frame starting below the fold line; right Properties panel. Mobile: toolbar plus canvas, panels folded inline.

FORM: seed: none (pinned) — "make use of bounding boxes and usual design application UI tendencies, but mix them with a risograph effect/filter. Preferrably something duo-tone. I want the website to be dark mode." Landing: "C would probably be the best pick" (The usual).

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
