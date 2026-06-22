const posts = [
  {
    category: 'Local Area',
    title: "Discovering : London's Most Exciting New Neighbourhood",
    excerpt:
      "From world-class dining and riverside walks to independent boutiques and buzzing cultural venues,  has transformed into one of London's most vibrant communities.",
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80',
    date: 'December 2024',
    readTime: '5 min read',
  },
  {
    category: 'Community',
    title: "A Season of Events: What's On at Nation This Winter",
    excerpt:
      'Cinema nights on the rooftop, curated wine tastings, festive wreath workshops and festive celebrations â€” our resident events calendar is packed full of truly memorable experiences.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80',
    date: 'November 2024',
    readTime: '4 min read',
  },
  {
    category: 'Gym & Wellness',
    title: 'Start the New Year Strong: Fitness Classes at Nation',
    excerpt:
      'From sunrise yoga on the roof terrace to evening HIIT sessions in our dedicated studio, our resident fitness programme is designed to help you feel your very best every single day.',
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80',
    date: 'January 2025',
    readTime: '3 min read',
  },
]

export default function Blog() {
  return (
    <section className="py-24 bg-[#f2ede6]">
      <div className="max-w-[1320px] mx-auto px-6">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <p className="text-[#c1e000] uppercase tracking-[0.45em] text-[10px] font-semibold mb-4">
              Latest from Nation
            </p>
            <h2
              className="text-4xl md:text-5xl font-light text-gray-900"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Stories & Insights
            </h2>
          </div>

          {/* HomeViews Badge */}
          <div className="flex items-center gap-5 bg-white px-7 py-5 shadow-sm flex-shrink-0">
            <div>
              <div className="flex items-center gap-0.5 mb-1.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg
                    key={s}
                    className="w-3.5 h-3.5 text-[#c1e000] fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-xl font-semibold text-gray-900 leading-none mb-1">4.43 / 5</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-wide">224 HomeViews Reviews</p>
            </div>
            <div className="border-l border-gray-200 pl-5">
              <p className="text-[9px] text-gray-400 uppercase tracking-widest mb-1">Managed by</p>
              <p className="text-sm font-bold text-gray-700 tracking-[0.2em] uppercase">Greystar</p>
              <p className="text-[9px] text-gray-400">World's Largest Rental Operator</p>
            </div>
          </div>
        </div>

        {/* Blog Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article key={post.title} className="group cursor-pointer bg-white">
              {/* Image */}
              <div className="overflow-hidden" style={{ aspectRatio: '16/10' }}>
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              {/* Content */}
              <div className="p-7">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-block text-[#c1e000] text-[9px] uppercase tracking-[0.25em] border border-[#c1e000] px-2.5 py-1 font-semibold">
                    {post.category}
                  </span>
                  <span className="text-[10px] text-gray-300">{post.readTime}</span>
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-3 leading-snug group-hover:text-[#c1e000] transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">{post.excerpt}</p>
                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="text-[10px] text-gray-300 uppercase tracking-wide">{post.date}</span>
                  <a
                    href="#"
                    className="text-[10px] uppercase tracking-[0.2em] text-gray-500 hover:text-[#c1e000] transition-colors font-semibold"
                  >
                    Read More â†’
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-block border border-gray-300 text-gray-600 uppercase tracking-[0.25em] text-xs font-semibold px-10 py-4 hover:border-[#c1e000] hover:text-[#c1e000] transition-colors"
          >
            View All Stories
          </a>
        </div>
      </div>
    </section>
  )
}
