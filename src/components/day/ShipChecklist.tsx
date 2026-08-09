import { CheckCircle2 } from 'lucide-react'
import { Eyebrow } from '../ui'

export default function ShipChecklist({ items }: { items: string[] }) {
  return (
    <section className="rounded-3xl border border-line bg-panel p-5 md:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-ok/25 bg-ok/10 text-ok">
          <CheckCircle2 size={18} />
        </span>
        <div>
          <Eyebrow>Success criteria</Eyebrow>
          <h3 className="mt-1 font-display text-[18px] font-semibold text-txt">Ship checklist</h3>
        </div>
      </div>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-[14px] text-txt md:text-[15px]">
            <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-ok" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 rounded-xl border border-line bg-white/[0.03] p-3.5 text-[12px] leading-relaxed text-mut">
        All five must be true before you submit proof. The submission form checks GitHub and LinkedIn — the
        checklist keeps the work honest.
      </p>
    </section>
  )
}
