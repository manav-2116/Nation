import { useState, useEffect } from 'react'
import { MessageSquare } from 'lucide-react'
import heroBg from '../assets/10-Website_Loop_1.mp4'
import aiVideo from '../assets/ai_image.mov'

// phase 0 = message icon, phase 1 = circular video, phase 2 = expanded pill
export default function Hero() {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase(prev => (prev + 1) % 3)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black">
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={heroBg}
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Dark overlay so text stays readable */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Border frame — starts below the 64px fixed navbar */}
      <div
        className="absolute left-0 right-0 bottom-0 pointer-events-none z-20"
        style={{ top: 64, border: '12px solid #000000' }}
      />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 select-none">
        <p className="text-white/90 uppercase tracking-[0.25em] text-[13px] mb-8 max-w-xl leading-relaxed">
        World's fastest build to rent platform
        </p>

        <h1
          className="text-[#000000] leading-[0.9] mb-10"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 'clamp(4rem, 11vw, 9rem)',
            fontWeight: 300,
            letterSpacing: '-0.01em',
          }}
        >
          Search to Sleep in 5 minutes
        </h1>

        <a
          href="#"
          className="inline-flex items-center gap-3 border-b-2 border-[#000000] uppercase tracking-[0.35em] text-[13px] font-bold pb-1 hover:opacity-80 transition-opacity duration-300"
          style={{ color: '#ffffff' }}
        >
          Book a Tour <span className="text-base leading-none">&rarr;</span>
        </a>
      </div>

      {/* Floating button — cycles: message icon → circular video → expanded pill */}
      <button
        onClick={() => setPhase(prev => (prev + 1) % 3)}
        aria-label="Chat"
        style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 50,
          backgroundColor: '#7C3AED',
          borderRadius: 9999,
          height: 64,
          width: phase === 2 ? 420 : 64,
          transition: 'width 0.55s cubic-bezier(0.4, 0, 0.2, 1)',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 32px rgba(0,0,0,0.22)',
          cursor: 'pointer',
          border: 'none',
          flexShrink: 0,
        }}
      >
        {/* Phase 0 — message icon */}
        <span
          style={{
            position: 'absolute',
            display: 'flex',
            opacity: phase === 0 ? 1 : 0,
            transform: phase === 0 ? 'scale(1)' : 'scale(0.6)',
            transition: 'opacity 0.2s, transform 0.2s',
            pointerEvents: 'none',
          }}
        >
          <MessageSquare size={22} color="#ffffff" strokeWidth={2} />
        </span>

        {/* Phase 1 — circular looping video */}
        <span
          style={{
            position: 'absolute',
            inset: 0,
            opacity: phase === 1 ? 1 : 0,
            transition: 'opacity 0.3s',
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <video
            src={aiVideo}
            autoPlay
            muted
            loop
            playsInline
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: 9999,
              transform: 'scale(1.5)',
            }}
          />
        </span>

        {/* Phase 2 — expanded pill with text + small video */}
        <span
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            paddingLeft: 28,
            paddingRight: 12,
            opacity: phase === 2 ? 1 : 0,
            transition: phase === 2 ? 'opacity 0.2s 0.3s' : 'opacity 0.15s',
            pointerEvents: 'none',
            width: '100%',
          }}
        >
          <span
            style={{
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: '0.13em',
              textTransform: 'uppercase',
              color: '#ffffff',
              fontFamily: "'Inter', sans-serif",
              flex: 1,
            }}
          >
            Let me help you find your new home
          </span>
          {/* AI video in place of the emoji */}
          <span
            style={{
              width: 44,
              height: 44,
              borderRadius: 9999,
              overflow: 'hidden',
              flexShrink: 0,
              border: '2px solid rgba(255,255,255,0.4)',
            }}
          >
            <video
              src={aiVideo}
              autoPlay
              muted
              loop
              playsInline
              style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.5)' }}
            />
          </span>
        </span>
      </button>
    </section>
  )
}
