import { motion, useReducedMotion } from 'framer-motion'
import { useLocalTime } from '../hooks/useLocalTime'
import { profile, socials } from '../data/site'
import Barcode from './ui/Barcode'

const ease = [0.7, 0, 0.2, 1] as const

// Text slides up from behind a mask, like a printing press stamping it in.
const rise = (delay: number) => ({
  initial: { y: '105%' },
  animate: { y: '0%' },
  transition: { duration: 0.8, delay, ease },
})
const fade = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.4, delay },
})
const still = { initial: false as const }

export default function Hero() {
  const time = useLocalTime(profile.timeZone)
  const reduce = useReducedMotion()
  const r = (d: number) => (reduce ? still : rise(d))
  const f = (d: number) => (reduce ? still : fade(d))
  const [first, last] = profile.name.split(' ')

  return (
    <section id="home" className="border-b-2 border-fg pt-12">
      <div className="mx-auto max-w-page px-4 md:px-6">
        {/* Top spec line */}
        <motion.div {...f(0)} className="label grid grid-cols-2 gap-y-1 border-b border-fg py-3 md:grid-cols-4">
          <span>Portfolio — Vol. 2027</span>
          <span className="text-right md:text-left">{profile.role}</span>
          <span className="hidden md:block">37.33°N, 121.89°W</span>
          <span className="hidden text-right md:block">San Jose {time}</span>
        </motion.div>

        {/* Name, sized to the container width so it always fills the page */}
        <div className="relative pb-4 pt-6 [container-type:inline-size] md:pt-8">
          <h1 className="display text-[20.2cqw] leading-[0.8] tracking-[-0.055em]">
            <span className="block overflow-hidden pb-[0.02em]">
              <motion.span {...r(0.1)} className="block">{first}</motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.02em]">
              <motion.span {...r(0.22)} className="block">{last}</motion.span>
            </span>
          </h1>

          {/* Photo block set into the gap after the first name */}
          <motion.figure {...f(0.6)}
            className="absolute right-0 top-6 w-[12.4cqw] border-2 border-fg bg-bg md:top-8">
            <img src={profile.photo} alt={profile.name} className="aspect-[5/6] w-full object-cover" />
            <figcaption className="label absolute left-0 top-0 hidden bg-accent px-1.5 py-0.5 text-black sm:block">
              Fig. 01
            </figcaption>
          </motion.figure>
        </div>
      </div>

      {/* Info row */}
      <div className="border-t-2 border-fg">
        <div className="mx-auto grid max-w-page md:grid-cols-12">
          <motion.a {...f(0.5)} href="#contact"
            className="group flex flex-col justify-between gap-8 bg-accent p-4 text-black md:col-span-3 md:p-6">
            <span className="label flex items-center gap-2">
              <span className="h-2.5 w-2.5 animate-pulse-dot bg-emerald-500 ring-2 ring-black" /> Status: available
            </span>
            <span className="flex items-end justify-between gap-4 text-2xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
              {profile.status}
              <span aria-hidden="true" className="text-3xl transition-transform group-hover:translate-x-1">→</span>
            </span>
          </motion.a>

          <motion.div {...f(0.6)}
            className="flex flex-col justify-between gap-8 border-fg p-4 md:col-span-6 md:border-x-2 md:p-6">
            <span className="label text-muted">Statement</span>
            <p className="max-w-2xl text-[clamp(1.5rem,2.6vw,2.25rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              Software engineer building full-stack apps, with AI where it actually helps.
            </p>
          </motion.div>

          <motion.div {...f(0.7)} className="flex flex-col gap-2 border-t-2 border-fg p-4 md:col-span-3 md:border-t-0 md:p-6">
            <a href="#work" className="btn-solid">View work <span aria-hidden="true">↓</span></a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-outline">Resume <span aria-hidden="true">↗</span></a>
            <div className="grid grid-cols-2 gap-2">
              {[socials.github, socials.linkedin].map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="btn-outline">
                  {label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Spec strip */}
      <dl className="border-t-2 border-fg">
        <div className="mx-auto grid max-w-page grid-cols-2 md:grid-cols-[repeat(4,1fr)_auto]">
          {[
            { k: 'Based in', v: profile.location },
            { k: 'Origin', v: profile.hometown },
            { k: 'Languages', v: 'EN · 日本語' },
            { k: 'Studying', v: 'SE · SJSU ’28' },
          ].map(({ k, v }, i) => (
            <div key={k} className={`border-fg p-4 md:p-6 ${i % 2 ? 'border-l-2' : ''} ${i > 1 ? 'border-t-2 md:border-t-0' : ''} ${i === 2 ? 'md:border-l-2' : ''}`}>
              <dt className="label text-muted">{k}</dt>
              <dd className="mt-2 text-lg font-bold uppercase tracking-[-0.02em] md:text-xl">{v}</dd>
            </div>
          ))}
          <div className="hidden items-center border-l-2 border-fg px-6 md:flex">
            <Barcode className="h-10" />
          </div>
        </div>
      </dl>
    </section>
  )
}
