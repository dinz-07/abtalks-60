import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown, Flame, Zap } from 'lucide-react'
import OrbCanvas from '../Orb/OrbCanvas'
import { Button, Eyebrow, ScrollTo } from '../ui'
import { student } from '../../data/mock'
import { EASE } from '../../lib/motion'

const stats = [
  { value: '1,240', label: 'active builders' },
  { value: '60', label: 'days, one loop' },
  { value: '6', label: 'tracks to choose' },
  { value: '100%', label: 'public proof' },
]

export default function Hero() {
  const reduced = useReducedMotion()
  return (
    <section className="relative overflow-hidden">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-32 right-[-20%] h-[420px] w-[420px] rounded-full bg-accent/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-[-30%] h-[360px] w-[360px] rounded-full bg-accent2/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 pb-16 pt-28 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-6 md:px-8 md:pb-24 md:pt-36">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <Eyebrow>ABTalks · The 60-Day Coding Challenge</Eyebrow>
          </motion.div>

          <h1 className="mt-5 font-display text-[44px] font-bold leading-[0.98] tracking-tight md:text-[76px]">
            <motion.span
              className="block text-txt"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
            >
              60 DAYS.
            </motion.span>
            <motion.span
              className="text-stroke block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: EASE }}
            >
              60 BUILDS.
            </motion.span>
            <motion.span
              className="block text-accent"
              style={{ textShadow: '0 0 42px rgba(62,224,255,0.45)' }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: EASE }}
            >
              DON'T BREAK THE STREAK.
            </motion.span>
          </h1>

          <motion.p
            className="mt-6 max-w-md text-[16px] leading-relaxed text-mut md:text-[17px]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: EASE }}
          >
            Build every day. Ship real projects. Prove your progress publicly — on GitHub and LinkedIn. Sixty days
            from now, you won't recognize yourself.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.44, ease: EASE }}
          >
            <Button to="/dashboard" className="px-7 py-4 text-[15px]">
              Start the 60-Day Challenge
              <ArrowRight size={17} />
            </Button>
            <ScrollTo
              id="arc"
              className="btn-press inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white/[0.03] px-7 py-4 font-display text-[15px] font-semibold leading-none text-txt transition-colors hover:border-white/20 hover:bg-white/[0.06]"
            >
              Explore the Challenge
            </ScrollTo>
          </motion.div>
        </div>

        <motion.div
          className="relative mx-auto aspect-square w-full max-w-[340px] md:max-w-[480px]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: EASE }}
        >
          <span
            aria-hidden
            className="text-stroke pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[190px] font-bold leading-none md:text-[240px]"
          >
            60
          </span>
          <OrbCanvas progress={0.2} className="absolute inset-[6%]" />
          <motion.div
            className="absolute -left-2 top-[10%] rounded-xl border border-line bg-ink2/90 px-3 py-2 backdrop-blur-md"
            animate={reduced ? {} : { y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <p className="font-display text-[11px] font-semibold tracking-widest text-mut">DAY 01</p>
            <p className="mt-0.5 flex items-center gap-1 text-[12px] font-medium text-txt">
              <Zap size={11} className="text-accent" /> Ignition
            </p>
          </motion.div>
          <motion.div
            className="absolute bottom-[12%] right-[-2px] rounded-xl border border-line bg-ink2/90 px-3 py-2 backdrop-blur-md"
            animate={reduced ? {} : { y: [0, 8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            <p className="font-display text-[11px] font-semibold tracking-widest text-mut">DAY 60</p>
            <p className="mt-0.5 flex items-center gap-1 text-[12px] font-medium text-txt">
              <Flame size={11} className="text-missed" /> Fully charged
            </p>
          </motion.div>
          <motion.div
            className="absolute left-[8%] bottom-[4%] flex items-center gap-1.5 rounded-full border border-missed/30 bg-missed/10 px-3 py-1.5 backdrop-blur-md"
            animate={reduced ? {} : { y: [0, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          >
            <Flame size={12} className="text-missed" />
            <span className="text-[11px] font-semibold text-missed">{student.streak}-day streak</span>
          </motion.div>
          <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <span className="sr-only">The progress core charges every day you ship.</span>
          </p>
        </motion.div>
      </div>

      <motion.div
        className="relative mx-auto max-w-6xl px-4 md:px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
      >
        <div className="grid grid-cols-2 gap-y-6 border-t border-line py-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <p className="font-display text-2xl font-bold text-txt md:text-3xl">{s.value}</p>
              <p className="mt-1 text-[12px] uppercase tracking-[0.16em] text-mut">{s.label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="flex justify-center pb-8 pt-2">
        <ScrollTo id="problem" ariaLabel="Scroll down" className="p-2 text-mut transition-colors hover:text-txt">
          <ChevronDown size={20} />
        </ScrollTo>
      </div>
    </section>
  )
}
