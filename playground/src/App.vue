<script setup>
import { ref, computed } from 'vue'
import { useRdrTheme } from '../../src/composables/useRdrTheme'

const { theme } = useRdrTheme()

const inputValue = ref('')
const textareaValue = ref('')
const modalOpen = ref(false)
const sliderOpen = ref(false)
const testBoxVisible = ref(false)
const sliderValue = ref(50)
const numberValue = ref(10)
const checkboxValue = ref(false)
const checkbox2Value = ref(true)
const checkbox3Value = ref(false)

// Layout System demos
const storeMenu = [
  { name: 'Provisions', icon: 'camp', count: '68' },
  { name: 'Weapons', icon: 'player_deadeye', count: '12' },
  { name: 'Horse Tack', icon: 'horse', count: '9' },
  { name: 'Tonics', icon: 'player_health', count: '24' },
]
const activeMenu = ref('Provisions')

const contentIcons = [
  'cash', 'weapons', 'ammo', 'animal', 'herbs', 'upgrades',
  'camp', 'horse', 'player_health', 'player_stamina', 'player_deadeye',
]
const chromeIcons = [
  'search', 'settings', 'plus', 'minus',
  'chevron-down', 'filter', 'lock', 'map-pin',
]
const toolMenu = ref('Find goods')
const stockItems = [
  { name: 'Canned Beans', detail: '68 in stock · $0.60' },
  { name: 'Kentucky Bourbon', detail: '24 in stock · $1.80' },
  { name: 'Horse Reviver', detail: '15 in stock · $5.00' },
]
const settingsCamp = ref('')
const settingsAlias = ref('Deadwood')
const settingsRole = ref('')
const settingsOrders = ref('')
const settingsNotices = ref(true)
const bounties = [
  { name: 'Black Belle', status: 'Dead or Alive', reward: '$350' },
  { name: 'The Shepherd', status: 'Alive', reward: '$80' },
  { name: 'Copperhead', status: 'Dead or Alive', reward: '$120' },
]

const dropdownBasic = ref('')
const dropdownObject = ref('')
const dropdownPlaceholder = ref('')
const dropdownDisabled = ref('schofield')
const dropdownPreselected = ref('valentine')

const classOptions = ['Gunslinger', 'Bounty Hunter', 'Trader', 'Collector', 'Moonshiner']
const weaponOptions = [
  { label: 'Cattleman Revolver', value: 'cattleman' },
  { label: 'Schofield Revolver', value: 'schofield' },
  { label: 'Volcanic Pistol — Out of Stock', value: 'volcanic', disabled: true },
  { label: 'Lancaster Varmint Rifle', value: 'lancaster' },
  { label: 'Carbine Repeater', value: 'carbine' },
]
const campOptions = [
  { label: 'Horseshoe Overlook', value: 'horseshoe' },
  { label: 'Clemens Point', value: 'clemens' },
  { label: 'Shady Belle', value: 'shady' },
  { label: 'Beaver Hollow', value: 'beaver' },
]
const locationOptions = [
  { label: 'Valentine', value: 'valentine' },
  { label: 'Rhodes', value: 'rhodes' },
  { label: 'Saint Denis', value: 'saintdenis' },
  { label: 'Annesburg', value: 'annesburg' },
  { label: 'Blackwater', value: 'blackwater' },
  { label: 'Strawberry', value: 'strawberry' },
]

const demoNotes = [
  { id: 1, author: 'Dr. John Smith', date: '2026-01-20', content: 'Patient showing signs of improvement. Continue treatment.' },
  { id: 2, author: 'Dr. Sarah Johnson', date: '2026-01-21', content: 'Prescribed medication for pain relief. Follow-up in 3 days.' },
]

const sortBy = ref('name')
const sortDir = ref('asc')
const posse = ref([
  { name: 'Arthur Morgan', camp: 'Colter', bounty: 500 },
  { name: 'John Marston', camp: "Beecher's Hope", bounty: 320 },
  { name: 'Dutch van der Linde', camp: 'Horseshoe Overlook', bounty: 850 },
  { name: 'Sadie Adler', camp: 'Saint Denis', bounty: 400 },
  { name: 'Host', camp: 'Rhodes', bounty: 120 },
])

