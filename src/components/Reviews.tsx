function StarIcon({ filled }: { filled: 'full' | 'half' | 'empty' }) {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`star-${filled}`}>
          {filled === 'full'  && <stop offset="100%" stopColor="#f5a623" />}
          {filled === 'half'  && <><stop offset="50%" stopColor="#f5a623" /><stop offset="50%" stopColor="#d1d5db" /></>}
          {filled === 'empty' && <stop offset="100%" stopColor="#d1d5db" />}
        </linearGradient>
      </defs>
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        fill={`url(#star-${filled})`}
      />
    </svg>
  )
}

export default function Reviews() {
  return (
    <section className="py-24" style={{ backgroundColor: '#e8e4da' }}>
      <div className="max-w-2xl mx-auto px-6 text-center">

        {/* Title */}
        <div className="mb-14">
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              color: '#3a3a28',
              lineHeight: 1.0,
            }}
          >
            <span className="block" style={{ fontSize: 'clamp(52px, 8vw, 100px)', fontWeight: 700 }}>
              WHAT NATION's
            </span>
            <span className="block" style={{ fontSize: 'clamp(50px, 7.8vw, 98px)', fontWeight: 300, fontStyle: 'italic' }}>
              residents say
            </span>
          </h2>
        </div>

        {/* Widget card */}
        <div style={{ border: '1px solid #d4d0c8', backgroundColor: '#fff', borderRadius: '2px' }}>


          {/* Stats */}
          <div className="px-8 py-7">
            <p
              className="font-black tracking-widest text-gray-800 mb-5 text-lg"
              style={{ letterSpacing: '0.18em' }}
            >
              NATION
            </p>

            <div className="flex items-center justify-center gap-4 mb-6">
              <p
                className="text-xs uppercase font-semibold text-gray-400 text-right leading-tight"
                style={{ letterSpacing: '0.12em' }}
              >
                NUMBER OF<br />DEVELOPMENTS
              </p>
              <span
                className="text-5xl font-bold"
                style={{ color: '#00897b', lineHeight: 1 }}
              >
                2
              </span>
            </div>

            {/* Stars — 4.8 → 4 full + 1 half */}
            <div className="flex items-center justify-start gap-0.5 mb-3">
              <StarIcon filled="full" />
              <StarIcon filled="full" />
              <StarIcon filled="full" />
              <StarIcon filled="full" />
              <StarIcon filled="half" />
            </div>

            <p className="text-sm text-gray-600 mb-2">
              4.8 rating (based on 186 reviews)
            </p>
            <a
              href="#"
              className="text-sm font-medium hover:underline"
              style={{ color: '#00897b' }}
            >
              Read reviews
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}
