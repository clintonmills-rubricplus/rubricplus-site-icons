# rubric+ marketing site

The public marketing site for rubric+, the assessment-evidence platform for Australian schools.
Built with **Astro** (static, fast, SEO-friendly) on the rubric+ design system. This is a pre-launch
build — reviewed locally, hosted later on Replit, with the live Wix site left untouched until then.

Built the "idea coding" way: you describe the change in plain English and Claude Code makes it.

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # production build into dist/
npm run preview  # serve the production build
```

Any static host works (Replit, Netlify, Vercel): build, then serve `dist/`.

## Where things live

- `src/pages/` — one file per route (home `index.astro`, `how-it-works`, `platform`, `who-its-for`,
  `security`, `about`, `insights`, `contact`, `privacy`, plus a custom `404`).
- `src/components/` — `Header`, `Footer`, `ScreenFrame`/`SceneFrame`, `FAQ`, and the interactive
  How it works pieces (see below). `ScreenFrame` takes `zoomable` (click-to-enlarge lightbox, used
  on the platform page) and `eager` (for the homepage hero shot, the largest thing on the page).
- `src/styles/global.css` — **the design tokens** (brand green `#3ccb86`, ink, fonts) in an
  `@theme` block, plus the shared component classes. This is the contract between the code and
  anything Claude Design produces.
- **Typography system:** Montserrat (`--font-display`) for headings, buttons, eyebrows and
  trust marks; Poppins (`--font-body`) for body text and captions; JetBrains Mono strictly for
  the product-UI recreations (Scene panels, frame chrome), where it depicts the platform.
  Eyebrows use the shared `.eyebrow` class (variants `--mute`, `--bright`), bylines and
  footnotes use `.caption` (variant `--light`). Never style these inline — change the class
  and the whole site follows. There is no separate written brand typography guide; this file
  and `global.css` are the source of truth.
- **Type roles for headings and body:** every heading and body block uses a role class from
  `global.css` — `.h-hero` / `.h-hero--split` (page h1s), `.h-section` (homepage h2s),
  `.h-sub` (inner-page h2s), `.h-card` (card titles), `.lede` / `.lede--split` (hero
  subtitles), `.body-lead` / `.body-std` / `.body-card` (body copy). Never write arbitrary
  `text-[..px]` heading stacks on pages; use the role.
- **Shared visual system:** radii tokens (`--radius-frame` 12px for all product frames,
  `--radius-ui` 8px, pill), motion tokens (`--time-quick/standard/slow`), one hero treatment
  (warm band + dot grid; the green top bar is homepage-only), `CtaBand.astro` for every dark
  call-to-action band, and the `.rb-reveal` scroll reveal (progressive: content stays visible
  if JS fails — the `.rb-js` class on `<html>` gates the hidden pre-reveal state).
- `src/consts.ts` — site identity, nav, the six product views.
- `public/` — brand logos, the Microsoft Azure logo, anonymised product screenshots
  (`public/screens/`), the share image `og.png`, favicons. Drop Claude Design exports here.
- After dropping a new screenshot into `public/screens/`, run `node scripts/optimize-images.mjs`
  to generate its `.webp` sibling, and add its size to the `DIMS` map in `ScreenFrame.astro`.
- Fonts are **self-hosted** via `@fontsource` (no third-party calls), good for the ST4S posture.

## Voice (June 2026)

The copy is written to be **considered**. The working rules: lead with naming the thing rather
than "granularity"; say what we have seen at Terrace rather than claiming; every important line
appears once, on the surface where it lands hardest; where copy touches the student, the gap is
named and the work stays theirs; "evidence" not "data" in school-facing copy; no em dashes; no
defining by opposition. The freshest language lives in the workspace `Meeting Gold/` library, and
it outranks any older reference material.

## The interactive "How it works" journey (the centrepiece)

One pass: **Act 1 — mark it → marking is reporting → Act 2 — it reaches everyone.**

