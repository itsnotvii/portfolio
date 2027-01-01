import type { ReactNode } from 'react'
import Reveal from './Reveal'

/** Huge condensed section number beside an uppercase headline, ruled off below. */
export default function SectionHeader({
  index,
  label,
  title,
  meta,
}: {
  index: string
  label: string
  title: ReactNode
  meta?: ReactNode
}) {
  return (
    <Reveal className="mb-10 grid border-b border-fg pb-6 md:mb-14 md:grid-cols-12 md:gap-6">
      <p aria-hidden="true"
        className="display condensed text-[clamp(3.5rem,8vw,7rem)] font-semibold leading-[0.8] text-muted tracking-[-0.02em] md:col-span-3">
        {index}
      </p>
      <div className="mt-6 flex flex-col justify-between gap-6 md:col-span-9 md:mt-0">
        <div className="label flex flex-wrap justify-between gap-2">
          <span><span className="text-accent">■</span> {index} / {label}</span>
          {meta && <span className="text-muted">{meta}</span>}
        </div>
        <h2 className="display text-[clamp(2.25rem,4.8vw,4.25rem)]">{title}</h2>
      </div>
    </Reveal>
  )
}
