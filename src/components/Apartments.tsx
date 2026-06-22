import { useState } from 'react'

const GREEN = '#c1e000'

const apartments = [
  {
    type: 'STUDIO',
    price: 'PRICES FROM £2,685 PER MONTH',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900&q=80',
    available: true,
  },
  {
    type: 'ONE BED',
    price: 'PRICES FROM £3,440 PER MONTH',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=900&q=80',
    available: true,
  },
  {
    type: 'TWO BED',
    price: 'PRICES FROM £4,060 PER MONTH',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900&q=80',
    available: true,
  },
  {
    type: 'THREE BED',
    price: 'PRICES FROM £5,600 PER MONTH',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=80',
    available: false,
  },
]

export default function Apartments() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [activeSlide, setActiveSlide] = useState(0)

  const goNext = () => setActiveSlide((p) => Math.min(p + 1, apartments.length - 3))
  const goPrev = () => setActiveSlide((p) => Math.max(p - 1, 0))

  return (
    <section className="bg-white overflow-hidden" style={{ paddingTop: '72px', paddingBottom: '80px' }}>
      {/* Header */}
      <div className="max-w-[1320px] mx-auto px-6 mb-10">
        <div className="flex items-end justify-between gap-10">
          <div className="max-w-2xl">
            <p
              className="text-[11px] uppercase tracking-[0.35em] text-gray-400 mb-3"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Find Your New Home
            </p>
            <h2
              className="text-[70px] leading-none font-light text-gray-900 mb-5"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: 'italic',
                letterSpacing: '-0.01em',
              }}
            >
              our apartments
            </h2>
            <p className="text-[13px] text-gray-400 leading-relaxed max-w-xl">
              Find room to bloom in our apartments, designed for city living without compromise.
              Complete with bespoke furniture and refined interiors, our spacious homes are available
              to rent furnished or unfurnished.
            </p>
          </div>

          {/* Progress + Arrows */}
          <div className="hidden md:flex flex-col items-end gap-4 pb-2 flex-shrink-0">
            {/* Progress lines */}
            <div className="flex gap-1.5">
              {[0, 1].map((i) => (
                <button
                  key={i}
                  onClick={() => setActiveSlide(i)}
                  className="h-[2px] transition-all"
                  style={{
                    width: activeSlide === i ? '52px' : '26px',
                    backgroundColor: activeSlide === i ? '#1a1a1a' : '#d1d5db',
                  }}
                />
              ))}
            </div>
            {/* Arrow buttons */}
            <div className="flex gap-1">
              <button
                onClick={goPrev}
                disabled={activeSlide === 0}
                className="w-10 h-10 flex items-center justify-center text-white text-sm transition-colors disabled:opacity-30"
                style={{ backgroundColor: '#1a1a1a' }}
              >
                ←
              </button>
              <button
                onClick={goNext}
                disabled={activeSlide >= apartments.length - 3}
                className="w-10 h-10 flex items-center justify-center text-white text-sm transition-colors disabled:opacity-30"
                style={{ backgroundColor: '#1a1a1a' }}
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Cards Carousel */}
      <div className="px-6">
        <div className="overflow-hidden">
          <div
            className="flex gap-3 transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(calc(${activeSlide} * (-33.333% - 4px)))` }}
          >
            {apartments.map((apt, i) => (
              <div
                key={apt.type}
                className="relative flex-shrink-0 cursor-pointer select-none"
                style={{
                  width: 'calc(33.333% - 8px)',
                  aspectRatio: '3/4',
                  outline: hoveredIndex === i ? `4px solid ${GREEN}` : '4px solid transparent',
                  transition: 'outline 0.2s ease',
                }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Background image */}
                <img
                  src={apt.image}
                  alt={apt.type}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Gradient */}
                <div
                  className="absolute inset-0 transition-all duration-300"
                  style={{
                    background:
                      hoveredIndex === i
                        ? 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.4) 55%, rgba(0,0,0,0.05) 100%)'
                        : 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0) 100%)',
                  }}
                />

                {/* Text + CTAs */}
                <div className="absolute bottom-0 left-0 right-0 px-7 pb-8 text-white">
                  {/* Type label */}
                  <p
                    className="text-[11px] uppercase tracking-[0.35em] font-semibold mb-0.5 text-white/80"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {apt.type}
                  </p>

                  {/* "apartments" large serif italic */}
                  <h3
                    className="text-[52px] leading-none font-light text-white mb-2"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontStyle: 'italic',
                    }}
                  >
                    apartments
                  </h3>

                  {/* Price */}
                  <p
                    className="text-[10px] uppercase tracking-[0.2em] text-white/65 mb-7"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {apt.price}
                  </p>

                  {/* Hover buttons */}
                  <div
                    className="flex flex-col items-center gap-3 transition-all duration-300"
                    style={{
                      opacity: hoveredIndex === i ? 1 : 0,
                      transform: hoveredIndex === i ? 'translateY(0)' : 'translateY(8px)',
                    }}
                  >
                    <a
                      href="#"
                      className="px-10 py-3 rounded-full text-[11px] uppercase tracking-[0.2em] font-bold text-black transition-opacity hover:opacity-90"
                      style={{ backgroundColor: GREEN }}
                    >
                      {apt.available ? 'Find Your Home' : 'Join Waitlist'}
                    </a>
                    {apt.available && (
                      <a
                        href="#"
                        className="text-[11px] uppercase tracking-[0.2em] text-white font-semibold border-b border-white pb-0.5 hover:text-gray-200 transition-colors"
                      >
                        More Details
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile navigation */}
      <div className="md:hidden flex justify-center gap-2 mt-6">
        <button
          onClick={goPrev}
          disabled={activeSlide === 0}
          className="w-10 h-10 flex items-center justify-center text-white text-sm disabled:opacity-30"
          style={{ backgroundColor: '#1a1a1a' }}
        >
          ←
        </button>
        <button
          onClick={goNext}
          disabled={activeSlide >= apartments.length - 1}
          className="w-10 h-10 flex items-center justify-center text-white text-sm disabled:opacity-30"
          style={{ backgroundColor: '#1a1a1a' }}
        >
          →
        </button>
      </div>
    </section>
  )
}
