import { Link } from 'react-router-dom'
import Logo from './Logo'
import { ScrollTo } from './ui'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-[14px] leading-relaxed text-mut">
              60 days. 60 builds. One version of you that didn't quit.
            </p>
          </div>
          <div className="flex gap-14">
            <div>
              <p className="mb-3 font-display text-[12px] font-semibold uppercase tracking-[0.2em] text-mut">Product</p>
              <ul className="space-y-2.5 text-[14px]">
                <li>
                  <Link to="/dashboard" className="inline-block py-1.5 text-mut transition-colors hover:text-txt">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/day/12" className="inline-block py-1.5 text-mut transition-colors hover:text-txt">
                    Day 12 Mission
                  </Link>
                </li>
                <li>
                  <ScrollTo id="arc" className="inline-block py-1.5 text-mut transition-colors hover:text-txt">
                    The Arc
                  </ScrollTo>
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-3 font-display text-[12px] font-semibold uppercase tracking-[0.2em] text-mut">Challenge</p>
              <ul className="space-y-2.5 text-[14px]">
                <li>
                  <ScrollTo id="tracks" className="inline-block py-1.5 text-mut transition-colors hover:text-txt">
                    Tracks
                  </ScrollTo>
                </li>
                <li>
                  <ScrollTo id="how" className="inline-block py-1.5 text-mut transition-colors hover:text-txt">
                    How it works
                  </ScrollTo>
                </li>
                <li>
                  <ScrollTo id="proof" className="inline-block py-1.5 text-mut transition-colors hover:text-txt">
                    Public proof
                  </ScrollTo>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-[12px] text-mut sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ABTalks. Built for builders.</p>
          <p>Consistency → Momentum → Proof → Growth</p>
        </div>
      </div>
    </footer>
  )
}
