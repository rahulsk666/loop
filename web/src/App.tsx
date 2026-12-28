import { Cta } from './components/Cta'
import { FeatureGrid } from './components/FeatureGrid'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { SiteFooter } from './components/SiteFooter'
import { WhatIsLoop } from './components/WhatIsLoop'

function App() {
  return (
    <div className="landing" id="top">
      <Header />
      <main>
        <Hero />
        <WhatIsLoop />
        <FeatureGrid />
        <Cta />
      </main>
      <SiteFooter />
    </div>
  )
}

export default App