import { motion } from 'framer-motion'
import { student } from '../../data/mock'
import { Reveal, EASE } from '../../lib/motion'
import { Eyebrow } from '../ui'

export default function StandingCard() {
  const topPct = 100 - student.percentile
  return (
    <section id="standing">
      <Reveal>
        <div className="rounded-3xl border border-line bg-panel p-5 md:p-8">
          <Eyebrow>Your standing</Eyebrow>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-display text-[40px] font-bold leading-none tracking-tight text-txt md:text-6xl">
                Top {topPct}%
              </p>
              <p className="mt-2 text-[13px] text-mut">
                <span className="font-semibold text-txt">#{student.standing}</span> / {student.totalBuilders.toLocaleString()} active builders
              </p>
            </div>
            <div className="text-right">
              <p className="font-display text-[28px] font-bold leading-none text-accent md:text-4xl">82%</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-mut">ahead of builders</p>
            </div>
          </div>
          <div className="mt-5 h-[6px] overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-accent to-accent2 shadow-[0_0_14px_rgba(62,224,255,0.6)]"
              initial={{ width: 0 }}
              whileInView={{ width: `${student.percentile}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
            />
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-mut">
            You're ahead of 82% of active builders. Don't chase the leaderboard — keep showing up.
            <span className="text-txt"> Consistency compounds. </span>
            Every day you ship is a day most students won't.
          </p>
        </div>
      </Reveal>
    </section>
  )
}
