// Decorative barcode, drawn as alternating bars and gaps (widths in px units of 2).
const WIDTHS = [2, 1, 1, 3, 1, 1, 2, 2, 1, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 1, 2, 1, 3, 2, 1, 1, 1, 3, 1, 2, 2, 1, 1, 1, 3, 1, 2, 1, 1, 2]

export default function Barcode({ className = 'h-10' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-stretch ${className}`}>
      {WIDTHS.map((w, i) => (
        <span key={i} className={i % 2 === 0 ? 'bg-current' : ''} style={{ width: w * 2 }} />
      ))}
    </div>
  )
}
