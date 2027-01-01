import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { formspreeEndpoint, profile, socials } from '../data/site'
import Reveal from './ui/Reveal'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const LINKS = [
  socials.github,
  socials.linkedin,
  { label: 'Resume', handle: 'PDF', href: profile.resume },
]

// This section is inverted (ink background, paper text), so colors use bg/fg swapped.
const inputClass =
  'w-full border-2 border-bg bg-transparent px-4 py-3 text-base text-bg placeholder:text-bg/40 transition-colors focus:border-accent focus:outline-none'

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
    <section id="contact" className="bg-fg text-bg">
      <div className="mx-auto max-w-page px-4 py-20 md:px-6 md:py-28">
        <Reveal className="border-b-2 border-bg pb-6">
          <p className="label mb-6 flex justify-between">
            <span><span className="text-accent">■</span> 04 / Contact</span>
            <span className="opacity-60">Open to Summer 2027 internships</span>
          </p>
          <h2 className="display text-[clamp(3.5rem,12vw,11rem)]">
            Let’s build<br />something<span className="text-accent">.</span>
          </h2>
        </Reveal>

        <div className="grid gap-10 pt-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="flex flex-col gap-8 lg:col-span-5">
            <p className="max-w-md text-xl font-medium leading-snug">
              I’m looking for a software engineering internship for summer 2027, and I’m always up for a good
              conversation about a project. Send a message or find me below.
            </p>

            <ul className="border-t-2 border-bg">
              {LINKS.map(({ label, handle, href }, i) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer"
                    className="group flex items-center gap-4 border-b-2 border-bg py-4 transition-colors hover:bg-accent hover:text-black">
                    <span className="label w-8 pl-2 opacity-60">0{i + 1}</span>
                    <span className="flex-1 text-2xl font-extrabold uppercase tracking-[-0.03em]">{label}</span>
                    <span className="label opacity-60">{handle}</span>
                    <span aria-hidden="true" className="pr-2 text-2xl transition-transform group-hover:translate-x-1">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            {status === 'sent' ? (
              <div className="flex min-h-[360px] flex-col justify-between border-2 border-bg p-6" role="status">
                <p className="label flex items-center gap-2">
                  <span className="h-2.5 w-2.5 bg-emerald-500" /> Transmission received
                </p>
                <div>
                  <p className="display text-5xl">Message sent.</p>
                  <p className="mt-3 opacity-70">Thanks for reaching out. I’ll get back to you soon.</p>
                </div>
                <button type="button" onClick={() => setStatus('idle')}
                  className="label self-start border-b-2 border-bg pb-0.5 transition-colors hover:border-accent hover:text-accent">
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="label mb-2 block">01 — Name</label>
                    <input id="contact-name" type="text" name="name" required autoComplete="name"
                      placeholder="Your name" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="label mb-2 block">02 — Email</label>
                    <input id="contact-email" type="email" name="email" required autoComplete="email"
                      placeholder="you@company.com" className={inputClass} />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className="label mb-2 block">03 — Message</label>
                  <textarea id="contact-message" name="message" rows={7} required
                    placeholder="What are you working on?" className={`${inputClass} resize-none`} />
                </div>
                {/* Spam trap: hidden from people, filled in by bots */}
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                {status === 'error' && (
                  <p className="label border-2 border-red-500 px-3 py-2 text-red-500" role="alert">
                    Error — something went wrong. Please try again.
                  </p>
                )}

                <button type="submit" disabled={status === 'sending'}
                  className="btn border-accent bg-accent py-4 text-sm text-black transition-colors hover:border-bg hover:bg-bg hover:text-fg disabled:opacity-60">
                  {status === 'sending' ? (
                    <>Sending <Loader2 className="h-4 w-4 animate-spin" /></>
                  ) : (
                    <>Send message <span aria-hidden="true" className="text-lg">→</span></>
                  )}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
