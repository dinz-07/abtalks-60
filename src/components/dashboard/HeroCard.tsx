import { motion } from 'framer-motion'
import { Flame, UserPlus } from 'lucide-react'
import OrbCanvas from '../Orb/OrbCanvas'
import { student, greeting } from '../../data/mock'
import { EASE } from '../../lib/motion'

export default function HeroCard() {
  const pct = Math.round((student.currentDay / student.totalDays) * 100)
  const empty = !student.name

  return (
    <section className="relative overflow-hidden rounded-3xl border border-line bg-panel">
      <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-accent/15 blur-[90px]" />
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-accent2/10 blur-[90px]" />

      <div className="relative flex items-center justify-between gap-4 p-5 md:p-8">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-mut">
            {greeting()}, {empty ? 'BUILDER' : student.name.toUpperCase()}.
          </p>
          <p className="mt-3 font-display text-[42px] font-bold leading-none tracking-tight md:text-7xl">
            DAY <span className="text-accent">{student.currentDay}</span>
            <span className="text-white/25"> / {student.totalDays}</span>
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-missed/30 bg-missed/10 px-3 py-1.5 text-[12px] font-semibold text-missed">
              <Flame size={13} />
              {student.streak} DAY STREAK
            </span>
            <span className="rounded-full border border-line bg-white/[0.04] px-3 py-1.5 text-[12px] font-medium text-mut">
              {pct}% COMPLETE
            </span>
            {empty && (
              <span className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-[12px] font-semibold text-accent">
                <UserPlus size={13} /> Complete Profile
              </span>
            )}
          </div>
        </div>
        <div className="relative h-[120px] w-[120px] shrink-0 md:h-[190px] md:w-[190px]">
          <OrbCanvas progress={student.currentDay / student.totalDays} />
          <span className="absolute inset-0 flex items-center justify-center font-display text-[16px] font-bold text-white/80 md:text-[20px]">
            {student.currentDay}
          </span>
        </div>
      </div>

      <div className="border-t border-line px-5 py-4 md:px-8">
        <div className="flex items-center justify-between text-[12px]">
          <span className="text-mut">Day {student.currentDay} charges your core</span>
          <span className="font-semibold text-accent">{pct}%</span>
        </div>
        <div className="mt-2 h-[5px] overflow-hidden rounded-full bg-white/[0.06]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-accent to-accent2 shadow-[0_0_14px_rgba(62,224,255,0.7)]"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
          />
        </div>
      </div>
    </section>
  )
}
