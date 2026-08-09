import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Hero from '../components/landing/Hero'
import Problem from '../components/landing/Problem'
import Arc from '../components/landing/Arc'
import HowItWorks from '../components/landing/HowItWorks'
import Tracks from '../components/landing/Tracks'
import ProofChain from '../components/landing/ProofChain'
import FinalCta from '../components/landing/FinalCta'

export default function Landing() {
  return (
    <div className="min-h-screen bg-ink text-txt">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Arc />
        <HowItWorks />
        <Tracks />
        <ProofChain />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}
