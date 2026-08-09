import { Link } from 'react-router-dom'
import { ArrowRight, Boxes, Clock, Gauge } from 'lucide-react'
import { day12, student } from '../../data/mock'
import { Reveal } from '../../lib/motion'
import { Chip } from '../ui'

export default function MissionCard() {
  return (
    <Reveal delay={0.05}>
      <section className="relative overflow-hidden rounded-3xl border border-accent/25 bg-panel2">
        <div className="pointer-events-none absolute -left-16 -top-20 h-48 w-48 rounded-full bg-accent/12 blur-[80px]" />
        <div className="relative p-5 md:p-8">
          <div className="flex items-center justify-between gap-3">
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.28em] text-accent">
              Today's mission
            </p>
            <Chip tone="accent">DAY {student.currentDay} / {student.totalDays}</Chip>
          </div>

          <h2 className="mt-4 font-display text-[26px] font-semibold leading-tight tracking-tight text-txt md:text-4xl">
            {day12.title}
          </h2>

          <div className="mt-4 flex flex-wrap gap-2">
            <Chip>
              <Clock size={12} /> {day12.estimatedTime}
            </Chip>
            <Chip>
              <Gauge size={12} /> {day12.difficulty}
            </Chip>
            <Chip tone="accent">
              <Boxes size={12} /> {day12.track}
            </Chip>
          </div>

          <p className="mt-4 text-[14px] leading-relaxed text-mut">
            Build a semantic search API using vector embeddings. Ship it public before you sleep.
          </p>

          <Link
            to={`/day/${student.currentDay}`}
            className="btn-press mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-4 font-display text-[15px] font-semibold text-ink shadow-[0_10px_36px_rgba(62,224,255,0.25)] transition-colors hover:bg-accent-soft md:w-auto md:px-8"
          >
            Continue Day {student.currentDay}
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </Reveal>
  )
}
