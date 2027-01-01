export interface TechItem {
  name: string
  icon: string
}

export interface Project {
  id: number
  title: string
  /** Short label shown above the title, e.g. "SJSU SCE · 2026" */
  context?: string
  /** Your part in a team project, e.g. "Frontend engineer" */
  role?: string
  /** A short status badge, e.g. "In daily use" */
  status?: string
  description: string
  bullets: string[]
  tech: TechItem[]
  github?: string
  live?: string
  image?: string
  /** Steps drawn as an animated pipeline when there is no screenshot */
  pipeline?: string[]
  /** Label on the last pipeline step before and after it lights up, e.g. ["Locked", "Unlocked"] */
  pipelineStates?: [string, string]
  /** One line under the pipeline diagram */
  pipelineCaption?: string
}
