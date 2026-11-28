import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Projects from './components/Projects'
import WhyUs from './components/WhyUs'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'
import { useMono } from './hooks/useMono'
import { navItems } from './data'

export default function App() {
  const [active, setActive] = useState('inicio')
  const { mono, toggle } = useMono()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 },
    )

    navItems.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div className={`min-h-screen bg-white transition-[filter] duration-300 ${mono ? 'grayscale' : ''}`}>
        <Header active={active} mono={mono} onToggleMono={toggle} />
        <main>
          <Hero />
          <Services />
          <Projects />
          <WhyUs />
          <Process />
          <Testimonials />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
      {/* Fuera del contenedor con filtro para que siga fijo al viewport. */}
      <FloatingActions mono={mono} />
    </>
  )
}
