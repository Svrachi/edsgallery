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

STORY: Visitor sees who, contact and four UI/UX works with more peeking below. Hovering a work turns the big name into the project's name with its details, and the other works fade back in place. Clicking opens the project: its images fill the right side, the left keeps the details and a way back. Graphic design follows the UI/UX works in the same scroll.

FIRST VIEWPORT: Left third sticky: nav, name on two lines, one-line description, contact at the bottom. Right two thirds scroll: works two by two, two full rows and part of the third. Hover never moves or replaces anything on the right. Under 1000px: one column, no hover preview, tap opens the project.

FORM: seed: none (pinned) - "essentials + 3-4 sample works should be immediately visible, then they can scroll down further for more works", "use the a24 site as the basis"; "left side is sticky, right side is scrollable, 4 are immediately visible with more peeking out from below", "on hover, the other options disappear and my name changes to the project name"; UI/UX first with short write-ups, graphic as a plain gallery without them.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
