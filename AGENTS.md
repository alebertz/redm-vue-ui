# AGENTS.md — Building screens with RedM Vue UI

You are building a NUI screen for a RedM (Red Dead Redemption 2) server script, using the
`@alebtz/redm-vue-ui` Vue 3 component library.

**Read this whole file before writing markup.** It is a contract, not a suggestion. The library
enforces closed vocabularies: if you pass a value that is not listed here, the prop validator
rejects it and the prop silently falls back to its default. That means a wrong value does not
error — it just renders wrong. Use only the values in this document.

---

## Rule 0 — Composition over configuration

**Never use CSS to place or space things.** No `style="margin-top: 20px"`, no `style="display:flex"`,
no `style="gap: 12px"`, no raw `px` anywhere in your output.

Layout comes from primitives and their `gap` props. Every screen is built by nesting primitives.
If you find yourself wanting an inline style, you picked the wrong primitive — check the decision
tree below.

---

## The closed vocabularies

These are the only values that exist. There is nothing in between.

### `gap` — spacing between siblings
| value | px |
|---|---|
| `none` | 0 |
| `xs` | 4 |
| `sm` | 8 |
| `md` | 12 |
| `lg` | 16 |
| `xl` | 24 |
| `2xl` | 40 |

### `size` — control height (buttons, inputs, dropdowns, checkboxes)
| value | height | type |
|---|---|---|
| `sm` | 28px | 13px |
| `md` | 34px | 15px |
| `lg` | 42px | 18px |

### `padding` — padding inside a container
`none` 0 · `sm` 8 · `md` 16 · `lg` 24 · `xl` 40

### Type scale (`RdrText` handles this for you)
`xs` 11 · `sm` 13 · `md` 15 · `lg` 18 · `xl` 24 · `2xl` 32 · `3xl` 44

### Font roles — already applied by the components
- **Chinese Rocks** — decorative, all-caps display only (`RdrText variant="display"`, `RdrButton` default hero)
- **RDR Lino** — titles and headings (`variant="title"`)
- **Hapna Slab** — body, values, labels, captions

Do not set `font-family` yourself.

---

## Decision tree — pick the primitive

Ask these in order. The first match wins.

| You need… | Use | Never |
|---|---|---|
| A whole screen / full script UI | `RdrAppShell` | a `<div class="app">` |
| Vertical stack of anything | `RdrStack` | margins between children |
| Horizontal group (button row, label+value, stat strip) | `RdrRow` | `display:flex` inline |
| A grid of cards / dashboard tiles | `RdrGrid` | CSS grid inline |
| Key figures at the top of a screen | `RdrStatGroup` | hand-assembling `RdrGrid` + `RdrSurface` per figure |
| A titled block of content | `RdrSection` | bare `<h2>` + `<RdrDivider>` |
| Any boxed container / panel / card | `RdrSurface` | `RdrCard` or `RdrPanel` in new code |
| Vertical navigation / sidebar menu | `RdrMenu` + `RdrMenuItem` | stacked `RdrButton`s |
| An icon or glyph | `RdrIcon` | `<img>`, hand-rolled svg, emoji |
| A form control with a label | `RdrField` | a bare `<label>` + input |
| Any text | `RdrText` | bare `<h1>`, `<p>`, `<span>` |
| A status, state or category label | `RdrBadge` | coloured `RdrText`, a disabled input |
| A modal dialog | `RdrModal` | a custom overlay div |

### On `RdrSurface` vs `RdrCard` / `RdrPanel`

`RdrCard` and `RdrPanel` are the legacy containers. They still work and are still exported, but
`RdrSurface` supersedes both: it can reproduce either look and it composes.

- `frame="engraved"` → the decorative engraved border (default)
- `frame="hairline"` → a plain 1px rule, for dense content
- `frame="torn"` → the torn-paper edge (use sparingly, hero/primary panels only)
- `frame="none"` → no ornament
- `tone="default" | "raised" | "sunken" | "red"`

In new markup, **always** `RdrSurface`.

#### Choosing a frame

| Frame | Use for |
|---|---|
| `engraved` (default) | standard content surfaces |
| `hairline` | dense content — tables, logs, forms — where an ornate edge competes with data |
| `torn` | exactly one hero/primary surface per screen. Never stack two, never nest one inside another |
| `none` | grouping inside a surface that is already framed |

Tone follows the same logic: `default` for most content, `raised` for the one element that should
advance toward the eye, `sunken` for recessed data areas, `red` for a warning or attention block —
one per screen, never as decoration.

