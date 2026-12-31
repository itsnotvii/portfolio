import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, Moon, Search, Sun } from 'lucide-react'
import { useActiveSection } from '../hooks/useActiveSection'
import { useTheme } from '../hooks/useTheme'
import { openCommandMenu } from './CommandMenu'

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]
const SECTION_IDS = ['home', ...LINKS.map((l) => l.id)]

export default function Navbar() {
  const active = useActiveSection(SECTION_IDS)
  const { theme, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24)
  const [isMac] = useState(() => /Mac|iPhone|iPad/.test(navigator.userAgent))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Main"
        className={`pointer-events-auto flex items-center gap-1 rounded-full border p-1.5 backdrop-blur-xl transition-colors duration-300 ${
          scrolled ? 'border-line bg-bg/75 shadow-lg shadow-black/10' : 'border-transparent bg-bg/40'
        }`}
      >
        <a href="#home" aria-label="Thomas Johnson, back to top"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-fg font-semibold text-[13px] tracking-tight text-bg">
          TJ
        </a>

        <ul className="mx-1 hidden items-center sm:flex">
          {LINKS.map((link) => (
            <li key={link.id} className="relative">
              <a href={`#${link.id}`}
                aria-current={active === link.id ? 'true' : undefined}
                className={`relative z-10 block rounded-full px-3.5 py-1.5 text-sm transition-colors duration-200 ${
                  active === link.id ? 'text-fg' : 'text-muted hover:text-fg'
                }`}>
                {link.label}
              </a>
              {active === link.id && (
                <motion.span layoutId="nav-active" transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-surface-2" />
              )}
            </li>
          ))}
        </ul>

        <span className="mx-1 hidden h-5 w-px bg-line sm:block" />

        <button type="button" onClick={openCommandMenu} aria-label="Open command menu"
          className="hidden items-center gap-2 rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:bg-surface-2 hover:text-fg sm:flex">
          <Search className="h-3.5 w-3.5" />
          <kbd className="font-mono text-[11px] text-faint">{isMac ? '⌘' : 'Ctrl '}K</kbd>
        </button>

        <button type="button" onClick={toggle} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg">
          {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </button>

        <button type="button" onClick={openCommandMenu} aria-label="Open menu"
          className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:bg-surface-2 hover:text-fg sm:hidden">
          <Menu className="h-4 w-4" /> Menu
        </button>
      </motion.nav>
    </header>
  )
}
