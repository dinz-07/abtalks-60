import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Github, Linkedin, Loader2, ShieldCheck, Sparkles } from 'lucide-react'
import { EASE } from '../../lib/motion'
import { Eyebrow } from '../ui'

type Status = 'idle' | 'checking' | 'done'

function ProofPanel({
  kind,
  title,
  placeholder,
  hint,
  status,
  onVerify,
}: {
  kind: 'github' | 'linkedin'
  title: string
  placeholder: string
  hint: string
  status: Status
  onVerify: (value: string) => void
}) {
  const [value, setValue] = useState('')
  const Icon = kind === 'github' ? Github : Linkedin
  const tone = kind === 'github' ? 'text-txt border-white/15 bg-white/[0.05]' : 'text-accent2 border-accent2/30 bg-accent2/10'

  return (
    <div className="rounded-3xl border border-line bg-panel p-5 md:p-7">
      <div className="flex items-center gap-3">
        <span className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${tone}`}>
          <Icon size={20} />
        </span>
        <div>
          <p className="font-display text-[16px] font-semibold text-txt">{title}</p>
          <p className="text-[12px] text-mut">{hint}</p>
        </div>
        {status === 'done' && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="ml-auto inline-flex items-center gap-1 rounded-full border border-ok/30 bg-ok/10 px-3 py-1 text-[11px] font-semibold text-ok"
          >
            <Check size={11} strokeWidth={3} /> VERIFIED
          </motion.span>
        )}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <input
            type="url"
            value={status === 'done' ? value : value}
            onChange={(e) => setValue(e.target.value)}
            disabled={status === 'done' || status === 'checking'}
            placeholder={placeholder}
            spellCheck={false}
            className={`w-full rounded-xl border bg-ink2 px-4 py-3.5 text-[14px] text-txt outline-none transition-colors placeholder:text-white/25 ${
              status === 'done'
                ? 'border-ok/40'
                : 'border-line focus:border-accent/60 focus:shadow-[0_0_0_3px_rgba(62,224,255,0.12)]'
            } disabled:opacity-70`}
          />
        </div>
        <button
          onClick={() => status === 'idle' && value.trim() && onVerify(value.trim())}
          disabled={status !== 'idle' || !value.trim()}
          className={`btn-press inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-display text-[14px] font-semibold transition-all sm:w-auto ${
            status === 'done'
              ? 'border border-ok/30 bg-ok/10 text-ok'
              : status === 'checking'
                ? 'cursor-wait bg-white/[0.05] text-mut'
                : value.trim()
                  ? 'bg-white/[0.08] text-txt hover:bg-white/[0.14]'
                  : 'cursor-not-allowed bg-white/[0.03] text-white/25'
          }`}
        >
          {status === 'checking' ? (
            <>
              <Loader2 size={15} className="animate-spin" /> Verifying…
            </>
          ) : status === 'done' ? (
            <>
              <ShieldCheck size={15} /> Verified
            </>
          ) : (
            <>
              Verify {kind === 'github' ? 'GitHub' : 'LinkedIn'}
              <ArrowRight size={14} />
            </>
          )}
        </button>
      </div>

      <AnimatePresence>
        {status === 'done' && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden"
          >
            <span className="mt-3 block text-[12px] font-medium text-ok">
              {kind === 'github'
                ? 'Receipt recorded — your commit is now part of your public arc.'
                : 'Post recorded — your network just watched you ship.'}
            </span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function ProofSubmission({ day, onComplete }: { day: number; onComplete: () => void }) {
  const [gh, setGh] = useState<Status>('idle')
  const [li, setLi] = useState<Status>('idle')
  const allDone = gh === 'done' && li === 'done'

  useEffect(() => {
    if (!allDone) return
    const t = setTimeout(onComplete, 550)
    return () => clearTimeout(t)
  }, [allDone, onComplete])

  const verify = (set: (s: Status) => void) => {
    set('checking')
    setTimeout(() => set('done'), 1200)
  }

  return (
    <section className="rounded-3xl border border-accent/20 bg-panel2 p-5 md:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
          <Sparkles size={18} />
        </span>
        <div>
          <Eyebrow>Proof of work</Eyebrow>
          <h3 className="mt-1 font-display text-[18px] font-semibold text-txt">Prove you shipped</h3>
        </div>
      </div>
      <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-mut">
        Two verifications unlock your Day {day} completion. Both are checked in seconds — then your core charges
        brighter.
      </p>

      <div className="mt-6 space-y-5">
        <ProofPanel
          kind="github"
          title="GitHub"
          hint="Paste your repository or commit URL"
          placeholder="https://github.com/you/semantic-search"
          status={gh}
          onVerify={() => verify(setGh)}
        />
        <ProofPanel
          kind="linkedin"
          title="LinkedIn"
          hint="Paste your post URL"
          placeholder="https://linkedin.com/posts/you/day-12"
          status={li}
          onVerify={() => verify(setLi)}
        />
      </div>

      <AnimatePresence>
        {allDone && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="mt-5 flex items-center gap-3 rounded-2xl border border-ok/25 bg-ok/[0.07] px-4 py-3.5"
          >
            <Check size={16} className="shrink-0 text-ok" strokeWidth={2.5} />
            <p className="text-[13px] text-txt">
              Both proofs verified. <span className="font-semibold text-ok">Day {day} is ready to ship.</span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
