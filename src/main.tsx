import { createRoot } from 'react-dom/client'
import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/cormorant-garamond/wght-italic.css'
import '@fontsource/allura/latin-400.css'
import './styles.css'
import { App } from './App'

createRoot(document.getElementById('root')!).render(<App />)
