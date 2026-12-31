import { experience } from '../data/site'
import Reveal from './ui/Reveal'
import SectionHeader, { Em } from './ui/SectionHeader'

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-page px-6 py-24 md:py-28">
      <SectionHeader index="02" label="Experience" title={<>Where I’ve <Em>worked</Em></>} />

      <ol className="border-t border-line">
        {experience.map((job, i) => (
          <li key={`${job.org}-${job.start}`} className="border-b border-line">
            <Reveal delay={i * 0.06} className="grid gap-3 py-8 md:grid-cols-[200px_1fr] md:gap-10 md:py-10">
              <div className="flex items-center gap-3 md:block">
                <p className="font-mono text-xs text-faint">
                  {job.start} — {job.end}
                </p>
                {job.end === 'Present' && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-muted md:mt-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Current
                  </span>
                )}
              </div>

              <div>
                <h3 className={`font-semibold tracking-[-0.02em] text-fg ${job.highlight ? 'text-2xl' : 'text-lg'}`}>
                  {job.title}
                  <span className="text-faint"> · </span>
                  <span className={job.highlight ? 'text-accent' : 'text-muted'}>{job.orgShort ?? job.org}</span>
                </h3>
                <p className="mt-1 text-sm text-faint">
                  {job.orgShort ? `${job.org} · ` : ''}{job.location}
                </p>
                <ul className={`mt-4 flex flex-col gap-2 ${job.highlight ? 'max-w-2xl' : 'max-w-xl'}`}>
                  {job.bullets.map((b) => (
                    <li key={b} className={`leading-relaxed text-muted ${job.highlight ? 'text-[15px]' : 'text-sm'}`}>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
