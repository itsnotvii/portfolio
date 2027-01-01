import { useState } from 'react'
import { motion } from 'framer-motion'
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
  const [isMac] = useState(() => /Mac|iPhone|iPad/.test(navigator.userAgent))

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-fg bg-bg">
      <nav aria-label="Main" className="label mx-auto flex h-12 max-w-page items-stretch px-4 md:px-6">
        <a href="#home" aria-label="Thomas Johnson, back to top"
          className="flex items-center gap-2 pr-4 font-semibold">
          <span className="flex h-6 w-6 items-center justify-center bg-accent text-[10px] font-bold text-black">TJ</span>
          <span className="hidden md:inline">Thomas Johnson</span>
        </a>

        <ul className="ml-auto hidden items-stretch sm:flex">
          {LINKS.map((link, i) => (
            <li key={link.id} className="relative flex">
              <a href={`#${link.id}`}
                aria-current={active === link.id ? 'true' : undefined}
                className={`relative z-10 flex items-center gap-1.5 px-3 transition-colors duration-150 lg:px-4 ${
                  active === link.id ? 'text-bg' : 'hover:text-accent'
                }`}>
                <span className={active === link.id ? 'opacity-60' : 'text-faint'}>0{i + 1}</span>
                {link.label}
              </a>
              {active === link.id && (
                <motion.span layoutId="nav-active" transition={{ type: 'tween', duration: 0.2, ease: [0.7, 0, 0.2, 1] }}
                  className="absolute inset-0 bg-fg" />
              )}
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-stretch border-l-2 border-fg sm:ml-4">
          <button type="button" onClick={openCommandMenu} aria-label="Open command menu"
            className="hidden items-center px-3 transition-colors hover:bg-fg hover:text-bg sm:flex">
            {isMac ? '⌘' : 'Ctrl '}K
          </button>
          <button type="button" onClick={toggle} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="flex w-[4.5rem] items-center justify-center border-fg transition-colors hover:bg-fg hover:text-bg sm:border-l-2">
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>
          <button type="button" onClick={openCommandMenu} aria-label="Open menu"
            className="flex items-center border-l-2 border-fg px-3 transition-colors hover:bg-fg hover:text-bg sm:hidden">
            Menu
          </button>
        </div>
      </nav>
    </header>
  )
}
