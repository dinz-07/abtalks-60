import { tracks } from '../../data/mock'
import { Reveal } from '../../lib/motion'
import { Eyebrow } from '../ui'

export default function Tracks() {
  return (
    <section id="tracks" className="relative overflow-hidden py-20 md:py-32">
      <div className="pointer-events-none absolute right-[-10%] top-10 h-80 w-80 rounded-full bg-accent/8 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-4 md:px-8">
        <div className="flex items-end justify-between gap-4">
          <Reveal>
            <Eyebrow>Pick your lane</Eyebrow>
            <h2 className="mt-3 font-display text-[32px] font-semibold leading-[1.05] tracking-tight md:text-5xl">
              6 tracks. 60 missions each.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="hidden md:block">
            <p className="text-[12px] uppercase tracking-[0.2em] text-mut">Scroll →</p>
          </Reveal>
        </div>
      </div>

      <div className="mt-10 md:mt-14">
        <Reveal delay={0.1}>
          <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 md:px-[max(2rem,calc((100vw-72rem)/2+2rem))] md:pb-10">
            {tracks.map((t, i) => (
              <div
                key={t.name}
                className="group w-[240px] shrink-0 snap-start rounded-3xl border border-line bg-panel p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-[0_18px_50px_rgba(0,0,0,0.5)] md:w-[280px] md:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 font-display text-[15px] font-bold text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-ink">
                    {t.glyph}
                  </span>
                  <span className="font-display text-[13px] font-bold tracking-widest text-white/15">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[20px] font-semibold text-txt">{t.name}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-mut">{t.desc}</p>
                <div className="mt-6 h-[3px] overflow-hidden rounded-full bg-white/[0.06]">
                  <div className="h-full w-[8%] rounded-full bg-gradient-to-r from-accent to-accent2 opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
