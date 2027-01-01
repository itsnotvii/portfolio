import type { ReactNode } from 'react'
import { Clock, GraduationCap, Languages, Layers, MapPin } from 'lucide-react'
import { education, profile, skills } from '../data/site'
import { useLocalTime } from '../hooks/useLocalTime'
import Reveal from './ui/Reveal'
import Spotlight from './ui/Spotlight'
import SectionHeader, { Em } from './ui/SectionHeader'

export default function About() {
  const time = useLocalTime(profile.timeZone)

  return (
    <section id="about" className="mx-auto max-w-page px-6 py-24 md:py-28">
      <SectionHeader index="03" label="About" title={<>A bit <Em>about me</Em></>} />

      <div className="grid gap-4 md:grid-cols-6">
        {/* Photo */}
        <Reveal className="md:col-span-2 md:row-span-2">
          <div className="card group relative h-full min-h-[380px] overflow-hidden">
            <img src={profile.photo} alt={profile.name}
              className="absolute inset-0 h-full w-full object-cover grayscale contrast-[1.08] transition duration-700 group-hover:grayscale-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
              <div>
                <p className="font-medium">{profile.name}</p>
                <p className="text-sm text-white/75">{profile.role}</p>
              </div>
              <span className="font-mono text-xs text-white/80" lang="ja">神戸 → San Jose</span>
            </div>
          </div>
        </Reveal>

        {/* Bio */}
        <Reveal delay={0.05} className="md:col-span-4">
          <Spotlight className="h-full p-7 md:p-9">
            <div className="flex max-w-2xl flex-col gap-4 text-[15px] leading-relaxed text-muted md:text-base">
              <p>
                Born and raised in <span className="text-fg">Kobe, Japan</span>, I got into electronics and computers
                early. I moved to the United States in 2015, and today I study Software Engineering at San José State.
              </p>
              <p>
                I build <span className="text-fg">full-stack web apps</span> and like adding AI where it actually helps,
                from a digit classifier that runs entirely in the browser to an inventory system that forecasts demand.
                As a software engineer with SJSU’s Software and Computer Engineering Society (SCE), I built the frontend
                for the facial recognition system that now unlocks our office door.
              </p>
              <p>
                I’m graduating in May 2028 and looking for a{' '}
                <span className="text-fg">software engineering internship for summer 2027</span>.
              </p>
            </div>
          </Spotlight>
        </Reveal>

        {/* Location */}
        <Reveal delay={0.1} className="md:col-span-2">
          <Tile icon={<MapPin className="h-4 w-4" />} label="Location">
            <p className="text-lg font-medium text-fg">{profile.location}</p>
            <p className="mt-1 text-sm text-muted">Originally from {profile.hometown}</p>
            <p className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-faint">
              <Clock className="h-3.5 w-3.5" /> {time} PT
            </p>
          </Tile>
        </Reveal>

        {/* Languages */}
        <Reveal delay={0.15} className="md:col-span-2">
          <Tile icon={<Languages className="h-4 w-4" />} label="Languages">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-lg font-medium text-fg">English</p>
                <p className="text-sm text-muted">Fluent</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-medium text-fg" lang="ja">日本語</p>
                <p className="text-sm text-muted">Fluent</p>
              </div>
            </div>
            <p className="mt-5 font-mono text-xs text-faint">Bilingual EN / JP</p>
          </Tile>
        </Reveal>

        {/* Education */}
        <Reveal delay={0.1} className="md:col-span-2">
          <Tile icon={<GraduationCap className="h-4 w-4" />} label="Education">
            <p className="text-lg font-medium text-fg">{education.school}</p>
            <p className="mt-1 text-sm text-muted">{education.degree} · {education.graduation}</p>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {education.coursework.map((c) => (
                <li key={c} className="chip">{c}</li>
              ))}
            </ul>
          </Tile>
        </Reveal>

        {/* Stack */}
        <Reveal delay={0.15} className="md:col-span-4">
          <Tile icon={<Layers className="h-4 w-4" />} label="Toolbox">
            <div className="grid gap-5 sm:grid-cols-3">
              {skills.map(({ group, items }) => (
                <div key={group}>
                  <p className="mb-2.5 text-sm font-medium text-fg">{group}</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {items.map((s) => (
                      <li key={s} className="chip">{s}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Tile>
        </Reveal>
      </div>
    </section>
  )
}

function Tile({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <Spotlight className="flex h-full flex-col p-6 md:p-7">
      <p className="eyebrow mb-5 flex items-center gap-2">
        <span className="text-accent">{icon}</span> {label}
      </p>
      <div className="flex flex-1 flex-col">{children}</div>
    </Spotlight>
  )
}
