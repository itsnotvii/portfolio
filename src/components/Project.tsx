import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import type { Project } from '../types'
import projectsData from '../data/projects.json'

const projects: Project[] = projectsData as Project[]

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <p className="font-mono text-xs text-muted tracking-[0.25em] uppercase mb-3">Work</p>
      <h2 className="font-display font-bold text-4xl md:text-5xl text-text mb-16">Projects</h2>

      <div className="grid md:grid-cols-2 gap-px bg-border border border-border">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} featured={i === 0} />
        ))}
      </div>

      <div className="mt-10 flex justify-end">
        <a href="https://github.com/itsnotvii?tab=repositories" target="_blank" rel="noreferrer"
          className="group inline-flex items-center gap-3 font-mono text-sm text-dim hover:text-accent transition-colors duration-200">
          <span className="border-b border-border group-hover:border-accent pb-1 transition-colors duration-200">
            More projects on GitHub
          </span>
          <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </a>
      </div>
    </section>
  )
}

function ProjectCard({ project, index, featured }: { project: Project; index: number; featured: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const sideBySide = featured && !!project.image

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group relative bg-surface hover:bg-[#161616] transition-colors duration-300 ${
        featured ? 'md:col-span-2' : ''
      } ${sideBySide ? 'md:grid md:grid-cols-2' : 'flex flex-col'}`}
    >
      {/* Screenshot */}
      {project.image && (
        <a href={project.live ?? project.github} target="_blank" rel="noreferrer" tabIndex={-1}
          className={`block overflow-hidden bg-bg border-border ${
            sideBySide ? 'aspect-video md:aspect-auto md:h-full border-b md:border-b-0 md:border-r' : 'aspect-video border-b'
          }`}>
          <img src={project.image} alt={`${project.title} screenshot`} loading="lazy"
            className="w-full h-full object-cover object-top opacity-80 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-500" />
        </a>
      )}

      <div className={`flex flex-col gap-5 flex-1 ${featured ? 'p-8 md:p-10' : 'p-8'}`}>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-muted">0{index + 1}</span>
          {featured && (
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-accent border border-accent/40 px-2 py-0.5">
              Featured
            </span>
          )}
        </div>

        <h3 className={`font-display font-bold text-text group-hover:text-accent transition-colors duration-200 leading-tight ${
          featured ? 'text-3xl md:text-4xl' : 'text-2xl'
        }`}>
          {project.title}
        </h3>

        <p className="font-body text-dim text-sm leading-relaxed">
          {project.description}
        </p>

        <ul className="flex flex-col gap-2">
          {project.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-3 text-xs text-dim">
              <span className="text-muted shrink-0 mt-0.5">—</span>
              <span className="font-body leading-relaxed">{b}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mt-auto pt-2">
          {project.tech.map((t) => (
            <div key={t.name}
              className="flex items-center gap-1.5 font-mono text-[11px] text-dim px-2.5 py-1 border border-border">
              <img src={t.icon} alt="" className="w-3.5 h-3.5 object-contain" />
              {t.name}
            </div>
          ))}
        </div>

        {(project.live || project.github) && (
        <div className="flex gap-3 pt-4 border-t border-border">
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer"
              className="font-mono text-xs px-4 py-2 bg-accent text-bg font-medium hover:bg-text transition-colors duration-200">
              Live demo ↗
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer"
              className="font-mono text-xs px-4 py-2 border border-border text-dim hover:border-accent hover:text-accent transition-all duration-200">
              GitHub ↗
            </a>
          )}
        </div>
        )}
      </div>

      {/* Accent line on hover */}
      <div className="absolute bottom-0 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-500" />
    </motion.div>
  )
}
