export default function Monogram({ size = 40 }) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className="relative inline-grid place-items-center rounded-[14px] bg-ink font-display text-sm font-extrabold text-paper"
    >
      <span className="absolute inset-[3px] rounded-[11px] bg-gradient-to-br from-coral to-sun" />
      <span className="relative text-ink">PK</span>
    </span>
  )
}
