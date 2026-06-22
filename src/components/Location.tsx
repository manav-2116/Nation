const distances = [
  { place: 'Battersea Power Station', time: '5 min walk', icon: 'âš¡' },
  { place: ' Tube (Northern Line)', time: '3 min walk', icon: 'ðŸš‡' },
  { place: 'Vauxhall Station (Victoria / National Rail)', time: '8 min walk', icon: 'ðŸš‚' },
  { place: 'Central London (Charing Cross)', time: '12 min by tube', icon: 'ðŸ™ï¸' },
  { place: 'Heathrow Airport', time: '35 min by tube', icon: 'âœˆï¸' },
]

export default function Location() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1320px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p className="text-[#c1e000] uppercase tracking-[0.45em] text-[10px] font-semibold mb-4">
              Zone 1 Living
            </p>
            <h2
              className="text-4xl md:text-5xl font-light text-gray-900 mb-6 leading-snug"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Central London<br />at Your Doorstep
            </h2>
            <p className="text-gray-400 leading-relaxed text-sm mb-8 max-w-md">
              Perfectly positioned on  Lane along the South Bank of the Thames, Nation sits
              between the iconic Battersea Power Station and the vibrant Vauxhall district. With two
              Northern Line stations within walking distance, the whole of London is effortlessly
              within reach.
            </p>

            {/* Distance list */}
            <ul className="space-y-0 mb-10">
              {distances.map(({ place, time, icon }) => (
                <li
                  key={place}
                  className="flex items-center justify-between py-4 border-b border-gray-100 gap-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-base">{icon}</span>
                    <span className="text-gray-700 text-sm">{place}</span>
                  </div>
                  <span className="text-[#c1e000] text-xs font-semibold uppercase tracking-wide whitespace-nowrap">
                    {time}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-gray-900 border-b border-gray-900 pb-0.5 hover:text-[#c1e000] hover:border-[#c1e000] transition-colors font-semibold"
            >
              Open in Google Maps â†’
            </a>
          </div>

          {/* Map */}
          <div className="relative overflow-hidden bg-gray-100 shadow-lg" style={{ aspectRatio: '1/1' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1242.4!2d-0.1285!3d51.4853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48760548dda3de11%3A0x1a0782e2a59d7bde!2sNine%20Elms%20Ln%2C%20London!5e0!3m2!1sen!2suk!4v1703000000000!5m2!1sen!2suk"
              width="100%"
              height="100%"
              style={{ border: 0, position: 'absolute', inset: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Nation  Location"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
