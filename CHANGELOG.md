# Changelog

All notable changes to `@alebtz/redm-vue-ui`.

## 2.0.0 — Layout system (unreleased)

This release is about **composition**, not appearance. The visual language — textures, engraved
borders, torn-paper panels, the three fonts, the oxblood accent — is intentionally unchanged.
What changed is the scaffolding that lets components be assembled into a coherent screen.

It is a major version because several defaults changed, and those changes are silent: existing
markup keeps compiling but lays out differently. Read the migration section.

### Added

- **Layout primitives**: `RdrStack`, `RdrRow`, `RdrGrid`, `RdrSection`, `RdrSurface`, `RdrField`,
  `RdrText`, `RdrAppShell`. All use closed prop vocabularies (enumerated `gap` / `size` / `padding`
  values backed by the token scale) so that spacing is always a prop and never a decision.
- **`RdrAppShell`** — the screen skeleton for RedM script UIs: optional `header`, `sidebar`, `main`,
  `footer` slots, `sidebar-width`, `sidebar-side`, `fill`. Collapses the sidebar under 720px.
- **`RdrField`** — label / hint / error / required wrapper for any control, with real `<label for>`,
  `aria-describedby` and `aria-invalid` wiring. Error text supersedes hint.
- **`RdrText`** — closed typographic roles (`body | label | value | caption | title | display`) with
  `tone` and `truncate`.
- **`block` prop on `RdrButton`** — restores full-width behaviour explicitly.
- **`fill` prop on `RdrPanel` / `RdrCard`** — restores full-height behaviour explicitly.
- **`size` prop on every interactive control** — `RdrInput`, `RdrTextarea`, `RdrDropdown`,
  `RdrCheckbox`, `RdrNumberInput` now accept `sm | md | lg`, mapped to shared control heights.
- **`invalid` prop on controls** — renders the error ring and sets `aria-invalid`. Used by `RdrField`.
- **`id` prop on `RdrInput`, `RdrTextarea`, `RdrDropdown`, `RdrNumberInput`** — lets `RdrField for=`
  bind to a real control.
- **`size` prop on `RdrModal`** — `sm | md | lg` → 380 / 560 / 820px.
- **`RdrMenu` / `RdrMenuItem`** — a continuous vertical navigation list with hairline separators,
  left-aligned icon → label → value, and a selected row filled with the game's own `selector`
  marker. `role="menu"`, roving tabindex, arrow/Home/End navigation, disabled rows skipped.
  This exists because navigation is not a button role: stacked buttons read as generic default HTML.
- **`RdrIcon`** — one entry point for two icon sources: `variant="content"` (raster, the game's own
  UI art) and `variant="chrome"` (inline SVG, `currentColor`, themable). Closed name/size enums; an
  unknown name renders a visible placeholder and logs a dev error rather than a silent blank.
- **`RdrButton` variant `solid`** — an inline primary that honours `size` (28/34/42px, 13/15/18px).
  Previously the only filled variant was `default`, a fixed 80px hero slab, so a primary action
  inside a toolbar or form footer had no correct variant.
- **`AGENTS.md` and `llms.txt`** — a machine-followable contract: closed vocabularies, a primitive
  decision tree, canonical recipes, an anti-pattern table, and an output checklist.

### Icons

Fifteen content icons were cut from RDR2's own `itemtype_textures` UI art; eleven shipped after
curation and are packed into a single sprite (`src/assets/icons/rdr-icons.png`, 4×3 grid of 32px
cells, one cell empty) — one request, cacheable, original artwork preserved. `fish`, `gold`,
`documents` and `materials` were dropped: they stay ambiguous even at 2× and even with a label
nearby. They are fixed-colour by design and are not recolourable, and they must always be rendered
next to a text label — never alone as an affordance.

