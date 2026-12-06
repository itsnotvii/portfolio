export default function Footer() {
  return (
    <footer className="border-t border-border py-8 px-6">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <span className="font-mono text-xs text-muted">© {new Date().getFullYear()} Thomas Johnson</span>
        <span className="font-mono text-xs text-muted">
          Built with React + Tailwind ·{' '}
          <a href="https://github.com/itsnotvii/portfolio" target="_blank" rel="noreferrer"
            className="hover:text-accent transition-colors duration-200">
            Source ↗
          </a>
        </span>
      </div>
    </footer>
  )
}