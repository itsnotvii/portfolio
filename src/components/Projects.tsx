import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, LockOpen } from 'lucide-react'
import type { Project } from '../types'
import projectsData from '../data/projects.json'
import { githubRepos } from '../data/site'
import Reveal from './ui/Reveal'
import Spotlight from './ui/Spotlight'
import SectionHeader, { Em } from './ui/SectionHeader'
import { GitHubIcon } from './ui/BrandIcons'

const projects = projectsData as Project[]

export default function Projects() {
  const [featured, ...rest] = projects

  return (
    <section id="work" className="mx-auto max-w-page px-6 py-24 md:py-28">
      <SectionHeader
        index="01"
        label="Selected work"
        title={<>Things I’ve <Em>built</Em></>}
        aside={
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            A mix of team and solo projects, from hardware-backed AI to full-stack web apps.
          </p>
        }
      />

      <div className="flex flex-col gap-5">
        {featured && (
          <Reveal>
            <FeaturedCard project={featured} />
          </Reveal>
        )}
        <div className="grid gap-5 md:grid-cols-2">
          {rest.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.08} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-10 flex justify-center md:justify-end">
        <a href={githubRepos} target="_blank" rel="noreferrer"
          className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
          <GitHubIcon className="h-4 w-4" />
          <span className="border-b border-line pb-0.5 transition-colors group-hover:border-fg">More projects on GitHub</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </Reveal>
    </section>
  )
}

/* ---------- Cards ---------- */

function FeaturedCard({ project }: { project: Project }) {
  return (
    <Spotlight className="group grid lg:grid-cols-[1.05fr_1fr]">
      <div className="flex flex-col gap-6 p-7 md:p-10">
        <Meta project={project} featured />
        <div>
          <h3 className="text-3xl font-semibold tracking-[-0.03em] text-fg md:text-4xl">{project.title}</h3>
          {project.role && <p className="mt-2 font-mono text-xs text-faint">{project.role}</p>}
        </div>
        <p className="leading-relaxed text-muted">{project.description}</p>
        <Bullets items={project.bullets} />
        <div className="mt-auto flex flex-col gap-5 pt-2">
          <TechList project={project} />
          <Links project={project} />
        </div>
      </div>

      <div className="relative min-h-[360px] border-t border-fg/[0.06] bg-fg/[0.02] lg:border-l lg:border-t-0">
        <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-70" />
        {project.pipeline ? (
          <Pipeline steps={project.pipeline} />
        ) : project.image ? (
          <Screenshot project={project} className="absolute inset-6 md:inset-10" />
        ) : null}
      </div>
    </Spotlight>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Spotlight className="group flex h-full flex-col">
      {project.image && (
        <div className="relative border-b border-fg/[0.06] bg-fg/[0.02] px-6 pt-6 md:px-8 md:pt-8">
          <Screenshot project={project} className="rounded-b-none border-b-0" clip />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-5 p-7 md:p-8">
        <Meta project={project} />
        <div>
          <h3 className="text-2xl font-semibold tracking-[-0.02em] text-fg">{project.title}</h3>
          {project.role && <p className="mt-1.5 font-mono text-xs text-faint">{project.role}</p>}
        </div>
        <p className="text-sm leading-relaxed text-muted">{project.description}</p>
        <Bullets items={project.bullets} small />
        <div className="mt-auto flex flex-col gap-5 pt-2">
          <TechList project={project} />
          <Links project={project} />
        </div>
      </div>
    </Spotlight>
  )
}

/* ---------- Pieces ---------- */

function Meta({ project, featured }: { project: Project; featured?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {featured && (
        <span className="rounded-full bg-fg px-2.5 py-1 font-mono text-[11px] font-medium text-bg">Featured</span>
      )}
      {project.context && <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{project.context}</span>}
      {project.status && (
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[11px] text-muted">
          <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-fg" />
          {project.status}
        </span>
      )}
    </div>
  )
}

function Bullets({ items, small }: { items: string[]; small?: boolean }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((b) => (
        <li key={b} className={`flex gap-3 leading-relaxed text-muted ${small ? 'text-[13px]' : 'text-sm'}`}>
          <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-fg/50" />
          {b}
        </li>
      ))}
    </ul>
  )
}

function TechList({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {project.tech.map((t) => (
        <li key={t.name} className="chip">
          <img src={t.icon} alt="" loading="lazy" className="h-3 w-3 object-contain grayscale transition duration-500 group-hover:grayscale-0" />
          {t.name}
        </li>
      ))}
    </ul>
  )
}

function Links({ project }: { project: Project }) {
  if (!project.live && !project.github) return null
  return (
    <div className="flex flex-wrap gap-2 border-t border-fg/[0.07] pt-5">
      {project.live && (
        <a href={project.live} target="_blank" rel="noreferrer" className="btn-primary group !px-4 !py-2 !text-[13px]">
          Live demo
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2 !text-[13px]">
          <GitHubIcon className="h-3.5 w-3.5" />
          Source
        </a>
      )}
    </div>
  )
}

/** A screenshot inside a minimal browser window. */
function Screenshot({ project, className = '', clip }: { project: Project; className?: string; clip?: boolean }) {
  const host = project.live ? new URL(project.live).host : project.title
  const body = (
    <div className={`overflow-hidden rounded-xl border border-line bg-bg shadow-2xl shadow-black/20 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line bg-surface px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="ml-2 truncate font-mono text-[10px] text-faint">{host}</span>
      </div>
      <div className={clip ? 'aspect-[16/9] overflow-hidden' : 'h-[calc(100%-29px)] overflow-hidden'}>
        <img src={project.image} alt={`${project.title} screenshot`} loading="lazy"
          className="h-full w-full object-cover object-top grayscale transition duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0" />
      </div>
    </div>
  )
  const href = project.live ?? project.github
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" className="block">
      {body}
    </a>
  ) : body
}

/** Animated diagram of how a request flows through the system, step by step. */
function Pipeline({ steps }: { steps: string[] }) {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(reduce ? steps.length - 1 : 0)

  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setActive((a) => (a + 1) % (steps.length + 2)), 800)
    return () => clearInterval(id)
  }, [reduce, steps.length])

  return (
    <div className="relative flex h-full items-center justify-center p-8 md:p-10">
      <ol className="relative w-full max-w-[300px]">
        {/* connecting line, from the first node's center to the last one's */}
        <span aria-hidden="true" className="absolute bottom-[25px] left-[15px] top-[25px] w-px bg-line">
          <motion.span
            className="absolute inset-x-0 top-0 bg-accent"
            animate={{ height: `${(Math.min(active, steps.length - 1) / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </span>
        {steps.map((step, i) => {
          const lit = i <= active
          const last = i === steps.length - 1
          return (
            <li key={step} className="relative flex items-center gap-4 py-2.5">
              <span className={`relative z-10 flex h-[31px] w-[31px] shrink-0 items-center justify-center rounded-full border font-mono text-[11px] transition-all duration-500 ${
                lit
                  ? last ? 'border-fg bg-fg text-bg' : 'border-fg/50 bg-surface text-fg'
                  : 'border-line bg-surface text-faint'
              }`}>
                {last ? <LockOpen className="h-3.5 w-3.5" /> : String(i + 1).padStart(2, '0')}
              </span>
              <span className={`text-sm transition-colors duration-500 ${lit ? 'text-fg' : 'text-faint'} ${last && lit ? 'font-medium' : ''}`}>
                {step}
              </span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