Eight interface icons (`search`, `settings`, `plus`, `minus`, `chevron-down`, `filter`, `lock`,
`map-pin`) are hand-drawn inline SVG on a 24×24 grid, **filled silhouettes rather than strokes**,
optically matched to the game's silhouette family. This matters: at 14–18px, line art at 1.5px
reads as a modern generic icon set no matter what cap or join you pick — engraving is communicated
by mass and contrast, not constant stroke weight. An earlier stroked version was rejected in review
for reading as a foreign icon set.

**Two hard rules**, enforced by a dev warning in `RdrMenu`:

1. *Content vs chrome*: game pictograms for things in the world, engraved vectors for actions on the
   interface.
2. *Badge vs silhouette*: the content set contains two optically incompatible families (white coin
   badge with a dark pictogram; plain white silhouette). Never mix them inside one list or row group.

> **Note on asset licensing:** the fifteen content icons are derivative of Rockstar's game assets,
> as are the pre-existing textures and fonts. They carry no declared licence. If you redistribute a
> build publicly, that exposure is yours to assess; keeping the sprite out of published builds
> removes it.

### Added — state and actions

- **`RdrBadge`** — `tone="neutral|positive|warning|danger|accent"`, `size="sm|md|lg"` (20/24/28px),
  optional decorative `dot`. For conditions, never for names. Sharp corners, tracked caps, engraved
  frame at a 4px width; the label is always rendered, so state is never conveyed by colour alone.
- **`RdrButton iconOnly`** — square rendering with a **required** `label` that becomes the
  `aria-label`. Without a label the component refuses to render icon-only and logs a dev error, so
  a nameless icon button is unrenderable by construction.
- **`.rdr-num` utility** — right-aligns and switches to tabular figures for numeric table columns.
- **`RdrStat` / `RdrStatGroup`** — key figures as hairline-framed cards. `RdrStat` renders its own
  surface, so the frame cannot be forgotten; `RdrStatGroup` takes `items`, `columns` (1–6) and `gap`
  and renders a real list. These exist because the same dashboard, built twice by hand, came out as
  two different compositions: discrete cards once, bare stacks inside one torn surface the next.

### Fixed

- **Disabled buttons were illegible (~3.4:1).** Two compounding `opacity` rules dimmed both fill and
  label into the background, so a disabled button read as broken. Disabled now keeps fill and frame
  at full strength and mutes only the label — 7.8:1.
- **`border-image` hover no longer drops `fill`.** The hover/active rules re-specified
  `border-image-slice` as longhands, and the slice longhand carries no `fill` keyword — so `fill`
  silently disappeared, the middle went transparent, and the page background showed through as a
  black hole inside a red frame. Hover now owns the middle through `background` instead.
- **`.rdr-num` did nothing inside tables.** The global utility (specificity 0,1,0) lost to
  `RdrTable`'s scoped cell rule (0,2,1), so every numeric column stayed left-aligned silently. Now
  restated at higher specificity inside the table.
- **`RdrNumberInput` steppers were oversized and misaligned** — a 40px box with a 24px glyph beside a
  34px field, with no size scaling. Box now maps to the control height (28/34/42) and the glyph to
  14/16/18.
- **`RdrAppShell` sidebar props never applied.** The template read `props['sidebar-width']`, which
  Vue normalisation makes permanently `undefined`, so `sidebar-width` / `sidebar-side` were dead and
  the sidebar was content-sized by accident. Both now read the camelCase accessors.
- **`process.env.NODE_ENV` leaked into the published bundles.** Four components guarded their dev
  warnings with `process.env.NODE_ENV`, which survived into `dist/redm-vue-ui.js` and
  `dist/redm-vue-ui.umd.cjs`. Loading either bundle in a browser context with no bundler `define`
  threw `ReferenceError: process is not defined` **at module evaluation** — the whole library failed
  to register, not just the warning. Now uses `import.meta.env.DEV`, which Vite resolves statically
  at build time; both bundles contain zero `process.env` and zero `import.meta` references.
