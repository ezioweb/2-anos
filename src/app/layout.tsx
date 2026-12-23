import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/cormorant-garamond/wght-italic.css'
import '@fontsource/allura/latin-400.css'
import './styles.css'

const url = 'https://ezioweb.github.io/2-anos/'

export const metadata: Metadata = {
  title: 'Ezio & Anna Laura — Dois anos de nós',
  description: 'Uma pequena surpresa para uma pessoa muito especial.',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url,
    images: [{
      url: url + 'compartilhar.png',
      type: 'image/png',
      width: 1200,
      height: 630,
      alt: 'Ezio e Anna Laura, com um coração vermelho sobre fundo bordô.',
    }],
  },
}

export const viewport: Viewport = { themeColor: '#21090f' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>
}
