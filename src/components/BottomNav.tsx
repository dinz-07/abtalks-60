import { NavLink } from 'react-router-dom'
import { CircleUserRound, LayoutGrid, Target, Flame } from 'lucide-react'

const items = [
  { to: '/dashboard', label: 'Overview', icon: LayoutGrid, end: true },
  { to: '/day/12', label: 'Mission', icon: Target },
  { to: '/dashboard#arc', label: 'Arc', icon: Flame, hash: 'arc' },
  { to: '/dashboard#profile', label: 'Profile', icon: CircleUserRound, hash: 'profile' },
]

export default function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl safe-bottom">
        {items.map(({ to, label, icon: Icon, end, hash }) => (
          <NavLink
            key={label}
            to={to}
            end={end}
            className={({ isActive }) => {
              const active = hash != null ? window.location.hash.includes(hash) : isActive
              return `relative flex flex-1 flex-col items-center gap-1 py-3 transition-colors ${
                active ? 'text-accent' : 'text-mut hover:text-txt'
              }`
            }}
          >
            {({ isActive }) => {
              const active = hash != null ? window.location.hash.includes(hash) : isActive
              return (
                <>
                  {active && (
                    <span className="absolute top-0 h-[2px] w-8 rounded-full bg-accent shadow-[0_0_12px_rgba(62,224,255,0.8)]" />
                  )}
                  <Icon size={20} strokeWidth={active ? 2.4 : 1.8} />
                  <span className="text-[10px] font-semibold tracking-wide">{label}</span>
                </>
              )
            }}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
