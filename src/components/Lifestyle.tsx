import lifeStyleBeds from "../assets/lifestyle_beds.jpg"
import lifeStyleInterior from "../assets/lifestyleInterior.webp"
export default function Lifestyle() {
  return (
    <section style={{ backgroundColor: '#000000' }}>

      {/* ── Top text block ── */}
      <div className="px-16 lg:px-24 pt-20 lg:pt-28 pb-8">
        {/* Label */}
        <p
          className="uppercase mb-6"
          style={{
            fontSize: '11px',
            letterSpacing: '0.38em',
            color: 'rgba(255,255,255,0.75)',
            fontWeight: 500,
          }}
        >
          Lifestyle
        </p>

        {/* Heading */}
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            marginBottom: '60px',
            fontSize: 'clamp(52px, 8vw, 112px)',
            fontWeight: 300,
            fontStyle: 'italic',
            color: '#ffffff',
            lineHeight: 1.0,
            maxWidth: '700px',
          }}
        >
          the nation lifestyle
        </h2>

        {/* Body */}
        <p
          style={{
            fontSize: '15px',
            color: 'rgba(255,255,255,0.85)',
            lineHeight: 1.85,
            maxWidth: '560px',
          }}
        >
          Leave ordinary behind. Nation's exclusive community gives you the freedom to live life
          entirely on your terms, with access to world-class amenities and thoughtfully curated
          resident experiences. Unwind by the rooftop pool, push your limits in the state-of-the-art
          gym, or stay productive in our beautifully designed co-working spaces. Everything you
          need to live well is right here at Nation.
        </p>
      </div>

      {/* ── Bottom feature grid ── */}
      <div
        className="grid"
        style={{
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: '6px',
          padding: '0 6px 40px 6px',
        }}
      >
        {/* Col 1 — tall image */}
        <div style={{ height: '520px', overflow: 'hidden' }}>
          <img
            src={lifeStyleInterior}
            alt="Lounge"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Col 2 — tall image */}
        <div style={{ height: '520px', overflow: 'hidden' }}>
          <img
            src={lifeStyleBeds}
            alt="Interior"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Col 3 — text on top + image on bottom */}
        <div className="flex flex-col" style={{ height: '520px', gap: '6px' }}>

          {/* Text block */}
          <div
            className="flex flex-col justify-center px-8 py-8"
            style={{ flex: '0 0 auto', backgroundColor: '#000000' }}
          >
            <p
              className="uppercase mb-2"
              style={{
                fontSize: '11px',
                letterSpacing: '0.32em',
                color: 'rgba(255,255,255,0.8)',
                fontWeight: 500,
              }}
            >
              Kid's Club
            </p>
            <h3
              className="mb-4"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(26px, 3vw, 40px)',
                fontWeight: 300,
                fontStyle: 'italic',
                color: '#ffffff',
                lineHeight: 1.1,
              }}
            >
              Inspire creativity
            </h3>
            <p
              style={{
                fontSize: '13px',
                color: 'rgba(255,255,255,0.8)',
                lineHeight: 1.75,
              }}
            >
              Let the kids' imagination run wild in our play space designed to spark creativity
              and inspire little minds.
            </p>
          </div>

          {/* Image */}
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <img
              src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800&q=80"
              alt="Kids club"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>

    </section>
  )
}