> **Do not "clean up" the engraved frame.** It is `crafting_outline.png` applied as a `border-image`
> with `slice 30` and `fill`. Because it is nine-sliced, the four corners are painted 1:1 from the
> hand-drawn source and stay organic at any size, while only the edges stretch. That organic corner
> is the single most recognisable thing about this kit. Converting it to a plain
> `border: 1px solid` destroys it, and it is the one change that would make the library look like
> a generic dark theme. If you need a simpler edge, use `frame="hairline"` — do not alter the art.

---

## Anti-patterns — the eight that break a screen

| ❌ Wrong | ✅ Right | Why |
|---|---|---|
| `style="margin-top: 20px"` | `<RdrStack gap="lg">` | raw px breaks the rhythm |
| `style="display: flex; gap: 8px"` | `<RdrRow gap="sm">` | only primitives collapse responsively |
| `<h2>Settings</h2>` | `<RdrSection title="Settings">` | you lose the rule, the aria wiring, the rhythm |
| `<div class="card">` | `<RdrSurface padding="lg">` | no texture, no token |
| `<input>` + `<label>` | `<RdrField label="…" for="x">` + `<RdrInput id="x">` | hint/error/aria all missing |
| `<RdrButton style="width:100%">` | `<RdrButton block>` | buttons are `width: auto` by default |
| `gap="16px"` | `gap="lg"` | rejected by validator, silently ignored |
| `<RdrButton variant="outline">` | `variant="subtle"` | only `default`, `solid` and `subtle` exist |
| stacked `<RdrButton block>` as nav | `<RdrMenu>` + `<RdrMenuItem selected>` | buttons are actions, not rows — you lose the selector marker and arrow keys |
| badges + silhouettes in one list | one icon family per list | a disc means "a thing you own", a naked shape means "a place to go" — mixing them reads as a bug |
| `<RdrButton>Buy</RdrButton>` in a toolbar | `<RdrButton variant="solid" size="sm">Buy</RdrButton>` | bare `default` is a fixed 80px hero slab, never an inline action |
| `Awaiting answer` as body text | `<RdrBadge tone="warning">Awaiting answer</RdrBadge>` | a state rendered as text is indistinguishable from data and the column stops being scannable |
| status shown as a disabled input | `<RdrBadge tone="neutral">Not for sale</RdrBadge>` | a disabled input says "not editable", not "this is the status" |
| three action buttons per table row | one action + `Manage` opening an `RdrModal` | eighteen equal-weight buttons in six rows; destructive ones stop reading as destructive |
| money columns left-aligned | `class="rdr-num"` on the `<th>` and every `<td>` | figures cannot be compared when digits don't line up |
| a form + two tables on one screen | split into a second screen | every section title competes and the screen reads as stacked apps |

### Hard rules
1. **Buttons are inline by default.** They sit side by side in an `RdrRow`. Use `block` only for a
   single full-width primary action.
2. **No `RdrHeader` in new code** — use `RdrSection` (it renders the same engraving motif).
3. **`RdrField` does not forward `id`.** You must pass the same id to the control:
   `<RdrField for="camp-name">` + `<RdrInput id="camp-name">`.
4. **`RdrGrid columns="auto"`** needs a `min` value; `columns` is `1`-`6` or `"auto"`.
   `min` is the **one sanctioned raw-px value in the whole system** — it is a breakpoint for the
   auto-fit track, not a spacing or type decision, so it is exempt from the no-px rule. Use a
   round number (`180px`, `220px`, `260px`). Everywhere else, px is still forbidden.
5. **Error text wins over hint.** Pass `error` and it replaces `hint`; also pass `invalid` to the
   control so the ring renders.
6. **Vertical navigation is `RdrMenu`, never stacked buttons.** A button is an action; a menu row
   is a place. Forcing buttons into a sidebar produces default-HTML-looking rows.
7. **One icon family per list.** Badge icons (coin-discs) and silhouette icons (naked shapes) must
   never share a menu or row group — see "Icon families" below. `RdrMenu` warns in dev when mixed.
8. **`RdrCheckbox` is self-labelling.** It renders its own `<label>` wrapping the input, so it does
   **not** go inside `RdrField for=` — `for` would point at nothing. Two valid patterns:
   - Single toggle: put the text in the default slot and use `RdrText`/`RdrField` only if you also
     need a hint or error above it, with no `for`.
   - **Group** (permissions, filters): one outer `RdrField label="Permissions"` with **no `for`**,
     wrapping an `RdrStack` of `RdrCheckbox`es that each carry their own label text.

   ```vue
   <RdrField label="Permissions">
     <RdrStack gap="sm">
       <RdrCheckbox v-model="canWithdraw">Withdraw money</RdrCheckbox>
       <RdrCheckbox v-model="canHire">Hire and fire</RdrCheckbox>
     </RdrStack>
   </RdrField>
   ```
