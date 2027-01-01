import { motion, useReducedMotion } from 'framer-motion'
import { useLocalTime } from '../hooks/useLocalTime'
import { profile, socials } from '../data/site'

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
  transition: { duration: 0.5, delay },
})
const still = { initial: false as const }

const SKYLINE = {
  src: '/images/sf-skyline-2560.jpg',
  srcSet: '/images/sf-skyline-1280.jpg 1280w, /images/sf-skyline-2560.jpg 2560w, /images/sf-skyline-3840.jpg 3840w',
  source: 'https://commons.wikimedia.org/wiki/File:San_Francisco_from_Twin_Peaks_September_2013_panorama_5_edit.jpg',
  license: 'https://creativecommons.org/licenses/by-sa/3.0/',
}

export default function Hero() {
  const time = useLocalTime(profile.timeZone)
  const reduce = useReducedMotion()
  const r = (d: number) => (reduce ? still : rise(d))
  const f = (d: number) => (reduce ? still : fade(d))

  return (
    <section id="home" className="border-b border-fg pt-12">
      <div className="mx-auto max-w-page px-4 md:px-6">
        {/* Top spec line */}
        <motion.div {...f(0)} className="label grid grid-cols-2 gap-y-1 border-b border-fg py-3 md:grid-cols-4">
          <span>Portfolio — Vol. 2027</span>
          <span className="text-right md:text-left">{profile.role}</span>
          <span className="hidden md:block">37.77°N, 122.42°W</span>
          <span className="hidden text-right md:block">SF Bay Area {time}</span>
        </motion.div>

        {/* Name on one line, sized to the container width so it always fits */}
        <div className="pb-5 pt-6 [container-type:inline-size] md:pb-6 md:pt-8">
          <h1 className="display overflow-hidden whitespace-nowrap pb-[0.04em] text-[10.6cqw] font-extrabold leading-[0.85] tracking-[-0.055em]">
            <motion.span {...r(0.1)} className="block">{profile.name}</motion.span>
          </h1>
        </div>

        {/* Skyline */}
        <motion.figure {...f(0.3)} className="border border-fg">
          <img
            src={SKYLINE.src}
            srcSet={SKYLINE.srcSet}
            sizes="(min-width: 1440px) 1392px, 100vw"
            alt="San Francisco skyline at dusk from Twin Peaks, with Market Street lit up and the Bay Bridge behind downtown"
            fetchPriority="high"
            decoding="async"
            className="aspect-[16/9] w-full object-cover object-[50%_40%] md:aspect-[21/8]"
          />
          <figcaption className="label flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-fg px-3 py-2">
            <span>Fig. 01 — San Francisco Bay Area, from Twin Peaks</span>
            <span className="text-muted">
              Photo:{' '}
              <a href={SKYLINE.source} target="_blank" rel="noreferrer" className="underline-offset-2 hover:text-fg hover:underline">King of Hearts</a>
              {' / '}
              <a href={SKYLINE.license} target="_blank" rel="noreferrer" className="underline-offset-2 hover:text-fg hover:underline">CC BY-SA 3.0</a>
            </span>
          </figcaption>
        </motion.figure>
      </div>

      {/* Info row */}
      <div className="mx-auto mt-6 grid max-w-page border-t border-fg md:mt-8 md:grid-cols-12">
        <motion.a {...f(0.45)} href="#contact"
          className="group flex flex-col justify-between gap-6 p-4 transition-colors hover:bg-fg/[0.04] md:col-span-3 md:p-6">
          <span className="label flex items-center gap-2 text-muted">
            <span className="h-2 w-2 animate-pulse-dot bg-emerald-500" /> Status: available
          </span>
          <span className="flex items-end justify-between gap-4 text-xl font-bold uppercase leading-[1.05] tracking-[-0.02em]">
            {profile.status}
            <span aria-hidden="true" className="text-accent transition-transform group-hover:translate-x-1">→</span>
          </span>
        </motion.a>

        <motion.div {...f(0.5)}
          className="flex flex-col justify-between gap-6 border-t border-fg p-4 md:col-span-6 md:border-x md:border-t-0 md:p-6">
          <span className="label text-muted">Statement</span>
          <p className="max-w-2xl text-[clamp(1.375rem,2.2vw,1.875rem)] font-medium leading-[1.15] tracking-[-0.02em]">
            Software engineer building full-stack apps, with AI where it actually helps.
          </p>
        </motion.div>

        <motion.div {...f(0.55)} className="flex flex-col gap-2 border-t border-fg p-4 md:col-span-3 md:border-t-0 md:p-6">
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

      {/* Spec strip */}
      <dl className="border-t border-fg">
        <div className="mx-auto grid max-w-page grid-cols-2 md:grid-cols-4">
          {[
            { k: 'Based in', v: profile.location },
            { k: 'Origin', v: profile.hometown },
            { k: 'Languages', v: 'EN · 日本語' },
            { k: 'Studying', v: 'SWE · SJSU ’28' },
          ].map(({ k, v }, i) => (
            <div key={k} className={`border-fg p-4 md:p-6 ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t md:border-t-0' : ''} ${i === 2 ? 'md:border-l' : ''}`}>
              <dt className="label text-muted">{k}</dt>
              <dd className="mt-2 font-semibold uppercase tracking-[-0.01em] md:text-lg">{v}</dd>
            </div>
          ))}
        </div>
      </dl>
    </section>
  )
}
