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
Constraints: static, no build; folder-drop publishing (`design/ui-ux/<slug>/about.txt`, images, optional same-name `.txt` captions); existing contact details; Host Grotesk on landing and design; photography still Jost + Spline Sans Mono.

## Direction contract

THESIS: A plain, confident index of work built on the structure of a24films.com/films (structure only, not its brand): white page, hairline columns, very large medium-weight headings, big images, tiny captions. The work supplies the colour. Refuses everything tried before it: dark design-app costume, riso halftones, paper texture, fluted glass, orange masthead.

OWN-WORLD: #FDFDFD, ink #111111, hairlines #E6E6E6, Host Grotesk 500 for all display (user asked for a Google font close to the A24 one, not Geist or Inter), Spline Sans Mono for years only. Square corners, no shadows. Orange #FF5A1F only on the landing tile and text selection.

STORY: Visitor sees who, contact and four UI/UX works with more peeking below. Hovering a work turns the big name into the project's name, type, date and caption, while the work opens sideways to show all its other images as thumbnails at once (up to four, then +N); pointing at one shows it large in the main spot, and moving off brings the first image back. Covers: a large, readable screen on a soft colour, running off the bottom edge only; the whole device need not show. No panning: a cursor-driven filmstrip was tried and dropped because the right-hand work ran backwards; it runs edge to edge of the right side and pushes its neighbour's image away; the neighbour's name stays underneath and can still be hovered, everything else goes behind frosted glass, tinted very faintly with the project's dominant colour (text always sits above the glass, never behind it).  Click views an image full size. Graphic design follows in the same scroll.

CONTENT MODEL: one project = one or more images + name + caption + type + date. Optional work line (what he did), from his Framer site. No per-image captions.

FIRST VIEWPORT: Left third sticky: nav, name on two lines, one-line description, contact at the bottom. Right two thirds scroll: works two by two, two full rows and part of the third. The hovered image never moves from under the cursor. No project pages on desktop. Touch screens: a tap opens the project as its own page with the same details, then its images.

FORM: seed: none (pinned) - "essentials + 3-4 sample works should be immediately visible, then they can scroll down further for more works", "use the a24 site as the basis"; "left side is sticky, right side is scrollable, 4 are immediately visible with more peeking out from below", "on hover, the other options disappear and my name changes to the project name", "i don't want each project to have it's own page" (desktop), "mobile: its own page", "each image will NOT have a caption"; UI/UX first with short write-ups, graphic as a plain gallery without them.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
