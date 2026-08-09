import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { ArrowRight, Flame } from 'lucide-react'
import { EASE } from '../../lib/motion'
import { Button } from '../ui'

export default function CompletionState({ day, onNextDay }: { day: number; onNextDay: number }) {
  const reduced = useReducedMotion()
  const fired = useRef(false)
  const [streak, setStreak] = useState(day)

  useEffect(() => {
    if (reduced || fired.current) return
    fired.current = true
    const colors = ['#3ee0ff', '#8a7bff', '#7aa7ff', '#ffffff']
    confetti({ particleCount: 90, spread: 75, origin: { y: 0.35 }, colors })
    const t = setTimeout(
      () => confetti({ particleCount: 50, spread: 100, origin: { y: 0.3 }, colors, scalar: 0.8 }),
      350
    )
    return () => clearTimeout(t)
  }, [reduced])

  useEffect(() => {
    let n = day
    const t = setInterval(() => {
      n += 1
      if (n > onNextDay) {
        clearInterval(t)
        return
      }
      setStreak(n)
    }, 140)
    return () => clearInterval(t)
  }, [day, onNextDay])

  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="relative overflow-hidden rounded-3xl border border-ok/30 bg-panel2"
    >
      <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-ok/15 blur-[90px]" />
      <div className="relative p-7 text-center md:p-12">
        <motion.span
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-ok/40 bg-ok/15 text-ok shadow-[0_0_40px_rgba(53,224,161,0.4)]"
          animate={reduced ? {} : { scale: [1, 1.08, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Flame size={28} />
        </motion.span>

        <h2 className="mt-5 font-display text-[34px] font-bold leading-none tracking-tight md:text-5xl">
          DAY {String(day).padStart(2, '0')} <span className="text-ok">SHIPPED.</span>
        </h2>
        <p className="mt-3 text-[14px] text-mut md:text-[15px]">
          Your streak continues. The core charges brighter tonight.
        </p>

        <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-missed/30 bg-missed/10 px-6 py-3.5">
          <Flame size={20} className="text-missed" />
          <span className="font-display text-[22px] font-bold text-txt">
            {day} <span className="text-mut">→</span> <span className="text-accent">{streak}</span>
          </span>
        </div>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to={`/day/${onNextDay}`} className="px-7">
            View Tomorrow's Mission
            <ArrowRight size={16} />
          </Button>
          <Button to="/dashboard" variant="ghost" className="px-7">
            Back to Overview
          </Button>
        </div>
      </div>
    </motion.section>
  )
}
