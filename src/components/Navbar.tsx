import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Logo from './Logo'
import { ScrollTo } from './ui'

const links = [
  { label: 'The Arc', id: 'arc' },
  { label: 'How it works', id: 'how' },
  { label: 'Tracks', id: 'tracks' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? 'border-b border-line bg-ink/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-8">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <ScrollTo
              key={l.label}
              id={l.id}
              className="text-[14px] font-medium text-mut transition-colors hover:text-txt"
            >
              {l.label}
            </ScrollTo>
          ))}
        </nav>
        <Link
          to="/dashboard"
          className="btn-press inline-flex items-center gap-1.5 rounded-xl bg-white/[0.06] px-4 py-2.5 font-display text-[13px] font-semibold text-txt transition-colors hover:bg-white/[0.1]"
        >
          Open Dashboard
          <ArrowUpRight size={14} className="text-accent" />
        </Link>
      </div>
    </header>
  )
}
