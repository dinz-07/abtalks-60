import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown, Flame, HeartHandshake, RotateCcw, Zap } from 'lucide-react'
import { Reveal, EASE } from '../../lib/motion'
import { Eyebrow } from '../ui'

const recoveryTasks = ['Refactor one ugly function in your last project', 'Write a 5-line README for a repo you abandoned']

export default function RecoveryDemo() {
  const [preview, setPreview] = useState(false)
  const [mission, setMission] = useState<'idle' | 'active' | 'done'>('idle')
  const [checked, setChecked] = useState<boolean[]>(recoveryTasks.map(() => false))

  const allChecked = checked.every(Boolean)
  const streakSaved = mission === 'done'

  return (
    <section id="recovery">
      <Reveal>
        <div className="flex items-end justify-between gap-4">
          <div>
            <Eyebrow>Momentum recovery</Eyebrow>
            <h2 className="mt-2 font-display text-[22px] font-semibold tracking-tight text-txt md:text-3xl">
              Perfection isn't the goal.
            </h2>
          </div>
          {!preview && (
            <button
              onClick={() => setPreview(true)}
              className="btn-press shrink-0 rounded-xl border border-line bg-white/[0.04] px-4 py-2.5 text-[12px] font-semibold text-mut transition-colors hover:border-accent/40 hover:text-accent"
            >
              Preview a missed day
            </button>
          )}
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-6 overflow-hidden rounded-3xl border border-missed/25 bg-panel">
          <AnimatePresence mode="wait">
            {!preview ? (
              <motion.div
                key="explain"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="p-5 md:p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-missed/30 bg-missed/10 text-missed">
                    <HeartHandshake size={20} />
                  </span>
                  <div>
                    <p className="font-display text-[16px] font-semibold text-txt">
                      Your momentum matters more than perfection.
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-mut">
                      Real students miss days. When you do, the streak pauses — it never breaks. A small recovery
                      mission brings it back and keeps your public arc intact.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-mut">
                        <Zap size={11} className="text-missed" /> Momentum paused — never failure
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-mut">
                        <RotateCcw size={11} className="text-accent" /> One recovery mission per pause
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="demo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {!streakSaved ? (
                  <div className="p-5 md:p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-mut">Day 11 — missed</p>
                        <p className="mt-1.5 font-display text-[18px] font-semibold text-txt">Momentum paused</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-missed/30 bg-missed/10 px-3 py-1.5 text-[11px] font-semibold text-missed">
                        <Zap size={11} /> PAUSED
                      </span>
                    </div>
                    <p className="mt-2 text-[13px] leading-relaxed text-mut">
                      You didn't ship yesterday. That's okay. Your streak is frozen, not lost — complete a small
                      recovery mission to re-ignite it.
                    </p>
                    {mission === 'idle' && (
                      <button
                        onClick={() => setMission('active')}
                        className="btn-press mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-missed/40 bg-missed/10 py-3.5 font-display text-[14px] font-semibold text-missed transition-colors hover:bg-missed/20"
                      >
                        Start Recovery Mission
                        <ChevronDown size={16} />
                      </button>
                    )}
                    {mission === 'active' && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} transition={{ duration: 0.35, ease: EASE }} className="overflow-hidden">
                        <div className="mt-4 space-y-2">
                          {recoveryTasks.map((t, i) => (
                            <button
                              key={t}
                              onClick={() => setChecked((c) => c.map((v, j) => (j === i ? !v : v)))}
                              className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                                checked[i] ? 'border-ok/30 bg-ok/10' : 'border-line bg-white/[0.03]'
                              }`}
                            >
                              <span
                                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                  checked[i] ? 'border-ok bg-ok text-ink' : 'border-white/20'
                                }`}
                              >
                                {checked[i] && <Check size={12} strokeWidth={3} />}
                              </span>
                              <span className={`text-[13px] leading-relaxed ${checked[i] ? 'text-ok' : 'text-mut'}`}>
                                {t}
                              </span>
                            </button>
                          ))}
                        </div>
                        <button
                          disabled={!allChecked}
                          onClick={() => setMission('done')}
                          className={`btn-press mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-display text-[14px] font-semibold transition-all ${
                            allChecked
                              ? 'bg-accent text-ink shadow-[0_10px_30px_rgba(62,224,255,0.25)] hover:bg-accent-soft'
                              : 'cursor-not-allowed bg-white/[0.05] text-mut'
                          }`}
                        >
                          {allChecked ? 'Complete Recovery' : 'Complete both tasks first'}
                        </button>
                      </motion.div>
                    )}
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="p-6 text-center md:p-8"
                  >
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-ok/40 bg-ok/15 text-ok shadow-[0_0_30px_rgba(53,224,161,0.35)]">
                      <Flame size={24} />
                    </span>
                    <p className="mt-4 font-display text-[20px] font-semibold text-txt">Streak saved.</p>
                    <p className="mt-1 text-[13px] text-mut">
                      Day 11 is restored to your arc. Momentum continues — <span className="font-semibold text-ok">nothing was lost.</span>
                    </p>
                    <button
                      onClick={() => {
                        setMission('idle')
                        setChecked(recoveryTasks.map(() => false))
                        setPreview(false)
                      }}
                      className="btn-press mt-5 rounded-xl border border-line bg-white/[0.04] px-5 py-2.5 text-[12px] font-semibold text-mut transition-colors hover:text-txt"
                    >
                      Back to overview
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  )
}
