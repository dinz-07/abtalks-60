import { BadgeCheck, Hammer, Share2 } from 'lucide-react'
import { Reveal } from '../../lib/motion'
import { Eyebrow } from '../ui'

const steps = [
  {
    n: '01',
    icon: Hammer,
    title: 'BUILD',
    desc: 'Open today\u2019s mission. A real project, sized for one evening — not another tutorial.',
    accent: 'text-accent bg-accent/10 border-accent/25',
  },
  {
    n: '02',
    icon: BadgeCheck,
    title: 'PROVE',
    desc: 'Submit your GitHub proof. The system verifies your commit, repo, or pull request.',
    accent: 'text-accent2 bg-accent2/10 border-accent2/25',
  },
  {
    n: '03',
    icon: Share2,
    title: 'SHARE',
    desc: 'Publish your progress on LinkedIn. One post a day. Sixty public receipts.',
    accent: 'text-ok bg-ok/10 border-ok/25',
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-4 py-20 md:px-8 md:py-32">
      <Reveal className="text-center">
        <Eyebrow className="text-center">How it works</Eyebrow>
        <h2 className="mx-auto mt-3 max-w-xl font-display text-[32px] font-semibold leading-[1.05] tracking-tight md:text-5xl">
          One loop. Every single day.
        </h2>
      </Reveal>

      <div className="relative mx-auto mt-14 max-w-2xl md:mt-20">
        <div className="absolute bottom-6 left-[27px] top-6 w-px bg-line" />
        <div className="space-y-8 md:space-y-10">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.12}>
              <div className="relative flex items-start gap-5">
                <span
                  className={`relative z-10 flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-2xl border ${s.accent}`}
                >
                  <s.icon size={22} strokeWidth={2} />
                </span>
                <div className="flex-1 rounded-2xl border border-line bg-panel p-5 md:p-6">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-[13px] font-bold tracking-widest text-mut">{s.n}</span>
                    <h3 className="font-display text-[19px] font-semibold tracking-wide text-txt">{s.title}</h3>
                  </div>
                  <p className="mt-2 text-[14px] leading-relaxed text-mut">{s.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
