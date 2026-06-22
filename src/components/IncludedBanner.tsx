const stats = [
  { value: '500+', label: 'Homes' },
  { value: '4.43â˜…', label: 'HomeViews Rating' },
  { value: '224', label: 'Verified Reviews' },
  { value: 'Zone 1', label: 'Location' },
]

export default function IncludedBanner() {
  return (
    <section className="bg-[#1a1a1a] text-white py-20">
      <div className="max-w-[1320px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Text */}
          <div>
            <p className="text-[#c1e000] uppercase tracking-[0.45em] text-[10px] font-semibold mb-4">
              Why Choose Nation
            </p>
            <h2
              className="text-4xl md:text-5xl font-light leading-tight mb-6"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              A New Standard<br />in London Living
            </h2>
            <p className="text-gray-400 leading-relaxed text-sm mb-8 max-w-md">
              Nation  is more than a place to live â€” it's a community. Managed by Greystar,
              the world's largest rental housing operator, you can trust that every detail is taken
              care of, from day one and beyond.
            </p>
            <ul className="space-y-3 text-sm text-gray-400">
              {[
                'All amenities included in your monthly rent',
                'Professional on-site management team',
                'Digital resident app for seamless living',
                'Pet-friendly building with dedicated facilities',
                'Flexible lease terms available',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-[#c1e000] mt-0.5 text-xs">âœ“</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Stats */}
          <div className="grid grid-cols-2 gap-px bg-white/10">
            {stats.map(({ value, label }) => (
              <div key={label} className="bg-[#1a1a1a] p-10 text-center">
                <p
                  className="text-5xl font-light text-white mb-2"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {value}
                </p>
                <p className="text-gray-500 text-xs uppercase tracking-[0.3em] font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