9. **A destructive action needs an explicit close.** `RdrModal`'s overlay and close button dismiss
   it, but a plain footer button does not — always wire `@click="open = false"` on Cancel.
10. **Dates use `RdrInput type="date"`.** There is no date-picker primitive; the native control is
    styled by the kit and is the sanctioned path.

---

## Recipes

Copy these and adapt the content. Do not restructure them casually — the structure *is* the design
system.

### 1. Full script screen

```vue
<RdrAppShell fill>
  <template #header>
    <RdrRow justify="between" gap="md">
      <RdrText variant="title">Valentine General Store</RdrText>
      <RdrRow gap="sm">
        <RdrButton size="sm" variant="subtle">Ledger</RdrButton>
        <RdrButton size="sm" variant="subtle">Close</RdrButton>
      </RdrRow>
    </RdrRow>
  </template>

  <template #sidebar>
    <RdrMenu label="Departments">
      <RdrMenuItem
        label="Provisions"
        icon="camp"
        value="68"
        :selected="menu === 'Provisions'"
        @select="menu = 'Provisions'"
      />
      <RdrMenuItem
        label="Weapons"
        icon="player_deadeye"
        value="12"
        :selected="menu === 'Weapons'"
        @select="menu = 'Weapons'"
      />
      <RdrMenuItem
        label="Horse Tack"
        icon="horse"
        value="9"
        :selected="menu === 'Horse Tack'"
        @select="menu = 'Horse Tack'"
      />
    </RdrMenu>
  </template>

  <template #main>
    <RdrStack gap="xl">
      <RdrSection title="Stock" description="Provisions on the shelves.">
        <RdrGrid :columns="3" gap="md">
          <RdrSurface v-for="item in items" :key="item.id" padding="md" frame="hairline">
            <RdrStack gap="xs">
              <RdrText variant="label">{{ item.name }}</RdrText>
              <RdrText variant="value">{{ item.stock }} in stock</RdrText>
            </RdrStack>
          </RdrSurface>
        </RdrGrid>
      </RdrSection>

      <RdrRow gap="md" justify="between">
        <RdrRow gap="md">
          <RdrButton size="lg" variant="solid">Buy supplies</RdrButton>
          <RdrButton size="lg" variant="subtle">Haggle</RdrButton>
        </RdrRow>
        <RdrText variant="caption" tone="muted">Open 8am – 10pm</RdrText>
      </RdrRow>
    </RdrStack>
  </template>
</RdrAppShell>
```

Note: the two action buttons are the **same size tier**. Pairing `lg` with `sm` looks lopsided.

### 2. Settings form with validation

```vue
<RdrSection title="Camp settings" description="Changes apply at the next camp visit.">
  <RdrStack gap="lg">
    <RdrGrid :columns="2" gap="lg">
      <RdrField label="Camp name" for="camp-name" hint="Shown on the fast-travel map.">
        <RdrInput id="camp-name" v-model="camp.name" />
      </RdrField>

      <RdrField label="Camp role" for="camp-role" hint="Pick the trade this camp supports.">
        <RdrDropdown id="camp-role" v-model="camp.role" :options="roles" />
      </RdrField>
    </RdrGrid>

    <RdrField
      label="Camp alias"
      for="camp-alias"
      error="This alias is already claimed by another posse."
    >
      <RdrInput id="camp-alias" v-model="camp.alias" invalid />
    </RdrField>

    <RdrField label="Supply requests">
      <RdrCheckbox v-model="camp.supply">Ask the camp for supplies</RdrCheckbox>
    </RdrField>

    <RdrRow gap="md">
      <RdrButton variant="solid">Save settings</RdrButton>
      <RdrButton variant="subtle">Reset</RdrButton>
    </RdrRow>
  </RdrStack>
</RdrSection>
```

### 3. Data table with a toolbar

```vue
<RdrSection title="Bounty board">
  <template #actions>
    <RdrRow gap="sm">
      <RdrButton size="sm" variant="subtle">All</RdrButton>
      <RdrButton size="sm" variant="subtle">Dead</RdrButton>
      <RdrButton size="sm" variant="subtle">Alive</RdrButton>
      <RdrButton size="sm" variant="solid">Post bounty</RdrButton>
    </RdrRow>
  </template>

  <RdrSurface padding="none" frame="none">
    <RdrTable
      sortable
      :sort-by="sortBy"
      :sort-dir="sortDir"
      @sort="({ key, dir }) => { sortBy = key; sortDir = dir }"
    >
      <thead>
        <tr>
          <th data-sort-key="name">Name</th>
          <th data-sort-key="rank">Rank</th>
          <th data-sort-key="pay" class="rdr-num">Pay</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.id">
          <td>{{ row.name }}</td>
          <td>{{ row.rank }}</td>
          <td class="rdr-num">{{ row.pay }}</td>
        </tr>
      </tbody>
    </RdrTable>
  </RdrSurface>
</RdrSection>
```

