/**
 * RdrIcon · game-art manifest (single source of truth).
 *
 * The `content` icons are authentic RDR2 `itemtype` art, packed into ONE
 * sprite sheet (`rdr-icons.png`: 4 cols x 3 rows of 32px cells = 128x96,
 * last cell empty). One HTTP request, cacheable, original RGBA art
 * preserved — cells are cropped from the shipped sheet, never redrawn.
 *
 * CURATION (hard): only 11 of the 15 survive. fish, gold, documents and
 * materials were dropped — even with a label beside them they stay
 * ambiguous at 24px (noisy disc edge, ingot blur, chip read, U/jar).
 * A dropped name fails the RdrIcon validator and renders the visible
 * fallback + dev error, never a blank. Do not re-add without proof
 * the pictogram disambiguates at 24px next to its label.
 *
 * FAMILY RULE (hard): the set holds two visually incompatible families and
 * they must NEVER be mixed inside one list or one row group:
 * - "badge"     (coin-disc with a dark pictogram: cash, weapons, ammo,
 *                animal, herbs, upgrades)
 *   → content & categories: inventory, ledger, section glyphs, cards.
 * - "silhouette" (naked white shape, no disc: camp, horse, player_health,
 *                player_stamina, player_deadeye)
 *   → affordances: menu rows, buttons, tabs — alongside the game glyphs.
 * Rationale: a disc reads as "a thing you own"; a naked shape reads as
 * "an action / a place to go". Mixing them in one row makes one row look
 * like inventory and the next like chrome.
 *
 * LABEL RULE (hard): content icons are always rendered adjacent to a text
 * label, never used alone as an affordance. The icon reinforces, the label
 * informs — that is what makes the remaining ambiguity acceptable.
 */

// Row-major cell order in the sprite. Badges first, then silhouettes.
export const RDR_CONTENT_ICON_ORDER = [
  'cash',
  'weapons',
  'ammo',
  'animal',
  'herbs',
  'upgrades',
  'camp',
  'horse',
  'player_health',
  'player_stamina',
  'player_deadeye'
]

export const RDR_SPRITE_GRID = { columns: 4, rows: 3, cell: 32 }

export const RDR_CONTENT_ICON_INDEX = Object.fromEntries(
  RDR_CONTENT_ICON_ORDER.map((name, i) => [name, i])
)

export const RDR_CONTENT_ICON_FAMILY = {
  cash: 'badge',
  weapons: 'badge',
  ammo: 'badge',
  animal: 'badge',
  herbs: 'badge',
  upgrades: 'badge',
  camp: 'silhouette',
  horse: 'silhouette',
  player_health: 'silhouette',
  player_stamina: 'silhouette',
  player_deadeye: 'silhouette'
}

/** The 8 `chrome` icons: engraved-grammar line icons drawn for UI controls. */
export const RDR_CHROME_ICON_ORDER = [
  'search',
  'settings',
  'plus',
  'minus',
  'chevron-down',
  'filter',
  'lock',
  'map-pin'
]
