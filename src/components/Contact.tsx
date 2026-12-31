import { useState } from 'react'
import { ArrowUpRight, Check, FileText, Loader2, Send } from 'lucide-react'
import { formspreeEndpoint, profile, socials } from '../data/site'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './ui/BrandIcons'
import Reveal from './ui/Reveal'
import SectionHeader, { Em } from './ui/SectionHeader'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const LINKS = [
  { ...socials.github, Icon: GitHubIcon },
  { ...socials.linkedin, Icon: LinkedInIcon },
  { ...socials.instagram, Icon: InstagramIcon },
  { label: 'Resume', handle: 'PDF', href: profile.resume, Icon: FileText },
]

const inputClass =
  'w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm text-fg placeholder:text-faint transition-colors focus:border-faint focus:outline-none'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    try {
      const res = await fetch(formspreeEndpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('sent')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-page px-6 py-24 md:py-28">
      <SectionHeader index="04" label="Contact" title={<>Let’s build <Em>something.</Em></>} />

      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <Reveal className="flex flex-col gap-8">
          <p className="max-w-md text-lg leading-relaxed text-muted">
            I’m looking for a software engineering internship for summer 2027, and I’m always up for a good
            conversation about a project. Send a message or find me below.
          </p>

          <ul className="border-t border-line">
            {LINKS.map(({ label, handle, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer"
                  className="group flex items-center gap-4 border-b border-line py-4 transition-colors">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors group-hover:border-faint/60 group-hover:text-fg">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="flex-1 text-fg">{label}</span>
                  <span className="font-mono text-xs text-faint">{handle}</span>
                  <ArrowUpRight className="h-4 w-4 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card p-6 md:p-8">
            {status === 'sent' ? (
              <div className="flex min-h-[340px] flex-col items-center justify-center gap-4 text-center" role="status">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
                  <Check className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-lg font-medium text-fg">Message sent</p>
                  <p className="mt-1 text-sm text-muted">Thanks for reaching out. I’ll get back to you soon.</p>
                </div>
                <button type="button" onClick={() => setStatus('idle')}
                  className="mt-2 text-sm text-muted underline-offset-4 transition-colors hover:text-fg hover:underline">
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-2 block text-sm text-muted">Name</label>
                    <input id="contact-name" type="text" name="name" required autoComplete="name"
                      placeholder="Your name" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-2 block text-sm text-muted">Email</label>
                    <input id="contact-email" type="email" name="email" required autoComplete="email"
                      placeholder="you@company.com" className={inputClass} />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className="mb-2 block text-sm text-muted">Message</label>
                  <textarea id="contact-message" name="message" rows={6} required
                    placeholder="What are you working on?" className={`${inputClass} resize-none`} />
                </div>
                {/* Spam trap: hidden from people, filled in by bots */}
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                {status === 'error' && (
                  <p className="text-sm text-red-500" role="alert">Something went wrong. Please try again.</p>
                )}

                <button type="submit" disabled={status === 'sending'}
                  className="btn-primary mt-2 justify-center disabled:opacity-60 sm:self-start">
                  {status === 'sending' ? (
                    <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>
                  ) : (
                    <>Send message <Send className="h-4 w-4" /></>
                  )}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