**`RdrTable` is a slot component, not a data-grid.** It renders the `<table>` and its
styling/sorting chrome; you author `<thead>`/`<tbody>`/`<tr>`/`<th>`/`<td>` yourself. It takes
`density`, `footer`, `sortable`, `sort-by`, `sort-dir`, and emits `update:sortBy`,
`update:sortDir` and `sort({ key, dir })`.

Rules that keep tables readable:
- A sortable column is `<th data-sort-key="…">`. The value must match the key you sort by.
- Money, counts and percentages get `class="rdr-num"` on the `<th>` **and** on every `<td>` in that
  column. It right-aligns and switches to tabular figures, so `$9.00` and `$1,240.50` line up
  digit-for-digit. If you only put it on the cells, the header drifts off its data.
- Never hand-write sorting logic in the header — pass `sort-by`/`sort-dir` down and sort the
  array yourself in the screen's `<script>`.
- **`RdrTable` draws its own engraved frame** (the same `crafting_outline` nine-slice as
  `RdrInput`). So wrap it in `RdrSurface padding="none" frame="none"` — **not** `frame="hairline"`
  and not the default `engraved`, or you get two outlines: the drawn one and a plain ring on top of
  it. The drawn one is the one to keep.

### 3b. Table ↔ empty state

Tables are data-shaped, so a table that renders with zero rows looks broken. Swap the whole
surface, not just the body:

```vue
<RdrSurface v-if="rows.length" padding="none" frame="hairline">
  <RdrTable>…</RdrTable>
</RdrSurface>
<RdrSurface v-else padding="xl" frame="hairline">
  <RdrStack gap="md" align="center">
    <RdrText variant="title" tone="muted">No entries</RdrText>
    <RdrText variant="caption" tone="muted">Nothing recorded in this period.</RdrText>
  </RdrStack>
</RdrSurface>
```

### 4. Confirmation modal

```vue
<RdrModal v-model="confirmOpen" size="sm" :close-on-overlay="false">
  <RdrStack gap="lg">
    <RdrText variant="title">Abandon the posse?</RdrText>
    <RdrText variant="body" tone="muted">
      Your share of the camp funds will be forfeited. This cannot be undone.
    </RdrText>
    <RdrRow gap="md" justify="end">
      <RdrButton variant="subtle" @click="confirmOpen = false">Cancel</RdrButton>
      <RdrButton variant="solid" @click="abandon">Abandon</RdrButton>
    </RdrRow>
  </RdrStack>
</RdrModal>
```

### 5. Empty state

```vue
<RdrSurface padding="xl" frame="hairline">
  <RdrStack gap="md" align="center">
    <RdrText variant="title" tone="muted">Nothing on the shelves</RdrText>
    <RdrText variant="caption" tone="muted">Restock from the ledger to fill the store.</RdrText>
    <RdrButton variant="subtle">Open ledger</RdrButton>
  </RdrStack>
</RdrSurface>
```

### 6. Key figures at the top of a screen

Use the stat primitives, not a hand-assembled grid of surfaces. The framed card is the
component — assembling it yourself is how the same dashboard comes out differently every time.

```vue
<RdrStatGroup
  :items="[
    { label: 'Wallet balance', value: '$2,847.50', caption: 'Company wallet' },
    { label: 'Headcount', value: '6', caption: 'Hands on the books' },
    { label: 'Weekly payroll', value: '$129.00', caption: 'Payday in 3 days' },
    { label: 'Tax outstanding', value: '$102.20', caption: 'Owed to the state' }
  ]"
  :columns="4"
/>
```

`columns` defaults to 4 and accepts `1`-`6`; `gap` defaults to `md`. Each figure is its own
hairline-framed card. Keep the count at four or fewer — a fifth figure means the screen is trying
to say too much at a glance, and the single most important number is not obvious.

Notes: the parent owns selection (`selected` + `@select`); arrow keys, Home/End and roving
tabindex are built in. `value` is right-aligned secondary content (count, price, shortcut).
All three rows above use affordance glyphs — silhouettes and chrome pair freely, but a
badge icon (coin-disc) must never appear in the same menu (dev warning if it does).

---

## Density, state and row actions — where judgement is required

