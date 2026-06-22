import { useState } from 'react'

const GREEN = '#c1e000'

const bedTypes = ['Studio', '1 Bed', '2 Bed', '3 Bed']

export default function SearchWidget() {
  const [selected, setSelected] = useState<string[]>([])
  const [price, setPrice] = useState(8000)

  const toggleBed = (type: string) => {
    setSelected((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    )
  }

  return (
    <section className="bg-[#f2ede6]">
      <div className="max-w-[1320px] mx-auto px-6 py-14">
        <h2
          className="text-center text-3xl md:text-4xl font-light text-gray-900 mb-10"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          Find Your Perfect Home
        </h2>

        <div className="bg-white shadow-xl p-8 md:p-10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-10">
            {/* Bedroom Types */}
            <div className="flex-1">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-3 font-medium">
                Bedrooms
              </p>
              <div className="flex flex-wrap gap-2">
                {bedTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => toggleBed(type)}
                    className={`px-5 py-2.5 text-sm border transition-all duration-200 font-medium ${
                      selected.includes(type)
                        ? 'border-gray-800 text-black bg-gray-50'
                        : 'border-gray-200 text-gray-500 hover:border-gray-400 hover:text-gray-700'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="hidden lg:block w-px h-14 bg-gray-200" />

            {/* Price Range */}
            <div className="flex-1">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-3 font-medium">
                Max Price:{' '}
                <span className="text-gray-700">£{price.toLocaleString()} pcm</span>
              </p>
              <input
                type="range"
                min={1500}
                max={16000}
                step={100}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full h-0.5 appearance-none bg-gray-200 cursor-pointer"
                style={{ accentColor: GREEN }}
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-2">
                <span>£1,500 pcm</span>
                <span>£16,000 pcm</span>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden lg:block w-px h-14 bg-gray-200" />

            {/* CTA */}
            <div className="w-full lg:w-auto">
              <button
                className="w-full lg:w-auto text-black uppercase tracking-[0.2em] text-xs font-bold px-12 py-4 transition-opacity hover:opacity-90 whitespace-nowrap rounded-full"
                style={{ backgroundColor: GREEN }}
              >
                Search Homes
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
