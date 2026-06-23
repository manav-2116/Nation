import gymphoto from "../assets/community_gym.png"
import housePhoto from "../assets/house_photo.png"
import powerHouse from "../assets/powerHouse.png"
const posts = [
  {
    image: powerHouse,
    title: 'WINTER WALKS AROUND NATION: BEST LOCAL ROUTES AND GREEN SPACES',
    excerpt:
      'Discover a lifestyle that balances comfort, convenience, and connection. Nation is designed to support everyday living, offering thoughtfully crafted spaces and a welcoming environment where residents can relax, recharge, and enjoy a strong sense of community.',
    tags: ['Local Area', 'Community'],
  },
  {
    image: gymphoto,
    title: 'WELLNESS AND WELLBEING AT NATION: HOW TO THRIVE IN YOUR NEW HOME',
    excerpt:
      'At Nation, home is more than just a place to live. It is a space designed to help you feel your best, with modern living environments, a vibrant community atmosphere, and everything you need to enjoy a balanced and fulfilling lifestyle.',
    tags: ['Gym Classes', 'Community', 'Local Area'],
  },
  {
    image: housePhoto,
    title: 'BRINGING HYGGE TO YOUR NATION HOME',
    excerpt:
      'Experience contemporary living at Nation, where thoughtful design, comfort, and quality come together. Every detail is carefully considered to create spaces that feel welcoming, functional, and perfectly suited to modern lifestyles.',
    tags: ['Apartments'],
  },
]

export default function BlogCommunity() {
  return (
    <>
      {/* Community section with blog cards */}
      <section className="bg-white py-24 px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p
            className="uppercase mb-6"
            style={{ fontSize: '10px', letterSpacing: '0.45em', color: '#8a8a72' }}
          >
            Community
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(44px, 6vw, 80px)',
              fontWeight: 300,
              fontStyle: 'italic',
              color: '#3a3a28',
              lineHeight: 1.1,
            }}
          >
            create meaningful<br />connections
          </h2>
          <p
            className="mt-8 mx-auto leading-relaxed"
            style={{ fontSize: '14px', color: '#7a7864', maxWidth: '680px' }}
          >
            Our Nation apartments are situated in a contemporary village where sociability and space
            apart are always available, managed by the on-site team who don't just provide outstanding
            service they are the 'glue' of the community, helping you, your friends and family get
            more out of your home, every day.
          </p>
        </div>

        {/* Blog cards in place of the plain photos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1400px] mx-auto">
          {posts.map((post) => (
            <div key={post.title} className="flex flex-col">

              {/* Image */}
              <div className="overflow-hidden" style={{ height: '260px' }}>
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Card body */}
              <div
                className="flex flex-col flex-1 px-8 pt-7 pb-9"
                style={{ backgroundColor: '#eeebe3' }}
              >
                <h3
                  className="font-bold uppercase mb-4 leading-snug"
                  style={{ fontSize: '14px', color: '#2e2e1e', letterSpacing: '0.04em' }}
                >
                  {post.title}
                </h3>

                <p
                  className="text-sm leading-relaxed flex-1"
                  style={{ color: '#6b6858', marginBottom: '32px' }}
                >
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-3 mb-7">
                  {post.tags.map((tag) => (
                    <a
                      key={tag}
                      href="#"
                      className="text-xs underline underline-offset-2"
                      style={{ color: '#5a5a40' }}
                    >
                      {tag}
                    </a>
                  ))}
                </div>

                {/* Read more */}
                <div>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 font-bold uppercase"
                    style={{ fontSize: '12px', letterSpacing: '0.18em', color: '#2e2e1e' }}
                  >
                    Read More &nbsp;
                  </a>
                  <div className="mt-2" style={{ height: '2px', backgroundColor: '#2e2e1e', width: '148px' }} />
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>
      <div
        className="flex items-center justify-center gap-8 px-14 py-6"
      >
        <p
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 'clamp(22px, 2.4vw, 34px)',
            fontWeight: 300,
            fontStyle: 'italic',
            color: '#8a8872',
            margin: 0,
          }}
        >
          a cosmopolitan gathering of like minded neighbours
        </p>
        <button
          className="rounded-full font-black uppercase transition-transform duration-200 hover:scale-105 flex-shrink-0"
          style={{
            backgroundColor: '#000000',
            color: '#ffffff',
            fontSize: '11px',
            letterSpacing: '0.28em',
            padding: '14px 32px',
          }}
        >
          Blog
        </button>
      </div>
    </>
  )
}
