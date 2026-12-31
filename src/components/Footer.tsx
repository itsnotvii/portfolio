import { ArrowUp } from 'lucide-react'
import { profile, sourceRepo } from '../data/site'
import { useLocalTime } from '../hooks/useLocalTime'

export default function Footer() {
  const time = useLocalTime(profile.timeZone)

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-page flex-col gap-6 px-6 py-10 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="font-mono text-xs">San Jose · {time}</p>
        <div className="flex items-center gap-5">
          <a href={sourceRepo} target="_blank" rel="noreferrer" className="transition-colors hover:text-fg">
            Source
          </a>
          <a href="#home" className="group inline-flex items-center gap-1.5 transition-colors hover:text-fg">
            Back to top <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
      {/* Oversized wordmark */}
      <div aria-hidden="true" className="mx-auto max-w-page overflow-hidden px-6">
        <p className="translate-y-[24%] select-none whitespace-nowrap text-center text-[clamp(2.75rem,10.5vw,9.5rem)] font-semibold leading-none tracking-[-0.06em] text-fg/[0.05]">
          Thomas Johnson
        </p>
      </div>
    </footer>
  )
}
