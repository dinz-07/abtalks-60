import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import PageShell from './components/PageShell'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Day from './pages/Day'

export default function App() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageShell><Landing /></PageShell>} />
        <Route path="/dashboard" element={<PageShell><Dashboard /></PageShell>} />
        <Route path="/day/:id" element={<PageShell><Day /></PageShell>} />
        <Route path="*" element={<PageShell><Landing /></PageShell>} />
      </Routes>
    </AnimatePresence>
  )
}
