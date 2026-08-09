import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Boxes, ChevronLeft, Clock, Gauge, Target } from 'lucide-react'
import TopBar from '../components/TopBar'
import BottomNav from '../components/BottomNav'
import OrbCanvas from '../components/Orb/OrbCanvas'
import BuildChecklist from '../components/day/BuildChecklist'
import ShipChecklist from '../components/day/ShipChecklist'
import ProofSubmission from '../components/day/ProofSubmission'
import CompletionState from '../components/day/CompletionState'
import RecoveryState from '../components/day/RecoveryState'
import { getDayMeta, isMissed, student } from '../data/mock'
import { Reveal } from '../lib/motion'
import { Chip } from '../components/ui'

function DayHeader({ day, title, track, difficulty, time }: { day: number; title: string; track: string; difficulty: string; time: string }) {
  return (
    <div className="relative">
      <p className="font-display text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
        DAY {String(day).padStart(2, '0')}
      </p>
      <h1 className="mt-3 font-display text-[34px] font-bold leading-[1.02] tracking-tight text-txt md:text-6xl">
        {title}
      </h1>
      <div className="mt-4 flex flex-wrap gap-2">
        <Chip tone="accent">
          <Boxes size={12} /> {track}
        </Chip>
        <Chip>
          <Gauge size={12} /> {difficulty}
        </Chip>
        <Chip>
          <Clock size={12} /> {time}
        </Chip>
      </div>
    </div>
  )
}

export default function Day() {
  const { id } = useParams()
  const dayNum = Math.min(Math.max(parseInt(id ?? '12', 10) || 12, 1), 60)
  const meta = getDayMeta(dayNum)
  const missed = isMissed(dayNum)
  const navigate = useNavigate()
  const [complete, setComplete] = useState(false)

  useEffect(() => {
    setComplete(false)
  }, [dayNum])

  const recoveredToday = missed?.recovered

  return (
    <div className="min-h-screen bg-ink text-txt">
      <TopBar />
      <main className="mx-auto max-w-3xl space-y-6 px-4 pb-32 pt-6 md:space-y-8 md:px-8 md:pt-10">
        <div className="flex items-center gap-3">
          <button
            aria-label="Back to dashboard"
            onClick={() => navigate('/dashboard')}
            className="btn-press flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white/[0.04] text-mut transition-colors hover:text-txt"
          >
            <ChevronLeft size={18} />
          </button>
          <p className="text-[13px] text-mut">
            Mission <span className="font-semibold text-txt">{dayNum}</span> / {student.totalDays}
          </p>
        </div>

        {dayNum === 1 && (
          <div className="rounded-2xl border border-accent/25 bg-accent/[0.06] px-5 py-4">
            <p className="font-display text-[15px] font-semibold text-txt">DAY 01 — Every streak starts with one build.</p>
            <p className="mt-1 text-[13px] text-mut">No pressure. Just one honest commit before tonight.</p>
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[1fr_auto] md:gap-10">
          <Reveal>
            <DayHeader day={meta.day} title={meta.title} track={meta.track} difficulty={meta.difficulty} time={meta.estimatedTime} />
          </Reveal>
          <Reveal delay={0.1} className="justify-self-center md:justify-self-end">
            <div className="relative h-[150px] w-[150px] md:h-[190px] md:w-[190px]">
              <OrbCanvas progress={meta.day / student.totalDays} charged={complete} />
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[17px] font-bold text-white/85 md:text-[20px]">
                {meta.day}
                <span className="text-white/35">/{student.totalDays}</span>
              </span>
            </div>
          </Reveal>
        </div>

        {recoveredToday && (
          <div className="flex items-center gap-2 rounded-2xl border border-ok/25 bg-ok/[0.06] px-4 py-3 text-[13px] text-txt">
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ok text-ink"
            >
              ✓
            </motion.span>
            Day {dayNum} was recovered — it still counts toward your arc.
          </div>
        )}

        {missed && !missed.recovered ? (
          <RecoveryState day={dayNum} />
        ) : (
          <>
            {!complete ? (
              <>
                <Reveal>
                  <section className="rounded-3xl border border-line bg-panel p-5 md:p-8">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                        <Target size={18} />
                      </span>
                      <h2 className="font-display text-[18px] font-semibold text-txt">Today's Goal</h2>
                    </div>
                    <p className="mt-4 text-[15px] leading-relaxed text-txt md:text-[16px]">{meta.goal}</p>
                  </section>
                </Reveal>

                <Reveal delay={0.05}>
                  <BuildChecklist items={meta.build} day={meta.day} />
                </Reveal>
                <Reveal delay={0.1}>
                  <ShipChecklist items={meta.ship} />
                </Reveal>
                <Reveal delay={0.15}>
                  <ProofSubmission day={meta.day} onComplete={() => setComplete(true)} />
                </Reveal>
              </>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                <CompletionState day={meta.day} onNextDay={Math.min(meta.day + 1, 60)} />
              </motion.div>
            )}
          </>
        )}
      </main>
      <BottomNav />
    </div>
  )
}
