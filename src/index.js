// Styles
import './styles/index.css'

// Base Components
import RdrButton from './components/base/RdrButton.vue'
import RdrIcon from './components/base/RdrIcon.vue'
import RdrInput from './components/base/RdrInput.vue'
import RdrTextarea from './components/base/RdrTextarea.vue'
import RdrCard from './components/base/RdrCard.vue'
import RdrHeader from './components/base/RdrHeader.vue'
import RdrDivider from './components/base/RdrDivider.vue'
import RdrSliderInput from './components/base/RdrSlider.vue'
import RdrNumberInput from './components/base/RdrNumberInput.vue'
import RdrCheckbox from './components/base/RdrCheckbox.vue'
import RdrTable from './components/base/RdrTable.vue'
import RdrDropdown from './components/base/RdrDropdown.vue'

// Layout Components
import RdrPanel from './components/layout/RdrPanel.vue'
import RdrModal from './components/layout/RdrModal.vue'
import RdrSlider from './components/layout/RdrSlider.vue'
import RdrStack from './components/layout/RdrStack.vue'
import RdrRow from './components/layout/RdrRow.vue'
import RdrGrid from './components/layout/RdrGrid.vue'
import RdrSection from './components/layout/RdrSection.vue'
import RdrSurface from './components/layout/RdrSurface.vue'
import RdrMenu from './components/layout/RdrMenu.vue'
import RdrMenuItem from './components/layout/RdrMenuItem.vue'
import RdrField from './components/layout/RdrField.vue'
import RdrText from './components/layout/RdrText.vue'
import RdrBadge from './components/layout/RdrBadge.vue'
import RdrStat from './components/layout/RdrStat.vue'
import RdrStatGroup from './components/layout/RdrStatGroup.vue'
import RdrAppShell from './components/layout/RdrAppShell.vue'

// Transitions
import FadeIn from './components/transitions/FadeIn.vue'
import ZoomIn from './components/transitions/ZoomIn.vue'
import SlideIn from './components/transitions/SlideIn.vue'

// Composables
export { useRdrTheme } from './composables/useRdrTheme'
export { useRdrAnimations } from './composables/useRdrAnimations'

// Component exports
export {
  // Base
  RdrButton,
  RdrIcon,
  RdrInput,
  RdrTextarea,
  RdrCard,
  RdrHeader,
  RdrDivider,
  RdrSliderInput,
  RdrNumberInput,
  RdrCheckbox,
  RdrTable,
  RdrDropdown,
  // Layout
  RdrPanel,
  RdrModal,
  RdrSlider,
  RdrStack,
  RdrRow,
  RdrGrid,
  RdrSection,
  RdrSurface,
  RdrMenu,
  RdrMenuItem,
  RdrField,
  RdrText,
  RdrBadge,
  RdrStat,
  RdrStatGroup,
  RdrAppShell,
  // Transitions
  FadeIn,
  ZoomIn,
  SlideIn
}

export const RdrSelect = RdrDropdown

// Plugin install function
const RedmVueUI = {
  install(app) {
    // Register all components globally
    app.component('RdrButton', RdrButton)
    app.component('RdrIcon', RdrIcon)
    app.component('RdrInput', RdrInput)
    app.component('RdrTextarea', RdrTextarea)
    app.component('RdrCard', RdrCard)
    app.component('RdrHeader', RdrHeader)
    app.component('RdrDivider', RdrDivider)
    app.component('RdrSliderInput', RdrSliderInput)
    app.component('RdrNumberInput', RdrNumberInput)
    app.component('RdrCheckbox', RdrCheckbox)
    app.component('RdrTable', RdrTable)
    app.component('RdrDropdown', RdrDropdown)
    app.component('RdrSelect', RdrDropdown)
    app.component('RdrPanel', RdrPanel)
    app.component('RdrModal', RdrModal)
    app.component('RdrSlider', RdrSlider)
    app.component('RdrStack', RdrStack)
    app.component('RdrRow', RdrRow)
    app.component('RdrGrid', RdrGrid)
    app.component('RdrSection', RdrSection)
    app.component('RdrSurface', RdrSurface)
    app.component('RdrMenu', RdrMenu)
    app.component('RdrMenuItem', RdrMenuItem)
    app.component('RdrField', RdrField)
    app.component('RdrText', RdrText)
    app.component('RdrBadge', RdrBadge)
    app.component('RdrStat', RdrStat)
    app.component('RdrStatGroup', RdrStatGroup)
    app.component('RdrAppShell', RdrAppShell)
    app.component('FadeIn', FadeIn)
    app.component('ZoomIn', ZoomIn)
    app.component('SlideIn', SlideIn)
  }
}

export default RedmVueUI
