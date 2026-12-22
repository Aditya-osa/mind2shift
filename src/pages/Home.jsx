import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useEffect, useRef, useState } from 'react'
import ContactCTA from '../components/ContactCTA.jsx'
import ExploreBrief from '../components/ExploreBrief.jsx'
import FeaturedProjects from '../components/FeaturedProjects.jsx'
import LatestWorksHover from '../components/LatestWorksHover.jsx'
import Footer from '../components/Footer.jsx'
import Header from '../components/Header.jsx'
import HeroSection from '../components/HeroSection.jsx'
import AboutSection from '../components/AboutSection.jsx'
import InstagramSection from '../components/InstagramSection.jsx'
import MarqueeClients from '../components/MarqueeClients.jsx'
import ServicesSection from '../components/ServicesSection.jsx'
import SplitMenu from '../components/SplitMenu.jsx'
import StudiosSection from '../components/StudiosSection.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    function tick(time) {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    ScrollTrigger.refresh()

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    if (menuOpen) {
      lenisRef.current?.stop()
      document.body.style.overflow = 'hidden'
    } else {
      lenisRef.current?.start()
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  function handleScrollTo(targetY) {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.1 })
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' })
    }
  }

  return (
    <div id="top" className="app-shell">
      <SplitMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <Header
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
      />
      <main>
        <HeroSection />
        <ExploreBrief />
        <ServicesSection />
        <MarqueeClients />
        <StudiosSection />
        <InstagramSection />
        <AboutSection />
        <LatestWorksHover />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  )
}
