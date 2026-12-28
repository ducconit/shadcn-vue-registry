import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import BlocksPage from './components/BlocksPage.vue'
import BlockViewer from './components/BlockViewer.vue'
import ComponentHeader from './components/ComponentHeader.vue'
import ComponentPreview from './components/ComponentPreview.vue'
import HomePage from './components/HomePage.vue'
import InstallTabs from './components/InstallTabs.vue'
import PreviewFrame from './components/PreviewFrame.vue'
import RegistryCatalog from './components/RegistryCatalog.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('BlocksPage', BlocksPage)
    app.component('BlockViewer', BlockViewer)
    app.component('ComponentHeader', ComponentHeader)
    app.component('ComponentPreview', ComponentPreview)
    app.component('HomePage', HomePage)
    app.component('InstallTabs', InstallTabs)
    app.component('PreviewFrame', PreviewFrame)
    app.component('RegistryCatalog', RegistryCatalog)
  },
} satisfies Theme
