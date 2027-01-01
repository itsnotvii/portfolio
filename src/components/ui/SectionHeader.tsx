import type { ReactNode } from 'react'
import Reveal from './Reveal'

/** Numbered eyebrow plus a heading, with an optional element on the right. */
export default function SectionHeader({
  index,
  label,
  title,
  aside,
}: {
  index: string
  label: string
  title: ReactNode
  aside?: ReactNode
}) {
  return (
    <Reveal className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow mb-4">
          <span className="text-fg">{index}</span> <span className="mx-1.5 text-faint/50">/</span> {label}
        </p>
        <h2 className="text-4xl font-semibold tracking-[-0.03em] text-fg md:text-5xl">{title}</h2>
      </div>
      {aside}
    </Reveal>
  )
}

/** The serif italic accent used for one word in each heading. */
export function Em({ children }: { children: ReactNode }) {
  return <em className="text-chrome pr-[0.08em] font-serif font-normal italic tracking-normal">{children}</em>
}
