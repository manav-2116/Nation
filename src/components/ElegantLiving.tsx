import elegantLiving from '../assets/elegantLiving.png'

export default function ElegantLiving() {
  return (
    <section className="relative w-full flex items-center justify-center" style={{ height: '110vh' }}>

      {/* Background image */}
      <img
        src={elegantLiving}
        alt="Elegant living"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.45)' }} />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            lineHeight: 1.05,
          }}
        >
          <span
            className="block text-white uppercase"
            style={{ fontSize: 'clamp(36px, 6vw, 88px)', fontWeight: 900 }}
          >
            READY TO EXPERIENCE
          </span>
          <span
            className="block text-white"
            style={{ fontSize: 'clamp(34px, 5.8vw, 84px)', fontWeight: 300, fontStyle: 'italic' }}
          >
            elegant living?
          </span>
        </h2>

        <div className="mt-10">
          <button
            className="rounded-full font-bold uppercase transition-transform duration-200 hover:scale-105"
            style={{
              backgroundColor: '#000000',
              color: '#ffffff',
              fontSize: '11px',
              letterSpacing: '0.28em',
              padding: '16px 36px',
            }}
          >
            Book a Tour
          </button>
        </div>
      </div>

    </section>
  )
}
