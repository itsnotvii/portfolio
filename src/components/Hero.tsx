import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useXray } from '../hooks/useXray'
import { useLocalTime } from '../hooks/useLocalTime'
import { heroPhoto as SKYLINE, profile, socials } from '../data/site'

const ease = [0.7, 0, 0.2, 1] as const

// Text slides up from behind a mask, like a printing press stamping it in.
const rise = (delay: number) => ({
  initial: { y: '105%' },
  animate: { y: '0%' },
  transition: { duration: 0.9, delay, ease },
})
const fade = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6, delay },
})
const still = { initial: false as const }


export default function Hero() {
  const time = useLocalTime(profile.timeZone)
  const reduce = useReducedMotion()
  const r = (d: number) => (reduce ? still : rise(d))
  const f = (d: number) => (reduce ? still : fade(d))
  const nameRef = useRef<HTMLHeadingElement>(null)
  const words = profile.name.split(' ')
  useXray(nameRef, !reduce)

  return (
    <section id="home">
      {/* Full-screen skyline with the name laid over it, edge to edge */}
      <div className="relative flex h-[100svh] min-h-[560px] flex-col overflow-hidden bg-black text-white [container-type:inline-size]">
        <motion.img
          initial={reduce ? false : { scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.2, 0, 0, 1] }}
          src={SKYLINE.src}
          srcSet={SKYLINE.srcSet}
          sizes="100vw"
          alt="San Francisco at dusk from Twin Peaks: Market Street lit up, running toward downtown and Salesforce Tower"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[50%_5%]"
        />
        {/* Shade the sky and the bottom edge so white type stays readable */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/0 via-30% to-black/75" />

        <div className="relative pt-12">
          <motion.div {...f(0.2)} className="border-b border-white/40">
           <div className="label mx-auto grid max-w-page grid-cols-2 gap-y-1 px-4 py-3 md:grid-cols-4 md:px-6">
            <span>Portfolio — Vol. 2027</span>
            <span className="text-right md:text-left">{profile.role}</span>
            <span className="hidden md:block">37.77°N, 122.42°W</span>
            <span className="hidden text-right md:block">SF Bay Area {time}</span>
           </div>
          </motion.div>

        </div>

        {/* Name, at the bottom so the skyline above stays clear */}
        <div className="relative mt-auto">
          {/* Two stacked lines, as wide as the screen; capped by height so the skyline always shows */}
          <h1 ref={nameRef} aria-label={profile.name}
            className="xray display relative whitespace-nowrap text-[length:min(20.55cqw,38svh)] font-extrabold leading-[0.82] tracking-[-0.055em]">
            {/* Solid copy; the x-ray lens masks a hole in it… */}
            <span aria-hidden="true" className="xray-solid block px-[0.6cqw] pb-[1cqw]">
              {words.map((word, i) => (
                <span key={word} className="block overflow-hidden pb-[0.03em]">
                  <motion.span {...r(0.3 + i * 0.12)} className="block">{word}</motion.span>
                </span>
              ))}
            </span>
            {/* …revealing this hollow outline copy, stacked exactly on top */}
            <span aria-hidden="true" className="xray-outline absolute inset-0 block px-[0.6cqw] pb-[1cqw]">
              {words.map((word, i) => (
                <span key={word} className="block overflow-hidden pb-[0.03em]">
                  <motion.span {...r(0.3 + i * 0.12)} className="block">{word}</motion.span>
                </span>
              ))}
            </span>
          </h1>
        </div>

        {/* Bottom bar */}
        <motion.div {...f(0.8)} className="relative border-t border-white/40">
          <div className="label mx-auto grid max-w-page grid-cols-2 items-center gap-4 px-4 py-4 md:grid-cols-3 md:px-6">
            <a href="#contact" className="group inline-flex items-center gap-2 hover:text-accent">
              <span className="h-2 w-2 shrink-0 animate-pulse-dot bg-emerald-500" />
              {profile.status}
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <span className="hidden text-center text-white/70 md:block">
              Photo:{' '}
              <a href={SKYLINE.source} target="_blank" rel="noreferrer" className="hover:text-white hover:underline">{SKYLINE.author}</a>
              {' / '}
              <a href={SKYLINE.licenseUrl} target="_blank" rel="noreferrer" className="hover:text-white hover:underline">{SKYLINE.license}</a>
            </span>
            <a href="#intro" className="justify-self-end hover:text-accent">Scroll ↓</a>
          </div>
        </motion.div>
      </div>

      {/* Intro row */}
      <div id="intro" className="scroll-mt-12 border-b border-fg">
        <div className="mx-auto grid max-w-page md:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 p-4 md:col-span-8 md:border-r md:border-fg md:p-6">
            <span className="label text-muted">Statement</span>
            <p className="max-w-3xl text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.12] tracking-[-0.02em]">
              Software engineer building full-stack apps, with AI where it actually helps.
            </p>
          </div>
          <div className="flex flex-col gap-2 border-t border-fg p-4 md:col-span-4 md:border-t-0 md:p-6">
            <a href="#work" className="btn-solid">View work <span aria-hidden="true">↓</span></a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-outline">Resume <span aria-hidden="true">↗</span></a>
            <div className="grid grid-cols-2 gap-2">
              {[socials.github, socials.linkedin].map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="btn-outline">
                  {label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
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
      </div>
    </section>
  )
}
