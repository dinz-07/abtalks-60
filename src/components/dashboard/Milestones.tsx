import { Flame, Gem, Lock, Rocket, Trophy, Zap } from 'lucide-react'
import { milestones, student } from '../../data/mock'
import { Reveal } from '../../lib/motion'
import { Eyebrow } from '../ui'

const icons: Record<string, typeof Flame> = { flame: Flame, zap: Zap, rocket: Rocket, gem: Gem, trophy: Trophy }

export default function Milestones() {
  const next = milestones.find((m) => student.currentDay < m.target)
  return (
    <section id="milestones" className="scroll-mt-20">
      <Reveal>
        <div className="flex items-end justify-between gap-4">
          <div>
            <Eyebrow>Achievements</Eyebrow>
            <h2 className="mt-2 font-display text-[22px] font-semibold tracking-tight text-txt md:text-3xl">
              Your milestones
            </h2>
          </div>
          {next && (
            <p className="shrink-0 text-[12px] text-mut">
              Next: <span className="font-semibold text-accent">{next.name}</span> in {next.target - student.currentDay}d
            </p>
          )}
        </div>
      </Reveal>

      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
        {milestones.map((m, i) => {
          const Icon = icons[m.icon]
          const achieved = student.currentDay >= m.target
          return (
            <Reveal key={m.id} delay={i * 0.07}>
              <div
                className={`relative h-full overflow-hidden rounded-2xl border p-4 transition-transform duration-300 hover:-translate-y-1 md:p-5 ${
                  achieved ? 'border-accent/30 bg-panel2' : 'border-line bg-panel'
                }`}
              >
                {achieved && (
                  <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/15 blur-2xl" />
                )}
                <div className="relative">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl md:h-12 md:w-12 ${
                      achieved
                        ? 'bg-gradient-to-br from-accent/30 to-accent2/30 text-accent shadow-[0_0_20px_rgba(62,224,255,0.25)]'
                        : 'bg-white/[0.04] text-white/25'
                    }`}
                  >
                    {achieved ? <Icon size={20} /> : <Lock size={16} />}
                  </span>
                  <p className={`mt-3 font-display text-[14px] font-semibold ${achieved ? 'text-txt' : 'text-white/35'}`}>
                    {m.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-mut">{m.desc}</p>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
