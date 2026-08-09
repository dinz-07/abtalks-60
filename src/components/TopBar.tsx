import { useState } from 'react'
import { Bell, CircleUserRound, Zap } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Logo from './Logo'
import { student } from '../data/mock'

export default function TopBar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const initials = student.name
    ? student.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : null

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-8">
        <Logo compact />
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <button
              aria-label="Notifications"
              onClick={() => setOpen((v) => !v)}
              className="btn-press relative flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white/[0.04] text-mut transition-colors hover:text-txt"
            >
              <Bell size={18} />
              <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(62,224,255,0.9)]" />
            </button>
            {open && (
              <div className="absolute right-0 top-12 w-64 rounded-2xl border border-line bg-panel2 p-4 shadow-2xl shadow-black/60">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                    <Zap size={14} />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold text-txt">Day {student.currentDay} is waiting</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-mut">
                      {student.name ? `${student.name}, your mission is live.` : 'Your mission is live.'}
                    </p>
                    <button
                      onClick={() => {
                        setOpen(false)
                        navigate(`/day/${student.currentDay}`)
                      }}
                      className="mt-2 text-[12px] font-semibold text-accent hover:text-accent-soft"
                    >
                      Open mission →
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          <button
            aria-label="Profile"
            onClick={() => navigate('/dashboard#profile')}
            className="btn-press flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white/[0.04]"
          >
            {initials ? (
              <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-gradient-to-br from-accent/80 to-accent2/80 font-display text-[11px] font-bold text-ink">
                {initials}
              </span>
            ) : (
              <CircleUserRound size={18} className="text-mut" />
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
