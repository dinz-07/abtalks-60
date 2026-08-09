import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import TopBar from '../components/TopBar'
import BottomNav from '../components/BottomNav'
import HeroCard from '../components/dashboard/HeroCard'
import MissionCard from '../components/dashboard/MissionCard'
import ProgressTimeline from '../components/dashboard/ProgressTimeline'
import RecoveryDemo from '../components/dashboard/RecoveryDemo'
import Milestones from '../components/dashboard/Milestones'
import StandingCard from '../components/dashboard/StandingCard'

export default function Dashboard() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const el = document.querySelector(hash)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [hash])

  return (
    <div className="min-h-screen bg-ink text-txt">
      <TopBar />
      <main className="mx-auto max-w-6xl space-y-6 px-4 pb-32 pt-6 md:space-y-10 md:px-8 md:pt-10">
        <HeroCard />
        <MissionCard />
        <ProgressTimeline />
        <RecoveryDemo />
        <Milestones />
        <StandingCard />
        <div id="profile" className="scroll-mt-20" />
      </main>
      <BottomNav />
    </div>
  )
}
