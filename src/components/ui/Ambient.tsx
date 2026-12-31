/**
 * Soft, slowly drifting color behind the whole page. Glass surfaces blur and
 * saturate whatever is behind them, so this is what gives them their color.
 */
export default function Ambient() {
  const blob = 'absolute rounded-full blur-[110px] will-change-transform'
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className={`${blob} animate-drift-a -left-[10vw] -top-[15vh] h-[55vmax] w-[55vmax]`}
        style={{ background: 'rgb(var(--blob-a) / var(--blob-alpha))' }} />
      <div className={`${blob} animate-drift-b -right-[15vw] top-[25vh] h-[50vmax] w-[50vmax]`}
        style={{ background: 'rgb(var(--blob-b) / var(--blob-alpha))' }} />
      <div className={`${blob} animate-drift-c -bottom-[25vh] left-[20vw] h-[45vmax] w-[45vmax]`}
        style={{ background: 'rgb(var(--blob-c) / calc(var(--blob-alpha) * 0.7))' }} />
    </div>
  )
}
