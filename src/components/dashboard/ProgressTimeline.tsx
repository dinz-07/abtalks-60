import { motion } from 'framer-motion'
import { isMissed, missedDays, student } from '../../data/mock'
import { Reveal } from '../../lib/motion'
import { Eyebrow } from '../ui'

function nodeClass(day: number) {
  const missed = isMissed(day)
  if (day < student.currentDay) return 'bg-accent shadow-[0_0_8px_rgba(62,224,255,0.7)]'
  if (day === student.currentDay)
    return 'bg-accent ring-2 ring-accent/40 shadow-[0_0_14px_rgba(62,224,255,0.9)] animate-core-pulse'
  if (missed) return 'bg-missed shadow-[0_0_6px_rgba(255,180,84,0.6)]'
  return 'bg-white/[0.14]'
}

export default function ProgressTimeline() {
  const days = Array.from({ length: student.totalDays }, (_, i) => i + 1)
  const remaining = student.totalDays - student.completedDays - (missedDays.filter((m) => !m.recovered).length)

  return (
    <section id="arc" className="scroll-mt-20">
      <Reveal>
        <div className="flex items-end justify-between gap-4">
          <div>
            <Eyebrow>Progress</Eyebrow>
            <h2 className="mt-2 font-display text-[22px] font-semibold tracking-tight text-txt md:text-3xl">
              Your 60-day arc
            </h2>
          </div>
          <p className="text-[12px] text-mut">
            {student.completedDays} shipped · {remaining} to go
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-6 rounded-3xl border border-line bg-panel p-5 md:p-6">
          <div className="flex flex-wrap gap-[7px] md:gap-[9px]">
            {days.map((d, i) => (
              <motion.span
                key={d}
                initial={{ opacity: 0, scale: 0.4 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: i * 0.008, duration: 0.3 }}
                className={`h-2 w-2 rounded-full md:h-2.5 md:w-2.5 ${nodeClass(d)} ${
                  d === student.currentDay ? 'h-3 w-3 md:h-3.5 md:w-3.5' : ''
                }`}
                aria-label={`Day ${d}`}
              />
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-mut">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-accent" /> Shipped
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-accent/40" /> Today
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-missed" /> Recovered
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/[0.14]" /> Upcoming
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