A component library guarantees *coherence*. It cannot guarantee a screen that is pleasant to use.
These three things are where an agent, left alone, reliably produces the "overcrowded and
unresolved" look. They are rules, not suggestions.

### Density — one primary idea per screen

A screen answers one question. Everything else is reachable, not simultaneous.

- One `RdrSection` per screen holds the thing the user came for. Two equally important sections
  means two screens.
- Three or more dense blocks on one screen (a form, a table, and a second table) means the screen
  should be split into **a second screen**. There is no tabs primitive — do not invent one, and do
  not simulate tabs with buttons; add a navigation entry instead.
- Navigation is not a budget you spend on sections. Group related screens under one entry before
  adding a seventh: if two screens always get used together, they are one entry with a shared
  heading, not two entries. A menu of 8 flat items where three are variations of the same job is
  a menu that should be 5.
- **Sparse is not the same as calm.** Splitting a screen must not leave it half empty: a title, a
  table and a large void reads as unfinished. Either the section is small enough to share the
  screen with one related block, or it earns its own screen because it has real depth (a summary
  row, a footer, a filtered breakdown). If a screen ends 40% down the viewport, it probably should
  not be its own screen.
- `RdrSection`'s `actions` slot is not buttons-only: filters, search fields and selects belong
  there too. Any control you place there still needs a label — use `RdrField` with `label` and no
  `for` if the field would otherwise make the toolbar too tall, or a `RdrText variant="label"`.
- The failure mode, observed in practice: a single "Store" screen holding a cash-register form, a
  bills table, an issue-bill form and a deposits search reads as four apps stacked in one column,
  and every section title competes at the same weight.

### State display — always `RdrBadge`

If a value describes a *condition*, it is a badge. If it describes a *name*, it is `RdrText`.
`Awaiting answer`, `Accepted`, `Refused`, `Listed`, `Not for sale`, `Active`, `Suspended` — badges.

- Never render a state as plain body text: it becomes indistinguishable from data and the column
  cannot be scanned.
- Never render a state as a disabled input. A disabled input says "not editable", not "this is the
  status" — it reads as a broken form.
- Pick the tone by meaning, never for decoration: `positive` for a good terminal state, `danger`
  for failed / rejected / blocked, `warning` for pending or at risk, `neutral` for inert,
  `accent` for the one state that needs attention now.
- The label carries the meaning and the colour reinforces it. Never reduce a state to a bare dot.

#### One word, one tone

The same word must always get the same tone. If `Suspended` is `warning` on one screen and `danger`
on another, the badge system stops meaning anything — the reader cannot learn it.

| State | Tone |
|---|---|
| `Active`, `Open`, `Paid`, `Accepted`, `Complete` | `positive` |
| `Pending`, `Awaiting answer`, `Listed`, `In review` | `warning` |
| `Rejected`, `Refused`, `Failed`, `Blocked`, `Suspended` | `danger` |
| `Closed`, `Not for sale`, `Draft`, `Inactive`, `Withheld` | `neutral` |
| the one state that needs action now (`2 bills overdue`) | `accent` |

`Suspended` is `danger` everywhere — it is a punitive state, not a pending one. `Listed` is
`warning` because it is awaiting a buyer, not because it is good.

**Use these exact words.** Inventing a synonym per screen is how a kit loses its vocabulary:
`Awaiting answer` and `Pending` describing the same state on two screens reads as two different
things. Prefer, in this order:

| Meaning | Use | Not |
|---|---|---|
| open for business | `Open` | `Active`, `Operational` |
| currently employed | `Active` | `Working`, `Hired` |
| done, settled | `Complete` | `Done`, `Settled`, `Closed out` (for an account: `Closed`) |
| approved by the customer | `Accepted` | `Approved`, `Agreed` |
| waiting on the customer | `Pending` | `Awaiting answer`, `Open`, `Unpaid` |
| declined | `Rejected` | `Refused`, `Declined`, `Denied` |
| punitive | `Suspended` | `Blocked`, `Inactive` |
| offered for sale | `Listed` | `For sale`, `On market` |
| nothing in stock | `Out of stock` | `Empty`, `Nil` |

If a screen genuinely needs a state outside this table, add it here rather than inventing it
inline — the next screen must use the same word.

#### Badge the exception, not the wallpaper

A badge is a signal. If every row of a column carries one, the column becomes pattern and stops
signalling anything.

- If **every** row in a column has the same value, render it as `RdrText` in the section
  description, or drop the column entirely.
- If a column is genuinely categorical (a transaction *type*), keep the badge but expect it to read
  as texture — consider `size="sm"` and `tone="neutral"` for the common case and colour only the
  two or three states that matter.
