import { useState } from 'react'

import studioImg from '../assets/STUDIO.jpg'
import oneBedImg from '../assets/1 BEDROOM.jpg'
import twoBedImg from '../assets/2 BEDROOM.jpg'
import threeBedImg from '../assets/3 BEDROOM.jpg'


const apartments = [
  {
    type: 'STUDIO',
    price: 'PRICES FROM $590 PER WEEK',
    image: studioImg,
    available: true,
  },
  {
    type: 'ONE BED',
    price: 'PRICES FROM $600 PER WEEK',
    image: oneBedImg,
    available: true,
  },
  {
    type: 'TWO BED',
    price: 'PRICES FROM $740 PER WEEK',
    image: twoBedImg,
    available: true,
  },
  {
    type: 'THREE BED',
    price: 'PRICES FROM $1190 PER WEEK',
    image: threeBedImg,
    available: true,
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
            <p className="text-[13px] text-gray-400 leading-relaxed max-w-xl pt-8">
              Nation offers a wide range of benefits that help you enjoy your day-to-day with ease. From providing amenity rich apartment buildings and reliable services, to easy online portals and flexible term contracts that give back control to renters. 
            </p>
          </div>

          {/* Progress + Arrows */}
          <div className="hidden md:flex flex-row items-center gap-3 pb-2 flex-shrink-0">
            {/* Progress lines */}
            <div className="flex gap-2">
              {[0, 1].map((i) => (
                <button
                  key={i}
                  onClick={() => setActiveSlide(i)}
                  className="h-[4px] transition-all"
                  style={{
                    width: activeSlide === i ? '300px' : '100px',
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
                className="w-10 h-10 flex items-center justify-center text-white text-base transition-colors disabled:opacity-40"
                style={{ backgroundColor: '#6b6b55' }}
              >
                ‹
              </button>
              <button
                onClick={goNext}
                disabled={activeSlide >= apartments.length - 3}
                className="w-10 h-10 flex items-center justify-center text-white text-base transition-colors disabled:opacity-40"
                style={{ backgroundColor: '#6b6b55' }}
              >
                ›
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
                  backgroundColor: '#000',
                  transition: 'none',
                  overflow: 'hidden',
                }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Background image */}
                <img
                  src={apt.image}
                  alt={apt.type}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-in-out"
                  style={{
                    transform: hoveredIndex === i ? 'scale(0.94)' : 'scale(1)',
                  }}
                />

                {/* Gradient */}
                <div
                  className="absolute inset-0 transition-all duration-500"
                  style={{
                    background:
                      hoveredIndex === i
                        ? 'linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0.12) 100%)'
                        : 'linear-gradient(to top, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.18) 50%, rgba(0,0,0,0) 100%)',
                  }}
                />

                {/* Text + CTAs: outer centers the block; inner slides from bottom to center on hover */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 text-white">
                  <div
                    className="flex flex-col items-center w-full transition-transform duration-500 ease-in-out"
                    style={{
                      transform: hoveredIndex === i ? 'translateY(0)' : 'translateY(78%)',
                    }}
                  >
                    {/* Type label */}
                    <p
                      className="text-[44px] uppercase tracking-[0.06em] font-semibold leading-none mb-1 text-white"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {apt.type}
                    </p>

                    {/* "apartments" large serif italic */}
                    <h3
                      className="text-[60px] leading-none font-light text-white mb-7"
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontStyle: 'italic',
                      }}
                    >
                      apartments
                    </h3>

                    {/* Price */}
                    <p
                      className="text-[14px] uppercase tracking-[0.15em] text-white mt-3 mb-0"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {apt.price}
                    </p>

                    {/* Hover buttons — invisible in default; clipped below card by overflow:hidden */}
                    <div
                      className="flex flex-col items-center gap-5 transition-all duration-300"
                      style={{
                        opacity: hoveredIndex === i ? 1 : 0,
                        transform: hoveredIndex === i ? 'translateY(0)' : 'translateY(10px)',
                      }}
                    >
                      <a
                        href="#"
                        className="px-12 py-4 rounded-full text-[13px] uppercase tracking-[0.2em] font-bold text-black transition-opacity hover:opacity-90"
                      >
                        {apt.available ? 'Find Your Home' : 'Join Waitlist'}
                      </a>
                      {apt.available && (
                        <a
                          href="#"
                          className="text-[13px] uppercase tracking-[0.2em] text-white font-semibold border-b border-white pb-0.5 hover:text-gray-200 transition-colors"
                        >
                          More Details
                        </a>
                      )}
                    </div>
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
          className="w-12 h-12 flex items-center justify-center text-white text-lg disabled:opacity-40"
          style={{ backgroundColor: '#6b6b55' }}
        >
          ‹
        </button>
        <button
          onClick={goNext}
          disabled={activeSlide >= apartments.length - 1}
          className="w-12 h-12 flex items-center justify-center text-white text-lg disabled:opacity-40"
          style={{ backgroundColor: '#6b6b55' }}
        >
          ›
        </button>
      </div>
    </section>
  )
}
