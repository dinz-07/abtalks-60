import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { BookOpen, Rocket } from 'lucide-react'
import { Reveal } from '../../lib/motion'
import { Eyebrow } from '../ui'

export default function Problem() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const knob = useTransform(scrollYProgress, [0, 1], ['2%', '94%'])
  const learnDim = useTransform(scrollYProgress, [0, 0.5], [1, 0.25])
  const buildGlow = useTransform(scrollYProgress, [0.5, 1], [0.25, 1])

  return (
    <section id="problem" className="relative mx-auto max-w-6xl px-4 py-20 md:px-8 md:py-32">
      <Reveal>
        <Eyebrow>The problem</Eyebrow>
        <h2 className="mt-3 font-display text-[32px] font-semibold leading-[1.05] tracking-tight md:text-5xl">
          Most students <span className="text-mut">learn.</span>
          <br />
          Few students <span className="text-accent" style={{ textShadow: '0 0 32px rgba(62,224,255,0.4)' }}>
            ship.
          </span>
        </h2>
      </Reveal>

      <div ref={ref} className="mt-12 md:mt-16">
        <Reveal delay={0.1}>
          <div className="relative">
            <div className="h-[3px] w-full rounded-full bg-line" />
            <span className="absolute -left-1 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-white/25" />
            <span className="absolute -right-1 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_16px_rgba(62,224,255,0.8)]" />
            <motion.span
              style={{ left: knob }}
              className="absolute top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent shadow-[0_0_24px_rgba(62,224,255,0.7)]"
            >
              <Rocket size={14} className="text-ink" />
            </motion.span>
          </div>
          <div className="mt-2 flex justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-mut">Learning mode</span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-accent">Builder mode</span>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          <motion.div
            style={{ opacity: learnDim }}
            className="rounded-3xl border border-line bg-panel p-6 md:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05] text-mut">
                <BookOpen size={18} />
              </span>
              <p className="font-display text-[15px] font-semibold text-txt">The tutorial loop</p>
            </div>
            <ul className="mt-5 space-y-3 text-[14px] text-mut">
              <li>Watch another tutorial</li>
              <li>Copy the code, nod along</li>
              <li>Close the tab. Nothing shipped</li>
              <li>Nothing to show a recruiter</li>
            </ul>
          </motion.div>

          <motion.div
            style={{ opacity: buildGlow }}
            className="relative overflow-hidden rounded-3xl border border-accent/25 bg-panel p-6 md:p-8"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Rocket size={18} />
              </span>
              <p className="font-display text-[15px] font-semibold text-txt">The builder loop</p>
            </div>
            <ul className="mt-5 space-y-3 text-[14px] text-txt">
              <li>
                <span className="mr-2 text-accent">✓</span>Build something today
              </li>
              <li>
                <span className="mr-2 text-accent">✓</span>Push it to GitHub — public
              </li>
              <li>
                <span className="mr-2 text-accent">✓</span>Share the win on LinkedIn
              </li>
              <li>
                <span className="mr-2 text-accent">✓</span>Proof compounds daily
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
