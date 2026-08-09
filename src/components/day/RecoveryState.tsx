import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, ChevronDown, Flame, HeartHandshake, Zap } from 'lucide-react'
import { EASE } from '../../lib/motion'
import { Button } from '../ui'

const recoveryTasks = ['Refactor one ugly function in your last project', 'Write a 5-line README for a repo you abandoned']

export default function RecoveryState({ day }: { day: number }) {
  const [active, setActive] = useState(false)
  const [checked, setChecked] = useState<boolean[]>(recoveryTasks.map(() => false))
  const [done, setDone] = useState(false)
  const allChecked = checked.every(Boolean)

  return (
    <section className="relative overflow-hidden rounded-3xl border border-missed/30 bg-panel">
      <div className="pointer-events-none absolute -top-20 right-0 h-48 w-48 rounded-full bg-missed/10 blur-[80px]" />
      {!done ? (
        <div className="relative p-5 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-missed/30 bg-missed/10 text-missed">
                <Zap size={20} />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-mut">
                  Day {day} — missed
                </p>
                <p className="mt-1 font-display text-[20px] font-semibold text-txt">Momentum paused</p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-missed/30 bg-missed/10 px-3 py-1.5 text-[11px] font-semibold text-missed">
              <Zap size={11} /> PAUSED
            </span>
          </div>

          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-line bg-white/[0.03] p-4">
            <HeartHandshake size={18} className="mt-0.5 shrink-0 text-missed" />
            <p className="text-[13px] leading-relaxed text-mut">
              <span className="font-semibold text-txt">Your momentum matters more than perfection.</span> You missed
              a day — the streak is frozen, not broken. Complete a small recovery mission to bring it back.
            </p>
          </div>

          {!active ? (
            <button
              onClick={() => setActive(true)}
              className="btn-press mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-missed/40 bg-missed/10 py-4 font-display text-[15px] font-semibold text-missed transition-colors hover:bg-missed/20"
            >
              Start Recovery Mission
              <ChevronDown size={16} />
            </button>
          ) : (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="mt-5 space-y-2.5">
                {recoveryTasks.map((t, i) => (
                  <button
                    key={t}
                    onClick={() => setChecked((c) => c.map((v, j) => (j === i ? !v : v)))}
                    className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                      checked[i] ? 'border-ok/30 bg-ok/10' : 'border-line bg-white/[0.02]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        checked[i] ? 'border-ok bg-ok text-ink' : 'border-white/20'
                      }`}
                    >
                      {checked[i] && <Check size={12} strokeWidth={3} />}
                    </span>
                    <span className={`text-[13px] leading-relaxed ${checked[i] ? 'text-ok' : 'text-txt'}`}>{t}</span>
                  </button>
                ))}
              </div>
              <button
                disabled={!allChecked}
                onClick={() => setDone(true)}
                className={`btn-press mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-4 font-display text-[15px] font-semibold transition-all ${
                  allChecked
                    ? 'bg-accent text-ink shadow-[0_10px_30px_rgba(62,224,255,0.25)] hover:bg-accent-soft'
                    : 'cursor-not-allowed bg-white/[0.05] text-mut'
                }`}
              >
                {allChecked ? 'Complete Recovery' : 'Finish both tasks first'}
              </button>
            </motion.div>
          )}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="relative p-7 text-center md:p-10"
        >
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-ok/40 bg-ok/15 text-ok shadow-[0_0_36px_rgba(53,224,161,0.35)]">
            <Flame size={26} />
          </span>
          <h2 className="mt-5 font-display text-[26px] font-bold text-txt md:text-3xl">
            Streak saved.
            <br />
            <span className="text-ok">Day {day} restored.</span>
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-mut">
            The recovery mission counts toward your arc. Tomorrow's mission awaits — momentum continues.
          </p>
          <div className="mt-6 flex justify-center">
            <Button to="/dashboard" className="px-7">
              Back to Overview
            </Button>
          </div>
        </motion.div>
      )}
    </section>
  )
}
