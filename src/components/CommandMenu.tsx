import { useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Briefcase, FileText, FolderGit2, Home, Mail, Moon, Search, Sun, User } from 'lucide-react'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './ui/BrandIcons'
import { useTheme } from '../hooks/useTheme'
import { profile, socials } from '../data/site'

const OPEN_EVENT = 'open-command-menu'

/** Opens the command menu from anywhere (e.g. a navbar button). */
// eslint-disable-next-line react-refresh/only-export-components
export function openCommandMenu() {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

interface Item {
  id: string
  group: 'Navigate' | 'Links' | 'Settings'
  label: string
  icon: ReactNode
  external?: boolean
  run: () => void
}

const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
const open = (href: string) => () => window.open(href, '_blank', 'noopener,noreferrer')

export default function CommandMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const { theme, toggle } = useTheme()

  const items: Item[] = useMemo(() => [
    { id: 'home', group: 'Navigate', label: 'Home', icon: <Home className="h-4 w-4" />, run: go('home') },
    { id: 'work', group: 'Navigate', label: 'Work', icon: <FolderGit2 className="h-4 w-4" />, run: go('work') },
    { id: 'experience', group: 'Navigate', label: 'Experience', icon: <Briefcase className="h-4 w-4" />, run: go('experience') },
    { id: 'about', group: 'Navigate', label: 'About', icon: <User className="h-4 w-4" />, run: go('about') },
    { id: 'contact', group: 'Navigate', label: 'Contact', icon: <Mail className="h-4 w-4" />, run: go('contact') },
    { id: 'resume', group: 'Links', label: 'Resume', icon: <FileText className="h-4 w-4" />, external: true, run: open(profile.resume) },
    { id: 'github', group: 'Links', label: 'GitHub', icon: <GitHubIcon />, external: true, run: open(socials.github.href) },
    { id: 'linkedin', group: 'Links', label: 'LinkedIn', icon: <LinkedInIcon />, external: true, run: open(socials.linkedin.href) },
    { id: 'instagram', group: 'Links', label: 'Instagram', icon: <InstagramIcon />, external: true, run: open(socials.instagram.href) },
    {
      id: 'theme', group: 'Settings',
      label: `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`,
      icon: theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />,
      run: toggle,
    },
  ], [theme, toggle])

  const filtered = items.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase()))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsOpen((v) => !v)
      }
    }
    const onOpen = () => setIsOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener(OPEN_EVENT, onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(OPEN_EVENT, onOpen)
    }
  }, [])

  const close = () => {
    setIsOpen(false)
    setQuery('')
    setIndex(0)
  }

  const runItem = (item: Item) => {
    close()
    // Let the menu close before scrolling so focus and scroll don't fight.
    setTimeout(item.run, 60)
  }

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIndex((i) => Math.min(i + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' && filtered[index]) {
      e.preventDefault()
      runItem(filtered[index])
    } else if (e.key === 'Escape') {
      close()
    }
  }

  const groups = (['Navigate', 'Links', 'Settings'] as const)
    .map((g) => ({ group: g, items: filtered.filter((i) => i.group === g) }))
    .filter((g) => g.items.length)

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[14vh]"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div className="absolute inset-0 bg-bg/60 backdrop-blur-sm" onClick={close} />

          <motion.div
            role="dialog" aria-modal="true" aria-label="Command menu"
            initial={{ opacity: 0, scale: 0.97, y: -8 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }} transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/30"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className="h-4 w-4 shrink-0 text-faint" />
              <input
                ref={inputRef}
                autoFocus
                value={query}
                onChange={(e) => { setQuery(e.target.value); setIndex(0) }}
                onKeyDown={onInputKey}
                placeholder="Search or jump to…"
                aria-label="Search commands"
                className="h-12 w-full bg-transparent text-sm text-fg placeholder:text-faint focus:outline-none"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-faint">ESC</kbd>
            </div>

            <div className="max-h-[50vh] overflow-y-auto p-2">
              {groups.length === 0 && (
                <p className="px-3 py-8 text-center text-sm text-faint">No results for “{query}”</p>
              )}
              {groups.map(({ group, items: groupItems }) => (
                <div key={group} className="mb-1">
                  <p className="px-3 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">{group}</p>
                  {groupItems.map((item) => {
                    const selected = filtered[index]?.id === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setIndex(filtered.indexOf(item))}
                        onClick={() => runItem(item)}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                          selected ? 'bg-surface-2 text-fg' : 'text-muted'
                        }`}
                      >
                        <span className={selected ? 'text-accent' : 'text-faint'}>{item.icon}</span>
                        <span className="flex-1">{item.label}</span>
                        {item.external && <ArrowUpRight className="h-3.5 w-3.5 text-faint" />}
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
