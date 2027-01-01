import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import type { Project } from '../types'
import projectsData from '../data/projects.json'
import { githubRepos } from '../data/site'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

const projects = projectsData as Project[]
const pad = (n: number) => String(n).padStart(2, '0')

export default function Projects() {
  // Projects with a system diagram get a full-width card; the rest share a two-column grid.
  const wide = projects.filter((p) => p.pipeline)
  const grid = projects.filter((p) => !p.pipeline)
  const n = (p: Project) => projects.indexOf(p) + 1

  return (
    <section id="work" className="mx-auto max-w-page px-4 py-20 md:px-6 md:py-28">
      <SectionHeader index="01" label="Selected work" title="Things I’ve built"
        meta={`${pad(projects.length)} entries · team & solo`} />

      <div className="flex flex-col gap-6 md:gap-8">
        {wide.map((project, i) => (
          <Reveal key={project.id}>
            <WideCard project={project} n={n(project)} featured={n(project) === 1} flip={i % 2 === 1} />
          </Reveal>
        ))}
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {grid.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.08} className="h-full">
              <ProjectCard project={project} n={n(project)} />
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-6 md:mt-8">
        <a href={githubRepos} target="_blank" rel="noreferrer"
          className="group flex items-center justify-between border border-fg px-4 py-5 transition-colors hover:bg-fg hover:text-bg md:px-6">
          <span className="text-lg font-bold uppercase tracking-[-0.02em] md:text-2xl">More projects on GitHub</span>
          <span aria-hidden="true" className="text-2xl transition-transform group-hover:translate-x-2">→</span>
        </a>
      </Reveal>
    </section>
  )
}

/* ---------- Cards ---------- */

/** Full-width card: write-up on one side, system diagram on the other (sides alternate). */
function WideCard({ project, n, featured, flip }: { project: Project; n: number; featured?: boolean; flip?: boolean }) {
  return (
    <article className={`grid border border-fg ${flip ? 'lg:grid-cols-[1fr_1.2fr]' : 'lg:grid-cols-[1.2fr_1fr]'}`}>
      <div className={`flex flex-col gap-6 p-5 md:p-8 ${flip ? 'lg:order-2' : ''}`}>
        <Head project={project} n={n} featured={featured} large />
        <p className="max-w-2xl text-lg leading-snug">{project.description}</p>
        <Bullets items={project.bullets} />
        <div className="mt-auto flex flex-col gap-5">
          <Specs project={project} />
          <Links project={project} />
        </div>
      </div>

      <div className={`relative border-t border-fg bg-fg/[0.03] lg:border-t-0 ${flip ? 'lg:order-1 lg:border-r' : 'lg:border-l'}`}>
        {project.pipeline && <Pipeline project={project} steps={project.pipeline} />}
      </div>
    </article>
  )
}

function ProjectCard({ project, n }: { project: Project; n: number }) {
  return (
    <article className="flex h-full flex-col border border-fg">
      {project.image && <Screenshot project={project} n={n} />}
      <div className="flex flex-1 flex-col gap-5 p-5 md:p-6">
        <Head project={project} n={n} />
        <p className="leading-snug">{project.description}</p>
        <Bullets items={project.bullets} />
        <div className="mt-auto flex flex-col gap-5">
          <Specs project={project} />
          <Links project={project} />
        </div>
      </div>
    </article>
  )
}

/* ---------- Pieces ---------- */

function Head({ project, n, featured, large }: { project: Project; n: number; featured?: boolean; large?: boolean }) {
  return (
    <header className="flex flex-col gap-4">
      <div className="label flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="bg-fg px-1.5 py-0.5 text-bg">P—{pad(n)}</span>
        {featured && <span className="bg-accent px-1.5 py-0.5 text-black">Featured</span>}
        {project.context && <span className="text-muted">{project.context}</span>}
        {project.status && (
          <span className="ml-auto inline-flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse-dot bg-emerald-500" />
            {project.status}
          </span>
        )}
      </div>
      <h3 className={`display ${large ? 'text-[clamp(2rem,3.8vw,3.5rem)]' : 'text-[clamp(1.75rem,2.6vw,2.25rem)]'}`}>
        {project.title}
      </h3>
    </header>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2 border-l border-fg pl-4">
      {items.map((b) => (
        <li key={b} className="text-[15px] leading-snug text-muted">{b}</li>
      ))}
    </ul>
  )
}

