// Personal details, links, experience and skills shown across the site.
// Projects live separately in projects.json.

export const profile = {
  name: 'Thomas Johnson',
  role: 'Software Engineer',
  status: 'Open to Summer 2027 internships',
  location: 'San Francisco Bay Area',
  hometown: 'Kobe, Japan',
  timeZone: 'America/Los_Angeles',
  resume: '/SWE_Resume.pdf',
  photo: '/images/Profile.png',
}

export const socials = {
  github: { label: 'GitHub', handle: '@itsnotvii', href: 'https://github.com/itsnotvii' },
  linkedin: { label: 'LinkedIn', handle: 'thomas-johnson', href: 'https://www.linkedin.com/in/thomas-johnson-821603327/' },
} as const

// Full-screen hero photo (Wikimedia Commons). The license requires crediting the author.
export const heroPhoto = {
  src: '/images/sf-skyline-2560.jpg',
  srcSet: [1280, 1920, 2560, 3840].map((w) => `/images/sf-skyline-${w}.jpg ${w}w`).join(', '),
  author: 'Alexey Komarov',
  source: 'https://commons.wikimedia.org/wiki/File:A_view_of_San_Francisco_from_Twin_Peaks_2019-09-29-2.jpg',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
}

export const githubRepos = 'https://github.com/itsnotvii?tab=repositories'
export const sourceRepo = 'https://github.com/itsnotvii/portfolio'
export const formspreeEndpoint = 'https://formspree.io/f/mjgdzzvd'

export interface Job {
  title: string
  org: string
  orgShort?: string
  start: string
  end: string
  location: string
  bullets: string[]
  highlight?: boolean
}

export const experience: Job[] = [
  {
    title: 'Software Engineer',
    org: 'SJSU Software & Computer Engineering Society',
    orgShort: 'SCE',
    start: 'Aug 2026',
    end: 'Present',
    location: 'San Francisco Bay Area',
    highlight: true,
    bullets: [
      'Built the React frontend for SCE’s facial recognition office door system, working with teammates on the FPGA recognition pipeline and FastAPI unlock service',
      'Contribute to SCE’s open-source projects through GitHub pull requests, code review, and issue tracking',
    ],
  },
  {
    title: 'Sales Associate',
    org: 'Away',
    start: 'Jun 2024',
    end: 'Present',
    location: 'San Francisco Bay Area',
    bullets: ['Advise customers on luggage and travel accessories, consistently meeting monthly sales targets'],
  },
  {
    title: 'Sales Associate',
    org: 'Daiso Japan',
    start: 'Oct 2020',
    end: 'Apr 2024',
    location: 'San Francisco Bay Area',
    bullets: ['Served customers, ran POS transactions, and kept the store organized in a high-traffic retail setting'],
  },
]

export const education = {
  school: 'San Jose State University',
  degree: 'B.S. Software Engineering',
  graduation: 'May 2028',
  coursework: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'Software Engineering I', 'Computer-Human Interaction'],
}

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL', 'HTML/CSS'] },
  { group: 'Frameworks', items: ['React', 'Next.js', 'Node.js', 'Express', 'FastAPI', 'Tailwind CSS', 'PyTorch', 'ONNX'] },
  { group: 'Tools', items: ['Git', 'PostgreSQL', 'Supabase', 'Docker', 'Vercel', 'Render', 'Railway', 'Vitest'] },
]
