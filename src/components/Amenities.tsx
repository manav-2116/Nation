import { useState } from 'react'

const amenities = [
  {
    title: 'Two Rooftop Pools',
    description:
      'Enjoy a dip in one of our two stunning rooftop pools while soaking in panoramic views across the London skyline. Open to residents year-round, heated and beautifully lit in the evenings.',
    image: 'https://images.unsplash.com/photo-1571055107559-3e67626fa8be?w=1000&q=80',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path d="M3 10c0-3.866 3.582-7 8-7s8 3.134 8 7c0 4-2 6-8 9-6-3-8-5-8-9z" />
      </svg>
    ),
  },
  {
    title: '24-Hour Gym & Classes',
    description:
      'A fully equipped state-of-the-art fitness centre available around the clock. Dedicated studio spaces host daily classes â€” from yoga and pilates to spin and HIIT â€” included in your rent.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000&q=80',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path d="M6.5 6.5h11M6.5 17.5h11M4 12h16M9 8.5V4m6 4.5V4M9 19.5V15m6 4.5V15" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Co-Working Spaces',
    description:
      'Beautifully designed co-working lounges and bookable private meeting rooms with high-speed connectivity â€” everything you need to work productively without leaving home.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1000&q=80',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <rect x="3" y="5" width="18" height="13" rx="1" />
        <path d="M8 21h8M12 18v3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Sky Bar & Lounge',
    description:
      'Perched atop Nation , our exclusive Sky Bar & Lounge is the perfect setting for entertaining guests or enjoying a well-deserved evening cocktail with sweeping city views.',
    image: 'https://images.unsplash.com/photo-1560624052-449f5ddf0c31?w=1000&q=80',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path d="M8 3h8l-1 8H9L8 3zM6 21h12M12 11v10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Private Dining',
    description:
      'Host unforgettable dinner parties in our sophisticated private dining rooms, complete with professional kitchen facilities and optional catering services for your event.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000&q=80',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Resident Events',
    description:
      'From rooftop cinema evenings and sommelier wine tastings to seasonal workshops and festive celebrations, our dedicated events team curates a vibrant calendar of activities year-round.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1000&q=80',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path d="M8 7V3m8 4V3M3 11h18M5 5h14a2 2 0 012 2v13a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Pet Spa',
    description:
      'Your four-legged companions deserve the best too. Our dedicated pet spa offers professional grooming services, ensuring your pets receive the same level of care and attention as you do.',
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1000&q=80',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path d="M12 17c-2 0-5-1-5-4 0-2 2-3 5-3s5 1 5 3c0 3-3 4-5 4z" />
        <circle cx="8" cy="9" r="2" />
        <circle cx="16" cy="9" r="2" />
      </svg>
    ),
  },
  {
    title: 'Roof Terrace',
    description:
      'Step outside onto our expansive landscaped roof terrace â€” a tranquil green escape above the city, perfect for morning coffee, outdoor yoga, or simply unwinding in the sunshine.',
    image: 'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=1000&q=80',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path d="M3 21h18M5 21V9l7-6 7 6v12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export default function Amenities() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = amenities[activeIndex]

  return (
    <section className="py-24 bg-[#f2ede6]">
      <div className="max-w-[1320px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#c1e000] uppercase tracking-[0.45em] text-[10px] font-semibold mb-4">
            Residents Only
          </p>
          <h2
            className="text-4xl md:text-5xl font-light text-gray-900 mb-5"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Everything Included
          </h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto leading-relaxed">
            At Nation , an unparalleled suite of amenities is included in your monthly rent â€”
            because extraordinary living shouldn't come at an extra cost.
          </p>
        </div>

        {/* Feature Display */}
        <div className="grid lg:grid-cols-2 gap-0 mb-10 bg-white shadow-sm overflow-hidden">
          {/* Image */}
          <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
            <img
              key={activeIndex}
              src={active.image}
              alt={active.title}
              className="w-full h-full object-cover transition-opacity duration-500"
            />
          </div>

          {/* Text */}
          <div className="flex flex-col justify-center p-10 lg:p-14">
            <div className="text-[#c1e000] mb-5">{active.icon}</div>
            <h3
              className="text-3xl font-light text-gray-900 mb-5"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {active.title}
            </h3>
            <p className="text-gray-400 leading-relaxed mb-8 text-sm">{active.description}</p>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[#c1e000] hover:text-[#a8d000] transition-colors font-semibold border-b border-[#c1e000] pb-0.5 w-fit"
            >
              Learn More â†’
            </a>
          </div>
        </div>

        {/* Amenity Selector Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {amenities.map((amenity, i) => (
            <button
              key={amenity.title}
              onClick={() => setActiveIndex(i)}
              className={`p-4 text-left transition-all duration-200 flex flex-col gap-2 ${
                activeIndex === i
                  ? 'bg-[#c1e000] text-white'
                  : 'bg-white text-gray-500 hover:bg-gray-50'
              }`}
            >
              <span
                className={`${activeIndex === i ? 'text-white' : 'text-[#c1e000]'}`}
              >
                {amenity.icon}
              </span>
              <span className="text-[10px] font-semibold leading-tight uppercase tracking-wide">
                {amenity.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
