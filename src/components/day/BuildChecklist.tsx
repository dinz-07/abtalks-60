import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Hammer } from 'lucide-react'
import { EASE } from '../../lib/motion'
import { Eyebrow } from '../ui'

export default function BuildChecklist({ items, day }: { items: string[]; day: number }) {
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false))
  const count = done.filter(Boolean).length

  return (
    <section className="rounded-3xl border border-line bg-panel p-5 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
            <Hammer size={18} />
          </span>
          <div>
            <Eyebrow>What you need to build</Eyebrow>
            <h3 className="mt-1 font-display text-[18px] font-semibold text-txt">The build list</h3>
          </div>
        </div>
        <span className="shrink-0 rounded-full border border-line bg-white/[0.04] px-3 py-1.5 font-display text-[12px] font-semibold text-accent">
          {count} / {items.length}
        </span>
      </div>

      <div className="mt-5 space-y-2.5">
        {items.map((item, i) => (
          <button
            key={item}
            onClick={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
            aria-pressed={done[i]}
            className={`flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 md:px-5 ${
              done[i] ? 'border-ok/25 bg-ok/[0.06]' : 'border-line bg-white/[0.02] hover:border-white/20'
            }`}
          >
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
                done[i] ? 'border-ok bg-ok text-ink' : 'border-white/25 text-transparent'
              }`}
            >
              <AnimatePresence>
                {done[i] && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ duration: 0.18, ease: EASE }}
                  >
                    <Check size={13} strokeWidth={3.2} />
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
            <span
              className={`text-[14px] leading-snug transition-colors duration-200 md:text-[15px] ${
                done[i] ? 'text-mut line-through decoration-ok/50' : 'text-txt'
              }`}
            >
              {item}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-4 text-[12px] text-mut">
        Tip: each item maps to part of the API. Finish all five and you have a shippable Day {day}.
      </p>
    </section>
  )
}
