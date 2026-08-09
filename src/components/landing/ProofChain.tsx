import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, Code2, FolderGit2, Linkedin, Rocket } from 'lucide-react'
import { Reveal } from '../../lib/motion'
import { Eyebrow } from '../ui'

const chain = [
  {
    icon: Code2,
    label: 'CODE',
    desc: 'You build something real, every single day.',
    accent: 'text-accent border-accent/30 bg-accent/10',
  },
  {
    icon: FolderGit2,
    label: 'GITHUB',
    desc: 'The commit history is the receipt. Public, verifiable, permanent.',
    accent: 'text-txt border-white/15 bg-white/[0.06]',
  },
  {
    icon: Linkedin,
    label: 'LINKEDIN',
    desc: 'One post a day. Your network watches the streak grow.',
    accent: 'text-accent2 border-accent2/30 bg-accent2/10',
  },
  {
    icon: Briefcase,
    label: 'PORTFOLIO',
    desc: 'Sixty projects. No \u201Cpassion projects\u201D claims — just links.',
    accent: 'text-ok border-ok/30 bg-ok/10',
  },
  {
    icon: Rocket,
    label: 'OPPORTUNITIES',
    desc: 'Recruiters find builders by what they ship, not what they promise.',
    accent: 'text-missed border-missed/40 bg-missed/10',
  },
]

export default function ProofChain() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 55, damping: 18 })

  return (
    <section id="proof" className="relative overflow-hidden">
      <div className="pointer-events-none absolute left-[-10%] bottom-0 h-80 w-80 rounded-full bg-accent2/8 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 md:px-8 md:py-32">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
          <div className="md:sticky md:top-28 md:self-start">
            <Reveal>
              <Eyebrow>Public proof</Eyebrow>
              <h2 className="mt-3 font-display text-[32px] font-semibold leading-[1.05] tracking-tight md:text-5xl">
                Your work should be the résumé.
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-mut md:text-base">
                GitHub is where the code lives. LinkedIn is where the world sees it. Combined, they become a live
                portfolio that compounds every single day.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8 rounded-2xl border border-line bg-panel p-5">
                <p className="text-[13px] leading-relaxed text-mut">
                  <span className="font-semibold text-txt">GitHub = receipts.</span> Every commit proves you can
                  build.
                  <br />
                  <br />
                  <span className="font-semibold text-txt">LinkedIn = proof.</span> Every post proves you can
                  communicate — and that you showed up, in public, for 60 days.
                </p>
              </div>
            </Reveal>
          </div>

          <div ref={ref} className="relative">
            <div className="absolute bottom-10 left-[27px] top-10 w-px bg-line" />
            <motion.div
              style={{ scaleY: fill }}
              className="absolute bottom-10 left-[27px] top-10 w-px origin-top bg-gradient-to-b from-accent via-accent2 to-ok shadow-[0_0_14px_rgba(62,224,255,0.5)]"
            />
            <div className="space-y-6 md:space-y-8">
              {chain.map((c, i) => (
                <Reveal key={c.label} delay={i * 0.1}>
                  <div className="flex items-start gap-5">
                    <span
                      className={`relative z-10 flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-2xl border ${c.accent}`}
                    >
                      <c.icon size={22} strokeWidth={2} />
                    </span>
                    <div className="flex-1 rounded-2xl border border-line bg-panel p-5">
                      <p className="font-display text-[13px] font-bold tracking-[0.28em] text-txt">{c.label}</p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-mut">{c.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
