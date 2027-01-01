import { heroPhoto, profile, sourceRepo } from '../data/site'
import { useLocalTime } from '../hooks/useLocalTime'
import Barcode from './ui/Barcode'

export default function Footer() {
  const time = useLocalTime(profile.timeZone)

  return (
    <footer className="overflow-hidden">
      <div className="mx-auto max-w-page px-4 md:px-6">
        <div className="label grid grid-cols-2 gap-y-4 border-b border-fg py-6 md:grid-cols-4 md:items-end">
          <div>
            <p className="text-muted">Design & code</p>
            <p>{profile.name}</p>
            <p className="mt-2 text-muted">
              Skyline photo:{' '}
              <a href={heroPhoto.source} target="_blank" rel="noreferrer" className="hover:text-fg hover:underline">{heroPhoto.author}</a>
              {' / '}
              <a href={heroPhoto.licenseUrl} target="_blank" rel="noreferrer" className="hover:text-fg hover:underline">{heroPhoto.license}</a>
            </p>
          </div>
          <div>
            <p className="text-muted">Local time</p>
            <p>SF Bay Area — {time}</p>
          </div>
          <div className="flex gap-6">
            <a href={sourceRepo} target="_blank" rel="noreferrer" className="border-b border-fg hover:text-accent">Source ↗</a>
            <a href="#home" className="border-b border-fg hover:text-accent">Back to top ↑</a>
          </div>
          <div className="flex items-center justify-end gap-4">
            <span className="text-muted">© {new Date().getFullYear()}</span>
            <Barcode className="h-8" />
          </div>
        </div>

        {/* Oversized wordmark, cropped at the page edge */}
        <div aria-hidden="true" className="[container-type:inline-size]">
          <p className="display font-extrabold -mb-[0.2em] select-none whitespace-nowrap pt-4 text-[10.7cqw] leading-none tracking-[-0.06em]">
            Thomas Johnson
          </p>
        </div>
      </div>
    </footer>
  )
}