The journey is **two-sided**: a page-level toggle switches the whole story between
**Senior English (qualitative, Sarah, descriptors)** and **Mathematical Methods (quantitative,
Oliver, per-question sliders)**. Everything tagged `data-mode-qual` / `data-mode-quant` swaps
together: marking demo, reporting flow, and the Act 2 step text and scenes. English is the
default. The Methods exam is invented (syllabus-register stems with public formulas), the ISMG
table is the public QCAA rubric, and the screen opens at full marks because that is how the real
product greets a marker: drag down where the student lost ground.

- `QuantDemo.astro` — twelve sliders, the familiarity mix (SF/CF/CU) totalling itself, the ISMG
  converting percentage to the mark with a live highlight. Broadcasts `rubric:mark-quant` with
  `{ total, pct, mark, qs }`.
- `QuantReportFlow.astro` — the Methods reporting twin (12 MAM IA2), wired by the same
  `wireReport` script via `data-rf` (the `rf-*` styles now live in `global.css` for both flows);
  mirrors Oliver through the report and the QCAA sheet.
- Scenes 8–12 in `Scene.astro` are the quant variants (Discovery familiarity bars, the
  students-by-questions heat map, classes-by-questions, the parent card, the growth arc); Oliver's
  row and panels follow the sliders the same way Sarah's follow the ticks.

- `MarkingDemo.astro` — a faithful, interactive recreation of the QCAA Instrument-Specific Marking
  Guide. Three criteria × five bands of descriptors, single-select per characteristic, a Section
  Score and a "Varied by" control. Section score = sum of the ticked descriptors' band values ÷
  number of descriptors. Defaults reproduce Sarah's real 21/25 (8/7/6 = A).
- `ReportFlow.astro` — the reporting lifecycle: the report table, the Assessment Life Cycle Centre,
  and interactive **Verify → Publish** that flows the cohort to Published and reveals the
  auto-generated **QCAA Assessment Submission** sheet.
- `EvidenceScrolly.astro` + `Scene.astro` — the sticky scroll story (Act 2): Sarah's view → class
  heat map → cohort heat map → leader → parent → growth. The heat maps are live (hover any cell).

**Live link between them:** `MarkingDemo` broadcasts the result on a `rubric:mark` window
`CustomEvent`. `ReportFlow` mirrors Sarah's row into the report and the QCAA sheet, and
`Scene.astro` carries the same event into Act 2: her Discovery panel (band chips, bars, comment,
next focus), her row on the student heat map, and the parent card all follow the visitor's own
mark. The band mapping lives in `Scene.astro` (`BANDS`): KA out of 9, OD and TF out of 8, letters
A to E. School-level panels stay static on purpose, because one student does not move school-wide
figures.

The heat maps are keyboard accessible: one tab stop per map, arrow keys move between cells, and
focus drives the same tooltip as hover.

The journey stays on the same three criteria everywhere: **Knowledge application, Organisation and
development, Textual features.** Keep new copy and scenes consistent with that.

## Status / still to do

- The **Book a demo** form is a mockup. Wire it to Supabase (insert into a `demo_requests` table,
  with an optional email alert) at hosting time.
- The Discovery, Intelligence and Perspective panels are faithful recreations in the platform's
  visual language. When anonymised screenshots of those views exist, they can replace the
  recreations the same way Studio and Publisher shots did.
- Proof figures and quotes are now the real, cleared ones (Dr Selena Fisk leads, QCAA appears
  titles-only by Clinton's call). Two stronger quotes are deliberately held back pending wording
  confirmation: the student line ("Sir, how would I know what they're testing?") belongs beside
  the Discovery panel, and the Jason Lodge wellness-is-resilience lines belong with validation.
  Confirm with their sources before they go in.

## Collaboration

Shared via this GitHub repo. Each person clones it, edits with their own Claude Code, then `pull`
before a session and `commit` + `push` after. Optionally work on branches and review each other's
changes before they merge.
