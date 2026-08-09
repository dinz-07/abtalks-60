import { ArrowRight } from 'lucide-react'
import OrbCanvas from '../Orb/OrbCanvas'
import { Reveal } from '../../lib/motion'
import { Button } from '../ui'

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-line">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[130px]" />
      <div className="relative mx-auto max-w-4xl px-4 py-24 text-center md:py-36">
        <div className="mx-auto mb-8 h-28 w-28 md:h-36 md:w-36">
          <OrbCanvas progress={0.6} />
        </div>
        <Reveal>
          <h2 className="mx-auto max-w-2xl font-display text-[34px] font-semibold leading-[1.05] tracking-tight md:text-6xl">
            Your future self is built{' '}
            <span className="text-accent" style={{ textShadow: '0 0 40px rgba(62,224,255,0.4)' }}>
              one day at a time.
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-mut md:text-base">
            Sixty days from now, the version of you that shipped something every single day will exist. Start the
            loop today.
          </p>
        </Reveal>
        <Reveal delay={0.22}>
          <div className="mt-9 flex justify-center">
            <Button to="/dashboard" className="px-9 py-4 text-[16px]">
              Start Day 01
              <ArrowRight size={18} />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
