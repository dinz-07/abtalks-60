import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { arcPoints } from '../../data/mock'
import { Reveal, EASE } from '../../lib/motion'
import { Eyebrow } from '../ui'

export default function Arc() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 45%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 60, damping: 20 })

  return (
    <section id="arc" className="relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-accent2/10 blur-[110px]" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 md:px-8 md:py-32">
        <div className="flex items-end justify-between gap-6">
          <div>
            <Reveal>
              <Eyebrow>The challenge</Eyebrow>
              <h2 className="mt-3 font-display text-[32px] font-semibold leading-[1.05] tracking-tight md:text-5xl">
                The Arc
              </h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-mut md:text-base">
                Sixty days of building turns a student into a developer — one visible commit at a time.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="hidden md:block">
            <p className="font-display text-[64px] font-bold leading-none text-txt">
              01<span className="text-accent">→</span>60
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-14 md:mt-20">
          <div className="absolute bottom-2 left-[19px] top-2 w-px bg-line md:left-1/2" />
          <motion.div
            style={{ scaleY: fill }}
            className="absolute bottom-2 left-[19px] top-2 w-px origin-top bg-gradient-to-b from-accent to-accent2 shadow-[0_0_16px_rgba(62,224,255,0.6)] md:left-1/2"
          />

          <div className="space-y-12 md:space-y-20">
            {arcPoints.map((p, i) => {
              const right = i % 2 === 1
              return (
                <Reveal key={p.day} delay={i * 0.08} y={30}>
                  <div className={`relative flex items-start gap-5 md:w-1/2 md:gap-0 ${right ? 'md:ml-auto md:pl-16' : 'md:pr-16 md:text-right md:flex-row-reverse'}`}>
                    <div className="relative z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-ink2 shadow-[0_0_24px_rgba(62,224,255,0.25)] md:absolute md:top-1 md:left-1/2 md:-translate-x-1/2">
                      <span className="h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_rgba(62,224,255,0.9)]" />
                    </div>
                    <div className="rounded-2xl border border-line bg-panel/80 p-5 backdrop-blur-sm md:p-6">
                      <p className="font-display text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
                        DAY {String(p.day).padStart(2, '0')}
                      </p>
                      <p className="mt-1.5 font-display text-[20px] font-semibold text-txt md:text-2xl">{p.label}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-mut md:text-[14px]">{p.desc}</p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={0.3} className="md:text-center">
            <motion.div
              className="mx-auto mt-16 inline-flex flex-col items-center gap-2 rounded-2xl border border-accent/25 bg-accent/5 px-6 py-4"
              whileInView={{ opacity: 1 }}
              initial={{ opacity: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <p className="font-display text-[26px] font-bold leading-none text-txt md:text-3xl">
                60<span className="text-accent">/</span>60
              </p>
              <p className="text-[12px] uppercase tracking-[0.24em] text-mut">A version of you that didn't quit</p>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
