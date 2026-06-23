import { useEffect, useState } from 'react'
import logo from '../assets/logo.svg'

export default function SplashScreen({ onDone }: { onDone: () => void }) {
  const [fading, setFading] = useState(false)

  useEffect(() => {
    // start fade-out at 2.5s, fully gone by 3s
    const fadeTimer = setTimeout(() => setFading(true), 2000)
    const doneTimer = setTimeout(() => onDone(), 2500)
    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(doneTimer)
    }
  }, [onDone])

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: '#0a0a0a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: fading ? 'translateY(-100%)' : 'translateY(0)',
        transition: 'transform 0.7s cubic-bezier(0.76, 0, 0.24, 1)',
        pointerEvents: fading ? 'none' : 'all',
      }}
    >
      <img
        src={logo}
        alt="Nation"
        style={{ width: 'clamp(500px, 70vw, 850px)', filter: 'invert(1)' }}
      />
    </div>
  )
}
