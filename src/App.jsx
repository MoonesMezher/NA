import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Journey from './components/Journey/Journey'
import Methodology from './components/Methodology/Methodology'
import Projects from './components/Projects/Projects'
import Skills from './components/Skills/Skills'
import Achievements from './components/Achievements/Achievements'
import Certificates from './components/Certificates/Certificates'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import EasterEgg from './components/EasterEgg/EasterEgg'
import IntroAnimation from './components/IntroAnimation/IntroAnimation'
import ScrollProgress from './components/ScrollProgress'
import CursorTrail from './components/CursorTrail'

export default function App() {
  return (
    <>
      <IntroAnimation />
      <ScrollProgress />
      <CursorTrail />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-bg-primary"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Journey />
        <Methodology />
        <Projects />
        <Skills />
        <Achievements />
        <Certificates />
        <Contact />
      </main>
      <Footer />
      <EasterEgg />
    </>
  )
}
