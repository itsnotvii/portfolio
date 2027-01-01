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
  const [featured, ...rest] = projects

  return (
    <section id="work" className="mx-auto max-w-page px-4 py-20 md:px-6 md:py-28">
      <SectionHeader index="01" label="Selected work" title="Things I’ve built"
        meta={`${pad(projects.length)} entries · team & solo`} />

      <div className="flex flex-col gap-6 md:gap-8">
        {featured && (
          <Reveal>
            <FeaturedCard project={featured} />
          </Reveal>
        )}
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {rest.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.08} className="h-full">
              <ProjectCard project={project} n={i + 2} />
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-6 md:mt-8">
        <a href={githubRepos} target="_blank" rel="noreferrer"
          className="group flex items-center justify-between border-2 border-fg px-4 py-5 transition-colors hover:bg-fg hover:text-bg md:px-6">
          <span className="text-xl font-extrabold uppercase tracking-[-0.03em] md:text-3xl">More projects on GitHub</span>
          <span aria-hidden="true" className="text-3xl transition-transform group-hover:translate-x-2 md:text-4xl">→</span>
        </a>
      </Reveal>
    </section>
  )
}

/* ---------- Cards ---------- */

function FeaturedCard({ project }: { project: Project }) {
  return (
    <article className="grid border-2 border-fg lg:grid-cols-[1.2fr_1fr]">
      <div className="flex flex-col gap-6 p-5 md:p-8">
        <Head project={project} n={1} featured />
        <p className="max-w-2xl text-lg leading-snug">{project.description}</p>
        <Bullets items={project.bullets} />
        <div className="mt-auto flex flex-col gap-5">
          <Specs project={project} />
          <Links project={project} />
        </div>
      </div>

      <div className="relative border-t-2 border-fg bg-accent text-black lg:border-l-2 lg:border-t-0">
        {project.pipeline ? (
          <Pipeline steps={project.pipeline} />
        ) : project.image ? (
          <Screenshot project={project} n={1} />
        ) : null}
      </div>
    </article>
  )
}

function ProjectCard({ project, n }: { project: Project; n: number }) {
  return (
    <article className="flex h-full flex-col border-2 border-fg">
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

function Head({ project, n, featured }: { project: Project; n: number; featured?: boolean }) {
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
      <h3 className={`display ${featured ? 'text-[clamp(2.5rem,5.5vw,5rem)]' : 'text-[clamp(2rem,3.4vw,3rem)]'}`}>
        {project.title}
      </h3>
    </header>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2 border-l-2 border-fg pl-4">
      {items.map((b) => (
        <li key={b} className="text-[15px] leading-snug text-muted">{b}</li>
      ))}
    </ul>
  )
}

function Specs({ project }: { project: Project }) {
  return (
    <dl className="grid grid-cols-[6.5rem_1fr] border-t-2 border-fg text-sm">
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
    <figure className="group border-b-2 border-fg">
      <div className="overflow-hidden">
        {href ? <a href={href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">{img}</a> : img}
      </div>
      <figcaption className="label flex justify-between gap-4 border-t-2 border-fg px-3 py-2">
        <span>Fig. {pad(n)}</span>
        <span className="truncate text-muted">{host}</span>
      </figcaption>
    </figure>
  )
}

/** How a face becomes an unlocked door, lit up one stage at a time. */
function Pipeline({ steps }: { steps: string[] }) {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(reduce ? steps.length - 1 : 0)

  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setActive((a) => (a + 1) % (steps.length + 2)), 700)
    return () => clearInterval(id)
  }, [reduce, steps.length])

  return (
    <div className="flex h-full flex-col p-5 md:p-8">
      <div className="label flex justify-between border-b-2 border-black pb-2">
        <span>System diagram</span>
        <span>Stage {pad(Math.min(active, steps.length - 1) + 1)}/{pad(steps.length)}</span>
      </div>
      <ol className="my-auto flex flex-col py-6">
        {steps.map((step, i) => {
          const lit = i <= active
          const last = i === steps.length - 1
          return (
            <li key={step} className="flex flex-col">
              <div className={`flex items-center border-2 border-black transition-colors duration-200 ${
                lit ? (last ? 'bg-emerald-500 text-black' : 'bg-black text-accent') : 'bg-transparent'
              }`}>
                <span className="label w-12 shrink-0 border-r-2 border-black py-2.5 text-center">{pad(i + 1)}</span>
                <span className="px-3 font-bold uppercase tracking-[-0.01em]">{step}</span>
                {last && <span className="label ml-auto px-3">{lit ? 'Unlocked' : 'Locked'}</span>}
              </div>
              {!last && <span aria-hidden="true" className="ml-6 h-3 w-[2px] bg-black" />}
            </li>
          )
        })}
      </ol>
      <p className="label border-t-2 border-black pt-2">Walk up → get recognized → door unlocks</p>
    </div>
  )
}
