import HeroSection from './components/HeroSection'
import TechMarqueeSection from './components/TechMarqueeSection'
import AboutSection from './components/AboutSection'
import CapabilitiesSection from './components/CapabilitiesSection'
import FooterSection from './components/FooterSection'

function App() {
  return (
    <main style={{ overflowX: 'clip', background: '#0C0C0C' }}>
      <HeroSection />
      <TechMarqueeSection />
      <AboutSection />
      <CapabilitiesSection />
      <FooterSection />
    </main>
  )
}

export default App
