import { Link } from 'react-router-dom'

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-accent font-display text-[12px] font-bold text-ink shadow-[0_0_20px_rgba(62,224,255,0.35)]">
        AB
      </span>
      {!compact && (
        <span className="font-display text-[17px] font-semibold tracking-tight text-txt">
          ABTalks
          <span className="ml-1.5 hidden text-[11px] font-medium tracking-[0.2em] text-mut sm:inline">60</span>
        </span>
      )}
    </Link>
  )
}
