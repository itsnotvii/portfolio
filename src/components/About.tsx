import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-32 px-6 max-w-5xl mx-auto">
      <h2 className="font-display font-bold text-4xl md:text-5xl text-text mb-16">About Me</h2>

      <div ref={ref} className="grid md:grid-cols-5 gap-12 items-start">
        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="md:col-span-2">
          <div className="aspect-[3/4] bg-surface border border-border overflow-hidden relative">
            <img src="/images/Profile.png" alt="Thomas Johnson"
              className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/40 to-transparent pointer-events-none" />
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="md:col-span-3 flex flex-col gap-5">
          <p className="font-body text-dim leading-relaxed">
            Born and raised in Kobe, Japan, I developed a passion for electronics and computers early on. In 2015, I moved to the United States to pursue my education.
          </p>
          <p className="font-body text-dim leading-relaxed">
            I build full-stack web apps and like adding AI where it actually helps, from a digit classifier that runs entirely in the browser to an inventory system that forecasts demand. As a software engineer with SJSU's Software and Computer Engineering Society (SCE), I built the frontend for the facial recognition system that now unlocks our office door.
          </p>
          <p className="font-body text-dim leading-relaxed">
            I'm fluent in English and Japanese, graduating in 2028, and looking for a software engineering internship for summer 2027.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {['SJSU · Class of 2028', 'Software Engineering', 'English / Japanese', 'SCE Software Engineer'].map((tag) => (
              <span key={tag} className="font-mono text-[11px] text-dim px-3 py-1.5 border border-border">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex gap-6 pt-2">
            <a href="https://github.com/itsnotvii" target="_blank" rel="noreferrer"
              className="font-mono text-xs text-muted hover:text-accent transition-colors duration-200">
              GitHub ↗
            </a>
            <a href="https://www.linkedin.com/in/thomas-johnson-821603327/" target="_blank" rel="noreferrer"
              className="font-mono text-xs text-muted hover:text-accent transition-colors duration-200">
              LinkedIn ↗
            </a>
            <a href="/SWE_Resume.pdf" target="_blank" rel="noreferrer"
              className="font-mono text-xs text-muted hover:text-accent transition-colors duration-200">
              Resume ↗
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
