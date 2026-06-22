import heroBg from '../assets/10-Website_Loop_1.mp4'
import { MessageSquare } from 'lucide-react'

export default function Hero() {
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

      {/* Border frame â€” starts below the 64px fixed navbar */}
      <div
        className="absolute left-0 right-0 bottom-0 pointer-events-none z-20"
        style={{ top: 64, border: '12px solid #f5e100' }}
      />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 select-none">
        <p className="text-white/90 uppercase tracking-[0.25em] text-[13px] mb-8 max-w-xl leading-relaxed">
          Feel at home from the first day you move in with spaces that help you flow, grow and connect.
        </p>

        <h1
          className="text-[#f5e100] leading-[0.9] mb-10"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 'clamp(4rem, 11vw, 9rem)',
            fontWeight: 300,
            letterSpacing: '-0.01em',
          }}
        >
          Welcome to Nation.
        </h1>

        <a
          href="#"
          className="inline-flex items-center gap-3 border-b-2 border-[#f5e100] uppercase tracking-[0.35em] text-[13px] font-bold pb-1 hover:opacity-80 transition-opacity duration-300"
          style={{ color: '#ffffff' }}
        >
          Book a Tour <span className="text-base leading-none">&rarr;</span>
        </a>
      </div>

      {/* Floating action button */}
      <button
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-[#f5e100] flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200"
        aria-label="Chat"
      >
        <MessageSquare size={18} className="text-black" />
      </button>
    </section>
  )
}