- **`tone="red"` stretched a button texture across whole surfaces.** It painted `box-red.png`
  (432×100, button-scale art) with `fill` on surfaces of any size, so on a 1290px-wide banner the
  texture's grunge bands streaked horizontally. Red surfaces now use the background-scale art
  (`bg-red.png`, 540×864, pixel-flat interior) with `--rdr-slice-bg`, so only the torn edges scale.
  Also fixed: `tone="red"` + `frame="torn"` swapped the art to `bg-red` but kept the box slices.
- **Cards lost their mottled finish.** `box.png`'s interior is `rgb(23)` with **alpha varying
  153–255** across 89 levels — the mottle comes from that transparency compositing over the
  surface tone underneath, not from the RGB. The tone/frame split replaced the artefact with a
  flat fill, and the first restoration attempt put `rgb(23)` underneath the texture, where the
  transparency has nothing to reveal and the card goes flat. `tone="default"` now layers the real
  box texture over `--rdr-color-surface` (#262626), which is what the pre-split code did. Measured
  reproduction of the original: 22/23/24 at 1/58/38% before, 1/62/35% after.
- **Tables drew two outlines.** `RdrTable` already paints its own engraved `crafting_outline` frame
  on `::before`; wrapping it in `RdrSurface frame="hairline"` added a second plain ring on top. The
  table recipe prescribed exactly that combination. Tables now go in
  `RdrSurface padding="none" frame="none"` and keep only the drawn frame.
- **`RdrGrid` could overflow its container.** Hardened grid children with `min-width: 0`; wide
  tables now scroll inside a wrapper rather than forcing the grid wider than its parent. Nothing is
  clipped.
- **`frame="torn"` cropped content at the edges.** Content is now inset clear of the ragged edge
  through `--rdr-torn-inset-*` tokens (`max(padding, inset)` per side), at every padding and width.

### Changed — buttons

- **Labels on `solid` and `subtle` now render uppercase with `--rdr-tracking-label` (0.08em)**
  instead of Title Case at a hardcoded 0.02em. The kit had the tracking token and never applied it
  to buttons; without it, a button label carried no period voice and read as default HTML. The
  `default` hero variant keeps its own treatment.
- **Fixed a crushed engraved frame.** `--rdr-border-image-width` is 30px, tuned for large panels,
  but was applied to 28/34/42px controls — top and bottom frame edges overlapped and rendered as a
  muddy double-stroke. Per-size frame tokens (`--rdr-frame-control-sm/md/lg` = 6/8/10px) now keep one
  clean rule at every tier.
- `solid` gained a faint red inner pinline so it reads as primary against `subtle`'s flat fill;
  previously the two differed only by a shade of grey.
- `RdrButton`'s icon slot is now size-aware: content and chrome icons render at 14 / 16 / 18px
  across `sm` / `md` / `lg`, and rows reserve enough left padding that short labels no longer slide
  under the pinned glyph.
- `subtle` gained a faint inset top edge so small rows read as deliberate controls rather than
  naked outlines. Its flat, ornament-free role is unchanged, and it did not become a filled variant
  (`solid` is the filled one).
- `default`'s resting label colour went from muted to full text — the 80px hero slab no longer
  reads as disabled.

### Changed — token layer

- **Spacing scale rebuilt as strictly monotonic** on a 4px base:
  `--rdr-space-1` (4) · `-2` (8) · `-3` (12) · `-4` (16) · `-5` (20) · `-6` (24) · `-8` (32) ·
  `-10` (40) · `-12` (48) · `-16` (64).
  Legacy `xs/sm/md/lg/xl` remapped from `5/10/15/25/50` to `4/8/12/16/24`.
  The old scale was not monotonic — `lg` and `xl` were both 50px.
- **Type scale rebuilt**: `11 / 13 / 15 / 18 / 24 / 32 / 44` with per-step line-heights and a label
  letter-spacing token. Previously `xs` alone was 16px and body text was 18–20px, leaving no room for
  hierarchy.
- **Control heights tokenised**: 28 / 34 / 42px.
- **Borders tokenised**: hairline 1px, thick 2px, sharp radius by default.
- **`--rdr-color-danger`** added for error states.
- **Nine-slice frame tokens**: `--rdr-slice-bg` (14 22 20 20), `--rdr-slice-box` (14 28 16 14),
  `--rdr-slice-box-red` (14 21 16 14), plus matching `--rdr-frame-*` widths. Measured from the
  artwork's alpha ramps.

### Changed — textures are nine-sliced

Framed textures were applied with `background-size: 100% 100%`, which stretched the artwork to the
element's aspect ratio. On a 1400×600 panel a 540×864 torn-edge texture distorted ~2.6×
horizontally, producing a visible grey smear along the panel edge; the same happened to the button
box texture behind wide buttons.

`bg.png`, `bg-red.png`, `box.png` and `box-red.png` are now `border-image` nine-slices with slice
values measured from the art, applied across `RdrPanel`, `RdrSurface`, `RdrCard`, `RdrButton`,
`RdrModal`, `RdrAppShell` and the slider panel. Edge detail no longer distorts at any size, and
appearance at the artwork's native aspect ratio is unchanged.

`divider.png` is deliberately **still** a stretched background — it is a 432×4 soft rule with
tapered ends, not a frame, and nine-slicing a 2px-tall rule would add fragility for no gain.

### Changed — delivery

- **CSS no longer embeds assets as base64.** `dist/style.css` went from **1,612,244 → 44,914 bytes**
  (−97%). Fonts and textures are emitted as real files in `dist/assets/` and referenced by relative
  URL, so they cache independently of the CSS.
  Note: Vite 5 force-inlines `url()` assets whenever `build.lib` is set — `assetsInlineLimit: 0` has
  no effect on its own — so this is implemented by a `generateBundle` plugin in `vite.config.js`.
- **Fonts converted from TTF/OTF to woff2 at full coverage** (no subsetting, no dropped glyphs):
  850,956 → 255,396 bytes (−70%). `RDR_Lino_Regular.ttf` alone carries 595 glyphs in a 739KB `glyf`
  table; woff2 recovers most of it with zero loss of character coverage.

---

## Migrating from 1.x

These four changes are **silent**: the build will succeed and the page will render, just not the way
it used to.

### 1. Buttons are no longer full-width

`RdrButton` now defaults to `width: auto` so buttons can sit side by side. Any button that relied on
filling its container must opt in:

```diff
- <RdrButton>Buy supplies</RdrButton>
+ <RdrButton block>Buy supplies</RdrButton>
```

### 2. Panels and cards no longer fill their container's height

```diff
- <RdrPanel>...</RdrPanel>
+ <RdrPanel fill>...</RdrPanel>
```

### 3. `padding` enum values moved for `RdrCard` and `RdrPanel`

Both now map to the shared scale: `none` 0 · `sm` 8 · `md` 16 · `lg` 24 · `xl` 40.
Previously `md` was 25px, `lg` 50px, and `xl` 75px on Card but 50px on Panel. Containers will tighten.

### 4. The global type and spacing scale changed

Every font size and spacing value shifted. Screens built on the old scale will look different — that
is the point, but expect to re-tune layouts rather than assume they are untouched.

### Also worth knowing

- `RdrModal`'s default changed from `50% × 50%` to a 560px-wide, content-height dialog. Use
  `size="sm|md|lg"`. The `width` / `height` props still work and still win when set explicitly.
- If you bundle this library rather than loading `dist/style.css` directly, your bundler must now
  emit `dist/assets/*` alongside the CSS. In NUI terms: ship the `assets/` folder next to the CSS.

### Recommended: move to the primitives

Existing `RdrCard` / `RdrPanel` usage keeps working, but `RdrSurface` supersedes both. Spacing via
inline `style="margin-top: …"` should become `RdrStack gap="…"`. See `AGENTS.md` — including for
agent-generated code, which is the primary supported authoring path.

---

## 1.2.2

Prior state. Published 2026-09-18.
