import { Link } from 'react-router-dom'
import type { ComponentProps, ReactNode } from 'react'

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-display text-[11px] font-semibold uppercase tracking-[0.3em] text-accent ${className}`}>
      {children}
    </p>
  )
}

export function Chip({
  children,
  tone = 'default',
  className = '',
}: {
  children: ReactNode
  tone?: 'default' | 'accent' | 'missed' | 'ok'
  className?: string
}) {
  const tones: Record<string, string> = {
    default: 'border-line bg-white/[0.04] text-mut',
    accent: 'border-accent/25 bg-accent/10 text-accent',
    missed: 'border-missed/30 bg-missed/10 text-missed',
    ok: 'border-ok/30 bg-ok/10 text-ok',
  }
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}

type ButtonProps = ComponentProps<'a' | 'button'> & {
  to?: string
  variant?: 'primary' | 'ghost'
  block?: boolean
  children: ReactNode
}

export function Button({ to, variant = 'primary', block, children, className = '', ...rest }: ButtonProps) {
  const base = `btn-press inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-display text-[15px] font-semibold leading-none ${
    block ? 'w-full' : ''
  } ${className}`
  const styles =
    variant === 'primary'
      ? 'bg-accent text-ink shadow-[0_10px_36px_rgba(62,224,255,0.22)] hover:bg-accent-soft'
      : 'border border-line bg-white/[0.03] text-txt hover:border-white/20 hover:bg-white/[0.06]'
  if (to) {
    return (
      <Link to={to} className={`${base} ${styles}`} {...(rest as Omit<ComponentProps<typeof Link>, 'to'>)}>
        {children}
      </Link>
    )
  }
  return (
    <button className={`${base} ${styles}`} {...(rest as ComponentProps<'button'>)}>
      {children}
    </button>
  )
}

export function ScrollTo({
  id,
  children,
  className = '',
  ariaLabel,
}: {
  id: string
  children: ReactNode
  className?: string
  ariaLabel?: string
}) {
  return (
    <a
      href={`#${id}`}
      aria-label={ariaLabel}
      className={className}
      onClick={(e) => {
        e.preventDefault()
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }}
    >
      {children}
    </a>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  center = false,
}: {
  eyebrow: string
  title: ReactNode
  sub?: string
  center?: boolean
}) {
  return (
    <div className={`mb-8 md:mb-12 ${center ? 'text-center' : ''}`}>
      <Eyebrow className="mb-3">{eyebrow}</Eyebrow>
      <h2 className="font-display text-[30px] font-semibold leading-[1.08] tracking-tight text-txt md:text-5xl">
        {title}
      </h2>
      {sub && <p className="mt-3 text-[15px] leading-relaxed text-mut md:mt-4 md:text-base">{sub}</p>}
    </div>
  )
}