const sortedPosse = computed(() => {
  const dir = sortDir.value === 'asc' ? 1 : -1
  const key = sortBy.value
  return [...posse.value].sort((a, b) => {
    const av = a[key]
    const bv = b[key]
    if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir
    return String(av).localeCompare(String(bv)) * dir
  })
})

function onTableSort({ key, dir }) {
}
</script>

<template>
  <div class="playground">
    <div class="playground__header">
      <RdrHeader :level="1">RedM Vue UI Playground</RdrHeader>
      <p style="margin-top: 20px; font-size: 18px;">
        Component library demo with RedM/RDR2 styling
      </p>
    </div>

    <div class="playground__grid">
      <div class="section section--wide">
        <RdrStack gap="2xl">
          <RdrStack gap="xs">
            <RdrHeader :level="1">Layout System</RdrHeader>
            <RdrText tone="muted">Composed screens, not prop zoos — every screen below is built only from primitives.</RdrText>
          </RdrStack>

          <RdrSection
            title="General store"
            description="A full RedM script screen: header, sidebar menu, stock grid and actions."
            gap="lg"
          >
            <RdrAppShell sidebar-width="narrow">
              <template #header>
                <RdrRow justify="between" align="center">
                  <RdrText as="h3" variant="title">Valentine General Store</RdrText>
                  <RdrRow gap="sm">
                    <RdrButton variant="subtle" size="sm">Ledger</RdrButton>
                    <RdrButton variant="subtle" size="sm">Close</RdrButton>
                  </RdrRow>
                </RdrRow>
              </template>
              <template #sidebar>
                <RdrMenu label="Store departments">
                  <RdrMenuItem
                    v-for="item in storeMenu"
                    :key="item.name"
                    :label="item.name"
                    :icon="item.icon"
                    :value="item.count"
                    :selected="activeMenu === item.name"
                    @select="activeMenu = item.name"
                  />
                </RdrMenu>
              </template>
              <template #main>
                <RdrSection
                  title="Stock"
                  :heading-level="3"
                  :description="`${activeMenu} on the shelves.`"
                  gap="md"
                >
                  <template #actions>
                    <RdrButton variant="subtle" size="sm">Restock</RdrButton>
                  </template>
                  <RdrGrid :columns="3" gap="md">
                    <RdrSurface
                      v-for="item in stockItems"
                      :key="item.name"
                      padding="md"
                      tone="sunken"
                      frame="hairline"
                    >
                      <RdrStack gap="xs">
                        <RdrText variant="label" tone="muted">{{ item.name }}</RdrText>
                        <RdrText variant="value">{{ item.detail }}</RdrText>
                      </RdrStack>
                    </RdrSurface>
                  </RdrGrid>
                  <RdrRow gap="sm">
                    <RdrButton variant="solid" size="sm">Buy supplies</RdrButton>
                    <RdrButton variant="subtle" size="sm">Haggle</RdrButton>
                  </RdrRow>
                </RdrSection>
              </template>
              <template #footer>
                <RdrText variant="caption" tone="muted">Open 8am – 10pm · Prices in dollars</RdrText>
              </template>
            </RdrAppShell>
          </RdrSection>

          <RdrSection
            title="Camp settings"
            description="Labels, hints and errors, all owned by RdrField."
          >
            <RdrSurface padding="lg">
              <RdrStack gap="lg">
                <RdrGrid :columns="2" gap="lg">
                  <RdrField label="Camp name" for="set-camp" hint="Shown on the fast-travel map.">
                    <RdrInput id="set-camp" v-model="settingsCamp" placeholder="Horseshoe Overlook" />
                  </RdrField>
                  <RdrField label="Camp role" for="set-role" hint="Pick the trade you run out of camp.">
                    <RdrDropdown id="set-role" v-model="settingsRole" :options="classOptions" placeholder="Select a role..." />
                  </RdrField>
                </RdrGrid>
                <RdrField label="Camp alias" for="set-alias" error="That alias is already claimed by another posse.">
                  <RdrInput id="set-alias" v-model="settingsAlias" :invalid="true" placeholder="Dead Man's Rest" />
                </RdrField>
                <RdrField label="Standing orders" for="set-orders" hint="Read aloud at the campfire each night.">
                  <RdrTextarea id="set-orders" v-model="settingsOrders" :rows="3" placeholder="No scheming after midnight..." />
                </RdrField>
                <RdrField label="Supply requests">
                  <RdrCheckbox v-model="settingsNotices">Send a rider when ammunition runs low</RdrCheckbox>
                </RdrField>
                <RdrRow gap="sm">
                  <RdrButton variant="subtle">Save settings</RdrButton>
                  <RdrButton variant="subtle" size="sm">Reset</RdrButton>
                </RdrRow>
              </RdrStack>
            </RdrSurface>
          </RdrSection>

          <RdrSection
            title="Bounty board"
            description="Toolbar, then table. No wrapper divs, no inline styles."
          >
            <RdrRow justify="between" align="center">
              <RdrRow gap="sm">
                <RdrButton variant="subtle" size="sm" :active="true">All</RdrButton>
                <RdrButton variant="subtle" size="sm">Dead</RdrButton>
                <RdrButton variant="subtle" size="sm">Alive</RdrButton>
              </RdrRow>
              <RdrButton variant="subtle" size="sm">Post bounty</RdrButton>
            </RdrRow>
            <RdrSurface padding="none" frame="engraved">
              <RdrTable>
                <thead>
                  <tr>
                    <th>Fugitive</th>
                    <th>Wanted</th>
                    <th>Bounty</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="b in bounties" :key="b.name">
                    <td>{{ b.name }}</td>
                    <td>{{ b.status }}</td>
                    <td>{{ b.reward }}</td>
                  </tr>
                </tbody>
              </RdrTable>
            </RdrSurface>
          </RdrSection>

          <RdrSection
            title="Icons"
            description="One entry point, two sets: fixed-color game art for content, engraved vectors for chrome. Badges and silhouettes never share a list."
          >
            <RdrText variant="label" tone="muted">Content · game art · fixed color</RdrText>
            <RdrGrid :columns="5" gap="md">
              <RdrSurface
                v-for="name in contentIcons"
                :key="name"
                padding="md"
                tone="sunken"
                frame="hairline"
              >
                <RdrStack gap="xs" align="center">
                  <RdrIcon :name="name" :size="24" />
                  <RdrText variant="caption" tone="muted">{{ name.replace('_', ' ') }}</RdrText>
                </RdrStack>
              </RdrSurface>
            </RdrGrid>
            <RdrText variant="label" tone="muted">Chrome · vectors · currentColor</RdrText>
            <RdrGrid :columns="4" gap="md">
              <RdrSurface
                v-for="name in chromeIcons"
                :key="name"
                padding="md"
                tone="sunken"
                frame="hairline"
              >
                <RdrStack gap="xs" align="center">
                  <RdrRow gap="md" align="center">
                    <RdrIcon variant="chrome" :name="name" :size="16" />
                    <RdrIcon variant="chrome" :name="name" :size="18" />
                    <RdrIcon variant="chrome" :name="name" :size="24" />
                  </RdrRow>
                  <RdrText variant="caption" tone="muted">{{ name }}</RdrText>
                </RdrStack>
              </RdrSurface>
            </RdrGrid>
            <RdrText variant="label" tone="muted">Inside buttons · tier wins (sm 14 · md 16 · lg 18)</RdrText>
            <RdrRow gap="sm">
              <RdrButton variant="solid" size="sm">
                <template #icon><RdrIcon variant="chrome" name="search" /></template>
                Find goods
              </RdrButton>
              <RdrButton variant="subtle" size="sm">
                <template #icon><RdrIcon variant="chrome" name="settings" /></template>
                Store options
              </RdrButton>
              <RdrButton variant="subtle" size="md">
                <template #icon><RdrIcon name="cash" /></template>
                Ledger
              </RdrButton>
              <RdrButton variant="solid" size="lg">
                <template #icon><RdrIcon variant="chrome" name="plus" /></template>
                Buy supplies
              </RdrButton>
            </RdrRow>
            <RdrText variant="label" tone="muted">Inside menus · chrome affordances, one family</RdrText>
            <RdrMenu label="Counter tools">
              <RdrMenuItem
                label="Find goods"
                icon="search"
                icon-variant="chrome"
                value="F3"
                :selected="toolMenu === 'Find goods'"
                @select="toolMenu = 'Find goods'"
              />
              <RdrMenuItem
                label="Store options"
                icon="settings"
                icon-variant="chrome"
                :selected="toolMenu === 'Store options'"
                @select="toolMenu = 'Store options'"
              />
              <RdrMenuItem
                label="Close early"
                icon="lock"
                icon-variant="chrome"
                disabled
              />
            </RdrMenu>
          </RdrSection>

          <RdrSection
            title="Badges"
            description="One treatment for states. Label carries meaning; dot is decorative. Badges are read, never pressed."
          >
            <RdrText variant="label" tone="muted">Tones · sm table voice</RdrText>
            <RdrRow gap="sm">
              <RdrBadge tone="neutral">Awaiting answer</RdrBadge>
              <RdrBadge tone="positive" dot>Accepted</RdrBadge>
              <RdrBadge tone="warning" dot>Listed</RdrBadge>
              <RdrBadge tone="danger" dot>Refused</RdrBadge>
              <RdrBadge tone="accent">Not for sale</RdrBadge>
            </RdrRow>
            <RdrText variant="label" tone="muted">Sizes · sm 20 / md 24 / lg 28</RdrText>
            <RdrRow gap="sm">
              <RdrBadge tone="positive" size="sm">Accepted</RdrBadge>
              <RdrBadge tone="positive" size="md">Accepted</RdrBadge>
              <RdrBadge tone="accent" size="lg">Not for sale</RdrBadge>
            </RdrRow>
            <RdrText variant="label" tone="muted">Inside tables · no buttons, no bare text states</RdrText>
            <RdrTable>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Standing</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Abigail Roberts</td>
                  <td>$36.40</td>
                  <td><RdrBadge tone="neutral">Awaiting answer</RdrBadge></td>
                </tr>
                <tr>
                  <td>Gus McCrae</td>
                  <td>$52.75</td>
                  <td><RdrBadge tone="positive" dot>Accepted</RdrBadge></td>
                </tr>
                <tr>
                  <td>Dutch van der Linde</td>
                  <td>$0.00</td>
                  <td><RdrBadge tone="danger" dot>Refused</RdrBadge></td>
                </tr>
              </tbody>
            </RdrTable>
            <RdrText variant="label" tone="muted">Icon-only row actions · square, labelled, no text buttons</RdrText>
            <RdrRow gap="sm">
              <RdrButton variant="subtle" size="sm" icon-only label="Promote hand">
                <template #icon><RdrIcon variant="chrome" name="chevron-down" /></template>
              </RdrButton>
              <RdrButton variant="subtle" size="sm" icon-only label="Demote hand">
                <template #icon><RdrIcon variant="chrome" name="minus" /></template>
              </RdrButton>
              <RdrButton variant="solid" size="sm" icon-only label="Fire hand">
                <template #icon><RdrIcon variant="chrome" name="plus" /></template>
              </RdrButton>
            </RdrRow>
          </RdrSection>
        </RdrStack>
      </div>

      <div class="section">
        <RdrHeader :level="2">Buttons</RdrHeader>
        <RdrStack gap="sm" style="margin-top: 20px;">
          <RdrButton block>Default Button</RdrButton>
          <RdrRow gap="sm">
            <RdrButton variant="solid" size="sm">Solid side</RdrButton>
            <RdrButton variant="subtle" size="sm">Subtle side</RdrButton>
          </RdrRow>
          <RdrButton variant="solid" size="sm" block>Solid Small</RdrButton>
          <RdrButton variant="solid" size="md" block>Solid Medium</RdrButton>
          <RdrButton variant="solid" size="lg" block>Solid Large</RdrButton>
          <RdrButton variant="subtle" size="sm" block>Subtle Small</RdrButton>
          <RdrButton variant="subtle" size="md" block>Subtle Medium</RdrButton>
          <RdrButton variant="subtle" size="lg" block>Subtle Large</RdrButton>
        </RdrStack>
      </div>

      <div class="section">
        <RdrHeader :level="2">Input Fields</RdrHeader>
        <div style="margin-top: 20px;">
          <RdrInput 
            v-model="inputValue" 
            placeholder="Enter text here..."
          />
          <p style="margin-top: 10px;">Value: {{ inputValue || 'empty' }}</p>
        </div>
      </div>

      <div class="section">
        <RdrHeader :level="2">Textarea</RdrHeader>
        <div style="margin-top: 20px;">
          <RdrTextarea 
            v-model="textareaValue" 
            placeholder="Enter long text here..."
            :rows="4"
          />
        </div>
      </div>

      <div class="section">
        <RdrHeader :level="2">Slider Input</RdrHeader>
        <div style="margin-top: 20px;">
          <RdrSliderInput 
            v-model="sliderValue" 
            :min="0"
            :max="100"
            :step="5"
            :showArrows="true"
          />
          <p style="margin-top: 10px;">Current value: {{ sliderValue }}</p>
        </div>
      </div>

      <div class="section">
        <RdrHeader :level="2">Number Input</RdrHeader>
        <div style="margin-top: 20px;">
          <RdrNumberInput 
            v-model="numberValue" 
            :min="0"
            :max="100"
            :step="1"
            placeholder="Enter number"
          />
          <p style="margin-top: 10px;">Current value: {{ numberValue }}</p>
          <RdrNumberInput 
            v-model="numberValue" 
            :min="-50"
            :max="50"
            :step="5"
            placeholder="Step of 5"
            style="margin-top: 15px;"
          />
        </div>
      </div>

      <div class="section">
        <RdrHeader :level="2">Checkboxes</RdrHeader>
        <div style="margin-top: 20px; display: flex; flex-direction: column; gap: 15px;">
          <RdrCheckbox v-model="checkboxValue">
            Accept terms and conditions
          </RdrCheckbox>
          <RdrCheckbox v-model="checkbox2Value">
            Enable notifications
          </RdrCheckbox>
          <RdrCheckbox v-model="checkbox3Value" disabled>
            Disabled checkbox
          </RdrCheckbox>
          <p style="margin-top: 10px; opacity: 0.8;">
            Values: {{ checkboxValue }}, {{ checkbox2Value }}, {{ checkbox3Value }}
          </p>
        </div>
      </div>

      <div class="section">
        <RdrHeader :level="2">Dropdown / Select</RdrHeader>

        <div style="margin-top: 20px; display: flex; flex-direction: column; gap: 22px;">
          <div>
            <RdrHeader :level="3">Basic — string options</RdrHeader>
            <RdrDropdown
              v-model="dropdownBasic"
              :options="classOptions"
              label="Role"
              placeholder="Select a role..."
            />
            <p class="value-readout">Value: {{ dropdownBasic || '—' }}</p>
          </div>

          <RdrDivider />

          <div>
            <RdrHeader :level="3">Object options + disabled</RdrHeader>
            <RdrDropdown
              v-model="dropdownObject"
              :options="weaponOptions"
              label="Weapon"
              placeholder="Choose a weapon..."
            />
            <p class="value-readout">Value: {{ dropdownObject || '—' }}</p>
          </div>

          <RdrDivider />

          <div>
            <RdrHeader :level="3">Placeholder</RdrHeader>
            <RdrDropdown
              v-model="dropdownPlaceholder"
              :options="campOptions"
              label="Camp"
              placeholder="Choose a camp..."
            />
            <p class="value-readout">Value: {{ dropdownPlaceholder || '—' }}</p>
          </div>

          <RdrDivider />

          <div>
            <RdrHeader :level="3">Disabled</RdrHeader>
            <RdrDropdown
              v-model="dropdownDisabled"
              :options="weaponOptions"
              label="Disabled armory"
              placeholder="Cannot open"
              disabled
            />
            <p class="value-readout">Value: {{ dropdownDisabled }} (locked)</p>
          </div>

          <RdrDivider />

          <div>
            <RdrHeader :level="3">Preselected value</RdrHeader>
            <RdrDropdown
              v-model="dropdownPreselected"
              :options="locationOptions"
              label="Location"
              placeholder="Select a town..."
            />
            <p class="value-readout">Value: {{ dropdownPreselected }}</p>
          </div>
        </div>
      </div>

      <div class="section">
        <RdrHeader :level="2">Table</RdrHeader>

        <div style="margin-top: 20px;">
          <RdrHeader :level="3">Hover highlight (default)</RdrHeader>
          <div class="table-wrap">
            <RdrTable>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Category</th>
                  <th>Stock</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Kentucky Bourbon</td><td>Liquor</td><td>24</td><td>$1.80</td></tr>
                <tr><td>Canned Beans</td><td>Provisions</td><td>68</td><td>$0.60</td></tr>
                <tr><td>Premium Cigarettes</td><td>Tobacco</td><td>41</td><td>$0.75</td></tr>
                <tr><td>Horse Reviver</td><td>Medical</td><td>15</td><td>$5.00</td></tr>
                <tr><td>Snake Oil</td><td>Medical</td><td>33</td><td>$1.10</td></tr>
              </tbody>
            </RdrTable>
          </div>

          <RdrHeader :level="3" style="margin-top: 22px;">Compact + Footer</RdrHeader>
          <div class="table-wrap" style="margin-top: 10px;">
            <RdrTable footer density="compact">
              <thead>
                <tr>
                  <th>Settlement</th>
                  <th>Wanted</th>
                  <th>Bounty</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Rhodes</td><td>Dead or Alive</td><td>$120</td></tr>
                <tr><td>Saint Denis</td><td>Dead or Alive</td><td>$350</td></tr>
                <tr><td>Annesburg</td><td>Alive</td><td>$80</td></tr>
              </tbody>
              <tfoot>
                <tr><td colspan="3">Posters amended by the Bounty Hunter Guild</td></tr>
              </tfoot>
            </RdrTable>
          </div>

          <RdrHeader :level="3" style="margin-top: 22px;">Sortable (opt-in)</RdrHeader>
          <div class="table-wrap">
            <RdrTable
              sortable
              :sortBy="sortBy"
              :sortDir="sortDir"
              @update:sortBy="v => sortBy = v"
              @update:sortDir="v => sortDir = v"
              @sort="onTableSort"
            >
              <thead>
                <tr>
                  <th data-sort-key="name">Name</th>
                  <th data-sort-key="camp">Camp</th>
                  <th data-sort-key="bounty">Bounty</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in sortedPosse" :key="row.name">
                  <td>{{ row.name }}</td>
                  <td>{{ row.camp }}</td>
                  <td>${{ row.bounty }}</td>
                </tr>
              </tbody>
            </RdrTable>
          </div>
          <p style="margin-top: 8px; color: var(--rdr-color-text-muted); font-size: 12px;">Sorted by <strong>{{ sortBy }}</strong> ({{ sortDir }}) — ▲/▼ via ::after, opacity active vs inactive.</p>
        </div>
      </div>

      <div class="section">
        <RdrHeader :level="2">Cards</RdrHeader>
        <RdrStack gap="md" style="margin-top: 20px;">
          <RdrCard padding="md">
            <h3>Card with Medium Padding</h3>
            <p style="margin-top: 10px;">This is a card component with textured background.</p>
          </RdrCard>
          <RdrCard padding="lg">
            <h3>Card with Large Padding</h3>
            <p style="margin-top: 10px;">Cards can have different padding sizes.</p>
          </RdrCard>
        </RdrStack>
      </div>

      <div class="section">
        <RdrHeader :level="2">Dividers</RdrHeader>
        <div style="margin-top: 20px;">
          <p>Text before divider</p>
          <RdrDivider />
          <p>Text after divider</p>
        </div>
      </div>

      <div class="section">
        <RdrHeader :level="2">Panel</RdrHeader>
        <div style="margin-top: 20px; height: 300px;">
          <RdrPanel padding="lg" fill>
            <RdrHeader :level="3">Panel Content</RdrHeader>
            <p style="margin-top: 15px;">
              This is a panel with background texture. Panels are great for larger content areas.
            </p>
            <RdrButton>Action Button</RdrButton>
          </RdrPanel>
        </div>
      </div>

      <div class="section">
        <RdrHeader :level="2">Modal</RdrHeader>
        <div style="margin-top: 20px;">
          <RdrButton @click="modalOpen = true">Open Modal</RdrButton>
          
          <RdrModal v-model="modalOpen" width="60%" height="60%">
            <RdrStack gap="md">
              <RdrHeader :level="2">Modal Title</RdrHeader>
              <p>
                This is a modal dialog with zoom animation and textured background.
              </p>
              <RdrRow>
                <RdrButton @click="modalOpen = false">
                  Close Modal
                </RdrButton>
              </RdrRow>
            </RdrStack>
          </RdrModal>
        </div>
      </div>

      <div class="section">
        <RdrHeader :level="2">Slider Panel</RdrHeader>
        <div style="margin-top: 20px;">
          <RdrButton @click="sliderOpen = !sliderOpen">
            {{ sliderOpen ? 'Close' : 'Open' }} Slider
          </RdrButton>
          
          <div style="position: relative; height: 400px; margin-top: 20px; border: 1px dashed var(--rdr-color-primary);">
            <RdrSlider v-model="sliderOpen" width="300px">
              <RdrHeader :level="3">Slider Content</RdrHeader>
              <p style="margin-top: 20px;">
                This is a side panel slider that slides in from the right.
              </p>
              <RdrDivider />
              <p>You can put any content here!</p>
            </RdrSlider>
          </div>
        </div>
      </div>

      <div class="section">
        <RdrHeader :level="2">Transitions</RdrHeader>
        <div style="margin-top: 20px;">
          <RdrButton @click="testBoxVisible = !testBoxVisible">
            Test Zoom-In (Simple Box)
          </RdrButton>
          
          <div style="position: relative; min-height: 200px; margin-top: 20px; display: flex; align-items: center; justify-content: center;">
            <Transition name="zoom-in">
              <div v-if="testBoxVisible" style="background: var(--rdr-texture-box); background-size: 100% 100%; padding: 40px; color: var(--rdr-color-text);">
                <h3>Zoom-In Test Box</h3>
                <p style="margin-top: 10px;">If you see this smoothly zoom in/out, the transition works!</p>
              </div>
            </Transition>
          </div>
          
          <RdrButton @click="modalOpen = true" style="margin-top: 10px;">
            Demo Modal (Zoom Transition)
          </RdrButton>
          <p style="margin-top: 15px; opacity: 0.8;">
            Modal uses ZoomIn transition, Slider uses SlideIn transition
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.zoom-in-enter-active,
.zoom-in-leave-active {
  transition: all 0.15s ease-out;
}

.zoom-in-enter-from,
.zoom-in-leave-to {
  opacity: 0;
  transform: scale(0.8);
}

body {
  background: #1a1a1a;
  margin: 0;
  padding: 0;
}

.playground {
  min-height: 100vh;
  padding: 50px;
  max-width: 1400px;
  margin: 0 auto;
}

.playground__header {
  margin-bottom: 50px;
}

.playground__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 400px), 1fr));
  gap: 40px;
}

.section {
  background: rgba(33, 33, 33, 0.3);
  padding: 30px;
  border-radius: 5px;
  min-width: 0;
  overflow: hidden;
}

.section--wide {
  grid-column: 1 / -1;
}

@media (max-width: 480px) {
  .playground {
    padding: 20px;
  }
  .playground__grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .section {
    padding: 20px;
  }
}

.table-wrap {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  border-radius: 0;
  max-width: 100%;
}

.value-readout {
  margin-top: 8px;
  color: var(--rdr-color-text-muted);
  font-size: 12px;
  font-style: italic;
  letter-spacing: 0.02em;
  line-height: 1.4;
}
</style>
