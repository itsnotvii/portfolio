import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import CommandMenu from './components/CommandMenu'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Experience from './components/Experience'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Ambient from './components/ui/Ambient'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain relative isolate min-h-screen">
        <Ambient />
        <a href="#work"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg">
          Skip to content
        </a>
        <Navbar />
        <CommandMenu />
        <main>
          <Hero />
          <Projects />
          <Experience />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
