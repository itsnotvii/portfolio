import type { MouseEvent, ReactNode } from 'react'

/** A card whose border area glows softly where the mouse is. */
export default function Spotlight({ children, className = '' }: { children: ReactNode; className?: string }) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`)
  }

  return (
    <div onMouseMove={onMove} className={`card spotlight overflow-hidden ${className}`}>
      {children}
    </div>
  )
}
