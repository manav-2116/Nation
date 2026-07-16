import mapsImg from '../assets/maps.png'

const legend = [
  { label: 'Parks & Green Spaces', color: '#4e7c62' },
  { label: 'Health & Wellbeing',   color: '#d9968a' },
  { label: 'Leisure',              color: '#c4973e' },
  { label: 'Eat & Drink',          color: '#c47878' },
  { label: 'Education',            color: '#7e9e9e' },
  { label: 'Transport',            color: '#3a7db5' },
  { label: 'All',                  color: '#1a1a1a' },
]

export default function Location() {
  return (
    <section className="bg-white overflow-hidden">
      <div className="max-w-[1320px] mx-auto">
        <div className="grid lg:grid-cols-[38%_62%]" style={{ minHeight: '640px' }}>

          {/* Left — heading, description, then legend directly below */}
          <div className="flex flex-col px-10 py-16">
            <h2
              className="text-4xl md:text-5xl font-light text-gray-900 mb-6 leading-snug"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Our Neighbourhoods
            </h2>
            <p className="text-gray-400 leading-relaxed text-sm max-w-md">
              Each Nation project is woven into the cultural tapestry of their neighbourhoods. Each
              apartment offers connection to a celebration of global flavours, local happenings, and
              rich history, creating a sense of belonging and connection. We blend community spirit
              with the privacy and security you value, ensuring that each living experience is as
              unique as the individuals who call Nation home.
            </p>

            {/* Legend — sits close below the paragraph */}
            <div className="grid grid-cols-3 gap-x-8 gap-y-4 mt-10">
              {legend.map(({ label, color }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <span
                    className="inline-block rounded-full flex-shrink-0"
                    style={{ width: 18, height: 18, backgroundColor: color }}
                  />
                  <span className="text-[11px] uppercase tracking-[0.1em] font-bold text-gray-800 leading-tight">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — full height map, no cropping */}
          <div className="relative">
            <img
              src={mapsImg}
              alt="Location map"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>

        </div>
      </div>
    </section>
  )
}
