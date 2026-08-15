import type { Locale } from './i18n'
import { SkipLink } from './components/layout/SkipLink'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { MobileStickyBar } from './components/layout/MobileStickyBar'
import { Hero } from './components/sections/Hero'
import { Overview } from './components/sections/Overview'
import { Included } from './components/sections/Included'
import { Rooms } from './components/sections/Rooms'
import { Meals } from './components/sections/Meals'
import { Support } from './components/sections/Support'
import { Transport } from './components/sections/Transport'
import { Gallery } from './components/sections/Gallery'
import { Faq } from './components/sections/Faq'
import { Contact } from './components/sections/Contact'

interface AppProps {
  locale: Locale
}

export default function App({ locale }: AppProps) {
  return (
    <>
      <SkipLink />
      <Header locale={locale} />
      <main id="main">
        <Hero />
        <Overview />
        <Included />
        <Rooms />
        <Meals />
        <Support />
        <Transport />
        <Gallery />
        <Faq />
        <Contact locale={locale} />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  )
}