- Never let badges be the loudest thing on a screen. The primary button must still win — check
  this by looking at a screenshot, not by reasoning about it.
- `tone="danger"` sits at ~3:1 on the dark ground by arithmetic, not by oversight: `#d64545` text
  cannot reach 4.5:1 on any near-black. It matches the kit's error-text treatment by design. Pair a
  danger badge with explicit wording; do not rely on its colour alone to carry a critical warning.

### Row actions — one action, then a modal

A table row carries **at most one** visible action.

- Primary row action: one `size="sm"` button, or one `iconOnly` button with a `label`.
- Everything else goes behind a single `Manage` action that opens an `RdrModal` with the full
  action set. That modal is where destructive actions and confirmations belong anyway.
- A destructive action never shares equal visual weight with a benign one in the same row.
- **`Manage` must say what it does.** A bare "Manage" on every row hides the affordance: the reader
  cannot tell that firing lives there. Either name the button after the row's main action
  (`Fire`, `Edit`, `Promote`) and put the rest inside, or add a one-line hint under the table
  (`Open Manage to promote, change pay, or fire`).
- The failure mode: three equal-weight buttons (Promote / Demote / Fire) on every row — eighteen
  competing buttons in six rows, where the destructive one is indistinguishable at a glance.

### Unavailable actions must say why

A disabled control with no explanation is a dead end: the user cannot tell whether it is broken,
gated by permission, or temporarily impossible. Any action that can be disabled carries its reason
next to it — a `RdrText variant="caption" tone="muted"` under the button, or a `RdrBadge` if the
reason is itself a state.

```vue
<RdrRow gap="md" align="center">
  <RdrButton disabled>Run payroll</RdrButton>
  <RdrText variant="caption" tone="muted">Company is $42 short of this week's wages.</RdrText>
</RdrRow>
```

The same applies to a result: a rejected bill, a failed paycheck.

### Confirming from inside a modal

A destructive action that lives inside a `Manage` modal does not need a second modal — stacking
dialogs is worse than a two-step. Swap the modal body for a confirmation block in place:

```vue
<RdrStack v-if="!confirmingFire" gap="lg">…actions…</RdrStack>
<RdrStack v-else gap="lg">
  <RdrText variant="body">Fire {{ hand.name }}? This ends their employment.</RdrText>
  <RdrRow gap="md" justify="end">
    <RdrButton variant="subtle" @click="confirmingFire = false">Keep</RdrButton>
    <RdrButton @click="fire">Fire</RdrButton>
  </RdrRow>
</RdrStack>
```

### Icons are optional — decide where they earn their place

The content icon set is a set of *objects* (cash, weapons, horses, camp). It maps well to inventory,
categories and world concepts, and badly to administrative actions — there is no sprite for "file a
tax return". Do not force them onto every nav item or button.

- Icons earn their place where they are repeated and scanned: a nav menu, a dense table of items, a
  toolbar. They are noise beside a one-off form label.
- If nothing in the closed set fits a concept, **omit the icon**. A menu with six labels and no
  icons reads better than a menu with six wrong ones.
- Never repurpose a badge icon out of category to fill a gap.

### One note on data

The kit is presentational. It does not own, share or persist state — if three screens show the same
balance, keeping them in sync is your application's job, not the library's. Screens that each hold
their own copy of shared data will drift, and that is a bug in the app, not in the components.

---

## Component reference

### Layout primitives

