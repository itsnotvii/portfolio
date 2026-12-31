import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './ui/BrandIcons'
import { useLocalTime } from '../hooks/useLocalTime'
import { profile, socials } from '../data/site'

const ease = [0.22, 1, 0.36, 1] as const

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.8, delay, ease },
})
const still = { initial: false as const }

const SOCIAL_ICONS = [
  { ...socials.github, Icon: GitHubIcon },
  { ...socials.linkedin, Icon: LinkedInIcon },
  { ...socials.instagram, Icon: InstagramIcon },
]

export default function Hero() {
  const time = useLocalTime(profile.timeZone)
  const reduce = useReducedMotion()
  const anim = (delay: number) => (reduce ? still : fadeUp(delay))
  const [first, last] = profile.name.split(' ')

  return (
    <section id="home" className="relative overflow-hidden">
      {/* Background: dotted grid and a soft accent glow */}
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-accent/[0.12] blur-[120px]" />

      <div className="relative mx-auto flex min-h-[min(100svh,1000px)] max-w-page flex-col px-6 pt-36 md:pt-44">
        <div className="flex-1">
          <motion.a href="#contact" {...anim(0.05)}
            className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pl-2.5 pr-3.5 text-[13px] text-muted backdrop-blur transition-colors hover:border-faint/50 hover:text-fg">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.status}
            <ArrowUpRight className="h-3.5 w-3.5 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.a>

          <h1 className="mt-8 text-[clamp(3.25rem,11vw,8.5rem)] font-semibold leading-[0.9] tracking-[-0.055em] text-fg">
            <motion.span {...anim(0.15)} className="block">{first}</motion.span>
            <motion.span {...anim(0.25)} className="block text-fg/90">{last}</motion.span>
          </h1>

          <motion.p {...anim(0.4)}
            className="mt-8 max-w-3xl text-[clamp(1.35rem,3vw,2.25rem)] leading-[1.2] tracking-[-0.02em] text-muted">
            Software engineer building full-stack apps, with{' '}
            <em className="font-serif italic tracking-normal text-fg">AI where it actually helps.</em>
          </motion.p>

          <motion.div {...anim(0.55)} className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary group">
              View my work
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost group">
              Resume
              <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <span className="mx-1 hidden h-6 w-px bg-line sm:block" />
            <div className="flex items-center gap-1">
              {SOCIAL_ICONS.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg">
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Quick facts strip */}
        <motion.dl {...anim(0.7)}
          className="mb-8 mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {[
            { k: 'Based in', v: profile.location, extra: `${time} local` },
            { k: 'From', v: profile.hometown, extra: 'English · 日本語' },
            { k: 'Studying', v: 'Software Engineering', extra: 'San José State · ’28' },
          ].map(({ k, v, extra }) => (
            <div key={k} className="flex items-baseline justify-between gap-4 bg-bg/80 px-5 py-4 backdrop-blur">
              <div>
                <dt className="eyebrow mb-1">{k}</dt>
                <dd className="text-sm text-fg">{v}</dd>
              </div>
              <span className="font-mono text-xs text-faint">{extra}</span>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
