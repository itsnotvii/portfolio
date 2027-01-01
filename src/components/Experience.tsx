import { experience } from '../data/site'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-page px-4 py-20 md:px-6 md:py-28">
      <SectionHeader index="02" label="Experience" title="Where I’ve worked"
        meta={`${String(experience.length).padStart(2, '0')} positions`} />

      {/* Column headings */}
      <div className="label hidden grid-cols-12 gap-6 border-b-2 border-fg pb-2 text-muted md:grid">
        <span className="col-span-2">Period</span>
        <span className="col-span-7">Role / Organization</span>
        <span className="col-span-3 text-right">Location</span>
      </div>

      <ol>
        {experience.map((job, i) => (
          <li key={`${job.org}-${job.start}`} className="border-b-2 border-fg">
            <Reveal delay={i * 0.06} className="grid gap-3 py-6 md:grid-cols-12 md:gap-6 md:py-8">
              <div className="label flex items-center gap-3 md:col-span-2 md:flex-col md:items-start">
                <span>{job.start} — {job.end}</span>
                {job.end === 'Present' && (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 animate-pulse-dot bg-emerald-500" /> Current
                  </span>
                )}
              </div>

              <div className="md:col-span-7">
                <h3 className={`display ${job.highlight ? 'text-[clamp(2.25rem,4.5vw,4rem)]' : 'text-[clamp(1.5rem,2.4vw,2rem)]'}`}>
                  {job.orgShort ?? job.org}
                </h3>
                <p className="mt-3 font-semibold uppercase tracking-[-0.01em]">
                  {job.title}
                  {job.orgShort && <span className="font-normal normal-case text-muted"> · {job.org}</span>}
                </p>
                <ul className={`mt-4 flex flex-col gap-2 border-l-2 pl-4 ${job.highlight ? 'border-accent' : 'border-fg'}`}>
                  {job.bullets.map((b) => (
                    <li key={b} className="max-w-2xl text-[15px] leading-snug text-muted">{b}</li>
                  ))}
                </ul>
              </div>

              <p className="label md:col-span-3 md:text-right">{job.location}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