```
RdrAppShell   fill · sidebar-width="narrow|default|wide" · sidebar-side="left|right"
              slots: header, sidebar, main, footer

RdrStack      gap="none|xs|sm|md|lg|xl|2xl" · align="start|center|end|stretch" · inline

RdrRow        gap · align · justify="start|center|end|between|around" · wrap

RdrGrid       columns="1..6"|"auto" · min="220px" · gap

RdrSection    title (required) · description · heading-level="1|2|3" · gap
              slots: default, actions

RdrSurface    padding="none|sm|md|lg|xl" · tone="default|raised|sunken|red"
              frame="none|hairline|engraved|torn" · scrollable

RdrField      label · hint · error · required · for · size
              slots: default, prefix, suffix

RdrStat       label · value · caption · slots: default (value), caption
              One figure, rendered as its own hairline-framed card. The frame is
              part of the component — do not wrap it in another surface.
              Values stay left-aligned: the eye tracks the label edge down a strip.

RdrStatGroup  items [{label, value, caption?}] · columns="1..6" (default 4) · gap · label
              Renders a real list (<ul>/<li>) of RdrStat cards. `label` is the
              accessible name when no visible heading covers the strip.
              Columns are a fixed count, not auto-fit — a stat strip has a known
              figure count. For auto-fit use RdrGrid.

RdrText       as="p" · variant="body|label|value|caption|title|display"
              tone="default|muted|accent|danger" · truncate

RdrMenu       label (aria-label) · slots: default (RdrMenuItem rows only)
              Continuous list — deliberately NO gap prop. role="menu" with
              arrow-key navigation, Home/End, roving tabindex built in.

RdrMenuItem   label · icon · icon-variant="content|chrome" · value · selected · disabled
              `value` is a String — passing a number silently misrenders. Coerce it.
              slots: default (label), icon, value · emits: select, click
              role="menuitem" + aria-current when selected. 40px rows with
              hairline separators; selected row gets the fill + selector marker.
              Must live inside RdrMenu. Parent owns selection via selected/@select.

RdrIcon       variant="content|chrome" · name (closed per variant) · size="14|16|18|20|24" · label
              content — 11 curated fixed-color game sprites: cash|weapons|ammo|animal|
                herbs|upgrades|camp|horse|player_health|player_stamina|player_deadeye.
                fish|gold|documents|materials were dropped as ambiguous at 24px —
                a dropped name renders the visible fallback + dev error.
                Fixed color BY DESIGN (authentic art ignores currentColor).
              chrome — 8 stamped-silhouette currentColor vectors: search|settings|plus|minus|
                chevron-down|filter|lock|map-pin. Stamped grammar: 24 grid, solid filled
                masses, sharp corners, evenodd punched holes — matched in optical weight
                to the game silhouettes so the two share a menu row.
              Unknown names render a visible fallback + dev error, never a blank.
              Accessible names are opt-in: no `label` → aria-hidden; with
              `label` → role="img". Inside RdrButton#icon the button tier wins:
              sm→14, md→16, lg→18 — authors pick the glyph, never its px.

RdrBadge      tone="neutral|positive|warning|danger|accent" · size="sm|md|lg" · dot
              For CONDITIONS, not names. sm (20px) is the table-cell voice and the
              default; md (24px) for headers, lg (28px) for hero/spotlight.
              Sharp corners, tracked caps, engraved frame — it does not look like a
              button. `dot` is a decorative square stamp, always aria-hidden, and the
              label is always rendered so colour is never the only signal.
              Tones by meaning: positive = good terminal state; danger = failed /
              rejected / blocked; warning = pending or at risk; neutral = inert;
              accent = needs attention now. `role="status"`.
              Hierarchy is deliberate: `accent` is the ONLY solid-filled badge (it is
              rare by rule and must be findable); positive is an outlined parchment
              tag, never a fill. A badge must never out-weigh `RdrButton solid` —
              if a screen makes the status column louder than the primary action,
              that is a bug, not a style choice.
              Not to be confused with `RdrButton variant="solid"` (deep oxblood,
              interactive) or with a form error ring.
```

---

## Icon families — the hard rule

Two splits, both closed. Get them wrong and the screen reads as a bug.

**content vs chrome** — what the icon *is*:
| Use | Set | Why |
|---|---|---|
| Inventory, ledger, categories, section glyphs, cards | `variant="content"` (the 11 game sprites) | a disc/badge reads as "a thing you own" |
| Controls and affordances: menu rows, buttons, toolbar actions | `variant="chrome"` (the 8 vectors) + silhouette content icons | a naked shape reads as "an action / a place to go" |

**badge vs silhouette** — inside the content set, the two families must NEVER be mixed in
one list or one row group (`RdrMenu` warns in dev when you do):
- badge (coin-disc with a dark pictogram punched out): `cash weapons ammo animal
  herbs upgrades` → content and categories only.
- silhouette (naked white shape, no disc): `camp horse player_health player_stamina
  player_deadeye` → menu rows, buttons, toolbar actions — pairs freely with chrome icons.

Rationale in one line: a disc means "a thing you own", a naked shape means "a place to
go" — one row of each in the same list makes half the list look like inventory and half
like chrome.

**Content icons are always rendered adjacent to a text label, never used alone as an
affordance.** The icon reinforces, the label informs — that is what makes the remaining
ambiguity acceptable.

### Controls

