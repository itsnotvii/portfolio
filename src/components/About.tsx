import type { ReactNode } from 'react'
import { education, profile, skills } from '../data/site'
import { useLocalTime } from '../hooks/useLocalTime'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

export default function About() {
  const time = useLocalTime(profile.timeZone)

  return (
    <section id="about" className="mx-auto max-w-page px-4 py-20 md:px-6 md:py-28">
      <SectionHeader index="03" label="About" title="About me" meta="神戸 → SF Bay Area" />

      <Reveal>
        <div className="ruled md:grid-cols-12">
          {/* Photo */}
          <figure className="md:col-span-4 md:row-span-2">
            <img src={profile.photo} alt={profile.name} className="aspect-[5/6] h-full w-full object-cover" />
          </figure>

          {/* Bio */}
          <div className="flex flex-col gap-6 p-5 md:col-span-8 md:p-8">
            <Label n="A">Biography</Label>
            <p className="text-[clamp(1.375rem,2.2vw,1.875rem)] font-medium leading-[1.15] tracking-[-0.02em]">
              Born and raised in Kobe, Japan. Moved to the United States in 2015. Now studying Software Engineering at
              San José State.
            </p>
            <div className="grid gap-5 text-[15px] leading-snug text-muted md:grid-cols-2">
              <p>
                I build <span className="text-fg">full-stack web apps</span> and like adding AI where it actually helps,
                from a digit classifier that runs entirely in the browser to an inventory system that forecasts demand.
                As a software engineer with SJSU’s Software and Computer Engineering Society (SCE), I built the frontend
                for the facial recognition system that now unlocks our office door.
              </p>
              <p>
                I’m graduating in May 2028 and looking for a{' '}
                <span className="font-medium text-fg underline decoration-accent decoration-2 underline-offset-4">software engineering internship for summer 2027</span>.
                I got into electronics and computers early, back in Kobe.
              </p>
            </div>
          </div>

          {/* Location */}
          <Cell n="B" label="Location" className="md:col-span-4">
            <p className="display text-2xl">{profile.location}</p>
            <p className="mt-2 text-sm text-muted">Originally from {profile.hometown}</p>
            <p className="label mt-auto pt-6">Local time — {time} PT</p>
          </Cell>

          {/* Languages */}
          <Cell n="C" label="Languages" className="md:col-span-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="display text-2xl">EN</p>
                <p className="mt-2 text-sm text-muted">English · Fluent</p>
              </div>
              <div>
                <p className="display text-2xl" lang="ja">日本語</p>
                <p className="mt-2 text-sm text-muted">Japanese · Fluent</p>
              </div>
            </div>
            <p className="label mt-auto pt-6">Bilingual EN / JP</p>
          </Cell>

          {/* Education */}
          <Cell n="D" label="Education" className="md:col-span-5">
            <p className="display text-2xl">SJSU</p>
            <p className="mt-2 text-sm text-muted">{education.school} · {education.degree} · {education.graduation}</p>
            <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
              {education.coursework.map((c) => (
                <li key={c} className="tag">{c}</li>
              ))}
            </ul>
          </Cell>

          {/* Toolbox */}
          <Cell n="E" label="Toolbox" className="md:col-span-7">
            <dl className="grid grid-cols-[6.5rem_1fr] border-t border-fg">
              {skills.map(({ group, items }) => (
                <div key={group} className="contents">
                  <dt className="label border-b border-fg py-2.5 text-muted">{group}</dt>
                  <dd className="border-b border-fg py-2 text-sm font-medium">{items.join(' / ')}</dd>
                </div>
              ))}
            </dl>
          </Cell>
        </div>
      </Reveal>
    </section>
  )
}

function Label({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p className="label flex justify-between text-muted">
      <span>{children}</span>
      <span>{n}</span>
    </p>
  )
}

function Cell({ n, label, className = '', children }: { n: string; label: string; className?: string; children: ReactNode }) {
  return (
    <div className={`flex flex-col gap-5 p-5 md:p-6 ${className}`}>
      <Label n={n}>{label}</Label>
      <div className="flex flex-1 flex-col">{children}</div>
    </div>
  )
}