function Specs({ project }: { project: Project }) {
  return (
    <dl className="grid grid-cols-[6.5rem_1fr] border-t border-fg text-sm">
      {project.role && (
        <>
          <dt className="label border-b border-fg py-2.5 text-muted">Role</dt>
          <dd className="border-b border-fg py-2.5 font-medium">{project.role}</dd>
        </>
      )}
      <dt className="label border-b border-fg py-2.5 text-muted">Stack</dt>
      <dd className="border-b border-fg py-2">
        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t.name} className="tag">
              <img src={t.icon} alt="" loading="lazy" className="h-3 w-3 object-contain" />
              {t.name}
            </li>
          ))}
        </ul>
      </dd>
    </dl>
  )
}

function Links({ project }: { project: Project }) {
  if (!project.live && !project.github) return null
  return (
    <div className="grid grid-cols-2 gap-2">
      {project.live && (
        <a href={project.live} target="_blank" rel="noreferrer" className="btn-solid">
          Live demo <span aria-hidden="true">↗</span>
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noreferrer" className="btn-outline">
          Source <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  )
}

/** Full-color screenshot in a ruled frame with a figure caption. */
function Screenshot({ project, n }: { project: Project; n: number }) {
  const host = project.live ? new URL(project.live).host : project.title
  const href = project.live ?? project.github
  const img = (
    <img src={project.image} alt={`${project.title} screenshot`} loading="lazy"
      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]" />
  )
  return (
    <figure className="group border-b border-fg">
      <div className="overflow-hidden">
        {href ? <a href={href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">{img}</a> : img}
      </div>
      <figcaption className="label flex justify-between gap-4 border-t border-fg px-3 py-2">
        <span>Fig. {pad(n)}</span>
        <span className="truncate text-muted">{host}</span>
      </figcaption>
    </figure>
  )
}

/** How a request moves through the system, lit up one stage at a time. */
function Pipeline({ project, steps }: { project: Project; steps: string[] }) {
  const [before, after] = project.pipelineStates ?? ['Waiting', 'Done']
  const reduce = useReducedMotion()
  const [active, setActive] = useState(reduce ? steps.length - 1 : 0)

  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setActive((a) => (a + 1) % (steps.length + 2)), 700)
    return () => clearInterval(id)
  }, [reduce, steps.length])

  return (
    <div className="flex h-full flex-col p-5 md:p-8">
      <div className="label flex justify-between border-b border-fg pb-2 text-muted">
        <span>System diagram</span>
        <span>Stage {pad(Math.min(active, steps.length - 1) + 1)}/{pad(steps.length)}</span>
      </div>
      <ol className="my-auto flex flex-col py-6">
        {steps.map((step, i) => {
          const lit = i <= active
          const last = i === steps.length - 1
          return (
            <li key={step} className="flex flex-col">
              <div className={`flex items-center border transition-colors duration-200 ${
                lit ? (last ? 'border-emerald-500 bg-emerald-500 text-black' : 'border-fg text-fg') : 'border-fg/25 text-faint'
              }`}>
                <span className="label w-12 shrink-0 border-r border-current py-2.5 text-center opacity-70">{pad(i + 1)}</span>
                <span className="px-3 text-sm font-semibold uppercase">{step}</span>
                {last && <span className="label ml-auto px-3">{lit ? after : before}</span>}
              </div>
              {!last && <span aria-hidden="true" className="ml-6 h-3 w-px bg-fg" />}
            </li>
          )
        })}
      </ol>
      {project.pipelineCaption && (
        <p className="label border-t border-fg pt-2 text-muted">{project.pipelineCaption}</p>
      )}
    </div>
  )
}
