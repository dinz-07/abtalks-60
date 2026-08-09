import { Component, Suspense, lazy, useState, type ReactNode } from 'react'
import type { ErrorInfo } from 'react'
import CssOrb from './CssOrb'

const EnergyCore = lazy(() => import('./EnergyCore'))

function supportsWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl'))
  } catch {
    return false
  }
}

class OrbErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(_error: Error, _info: ErrorInfo) {
    this.setState({ failed: true })
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

export default function OrbCanvas({
  progress = 0,
  charged = false,
  className = '',
}: {
  progress?: number
  charged?: boolean
  className?: string
}) {
  const [webgl] = useState(supportsWebGL)
  if (!webgl) return <CssOrb progress={progress} className={className} />
  const fallback = <CssOrb progress={progress} className={className} />
  return (
    <div className={className}>
      <Suspense fallback={fallback}>
        <OrbErrorBoundary fallback={fallback}>
          <EnergyCore progress={progress} charged={charged} />
        </OrbErrorBoundary>
      </Suspense>
    </div>
  )
}