```
RdrButton     variant="default|solid|subtle" · size="sm|md|lg" (honoured by solid + subtle only)
              block · active · disabled · type · iconOnly · label · slot: icon
              iconOnly renders a square button (width = tier height) and REQUIRES
              `label`, which becomes the aria-label. Without a label it refuses to
              render icon-only and logs a dev error — a nameless icon button is
              unrenderable by construction. Disabled keeps its fill and frame at
              full strength and only mutes the label, so it reads present-but-inert
              rather than broken.
              Put RdrIcon in slot:icon — it auto-sizes per tier (sm→14,
              md→16, lg→18). subtle keeps its flat role with a faint inner
              top edge; it is the quiet secondary, solid is the deep
              oxblood primary.

              variant × size matrix:
              default — hero. Fixed 80px slab, 24px display type. IGNORES size.
                        Menu-screen primary action only. Never inline in a
                        toolbar, row or form footer.
              solid   — inline primary. Honours size (28/34/42px + 13/15/18px).
                        Primary action inside a row, form or toolbar. Deep aged
                        oxblood fill (near L12%) + light text; hover climbs to
                        brighter oxblood, pressed sinks below rest, active adds
                        the primary edge. Primary-vs-danger separation is tonal
                        depth vs brightness: danger burns near L55% and only
                        ever appears as a ring + hint text, never a fill.
                        Uppercase tracked label.
              subtle  — inline secondary. Honours size, same scale as solid.
                        Flat fill, plain engraved frame. Everything else.

              Labels on solid/subtle render uppercase with
              --rdr-tracking-label (0.08em) — RDR small-caps voice, not a style
              choice. Keep labels to short imperatives so they never shout.

              Which variant: single hero action on a menu screen → default;
              primary action inside a row/form/toolbar → solid;
              everything else → subtle.

RdrInput      v-model · type · placeholder · disabled · id · size · invalid
RdrTextarea   v-model · placeholder · rows · disabled · id · size · invalid
RdrNumberInput v-model · min · max · step · size · invalid
              Uses a text input internally and SILENTLY IGNORES non-numeric typing;
              it does not validate. Check the value yourself and pass `invalid`.
              Pass a number, not a string. Clamps and step-rounds on blur.
RdrDropdown   v-model · options · placeholder="Select..." · disabled · id · size · invalid
              `options` is an array of strings OR `{ label, value, disabled }` objects.
              Use objects when the stored value differs from the shown label.
              `label` exists on the component itself — do NOT use it inside `RdrField`,
              or the control gets two labels. Inside `RdrField`, label comes from the field.
RdrCheckbox   v-model · disabled · size · invalid
RdrTable      density="compact|default|relaxed" · footer · sortable · sort-by · sort-dir
              Slot component. `footer` styles a `<tfoot>`; author the totals row yourself
              inside it, right-aligned with `rdr-num`.
RdrDivider    opacity
RdrModal      v-model · size="sm|md|lg" (380/560/820px) · closable · close-on-overlay
              width · height are an escape hatch: set only to override size.
              Their historical defaults are 50%/50% — if you set one, set both, or
              the other keeps the legacy default and fights `size`.
```

---

## Checklist before you output

Run through this every time. Every failed line is a visible defect.

- [ ] No `style="…"` attribute anywhere in my markup.
- [ ] No `px` in my markup — except a `RdrGrid min` breakpoint, which is exempt.
- [ ] Every `gap` / `size` / `padding` value is from the closed vocabularies.
- [ ] No bare `<h1>`–`<h6>`, `<p>`, `<label>`, `<div class="card">` — primitives only.
- [ ] Buttons are inside an `RdrRow` unless a single primary `block` action.
- [ ] Paired buttons share the same `size` tier.
- [ ] Every control is wrapped in `RdrField` with `label`, and `for` matches the control `id`.
- [ ] Sections are nested inside a single outer `RdrStack` that owns the page rhythm.
- [ ] `RdrSurface`, not `RdrCard`/`RdrPanel`.
- [ ] Every condition/status uses `RdrBadge`, never plain text and never a disabled input.
- [ ] Every money/count/percentage column carries `rdr-num` on its `<th>` and all its `<td>`s.
- [ ] No table row carries more than one visible action.
- [ ] No screen carries more than one primary idea; dense extras moved to a second screen.
- [ ] `iconOnly` buttons all have a `label`.
- [ ] Vertical navigation uses `RdrMenu`/`RdrMenuItem`, not stacked buttons.
- [ ] One icon family per list; badge icons never sit beside silhouettes.
- [ ] Every content icon sits next to its text label — never alone.

---

## Why the vocabulary is closed

An LLM authoring a UI fails in one characteristic way: it reaches for a plausible-looking number
(`margin: 20px`, `gap: 16px`) instead of a system value. Each of those is individually reasonable
and collectively produces an incoherent screen. Closed vocabularies make that failure mode
impossible — and because invalid values fall back to defaults rather than throwing, you must read
this file rather than guess.

The primitives exist so that the answer to "how do I space these" is always a prop, never a decision.
