import DefaultTheme from 'vitepress/theme'
import HomeOverview from './components/HomeOverview.vue'

// 自托管 IBM Plex（仅 latin 子集）：随构建产物打包，离线/隔离网可用，
// 不依赖 fonts.googleapis.com（大陆不可达，曾是首屏白屏的直接原因）。
import '@fontsource/ibm-plex-sans/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-500.css'
import '@fontsource/ibm-plex-sans/latin-600.css'
import '@fontsource/ibm-plex-sans/latin-700.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import '@fontsource/ibm-plex-mono/latin-600.css'

import './styles/ascendmate.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomeOverview', HomeOverview)
  },
}
