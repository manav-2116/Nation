import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')

  return (
    <footer className="bg-[#0d0d0d] text-white" style={{ borderTop: '2px solid #7C3AED' }}>

      {/* Main grid */}
      <div className="max-w-[1320px] mx-auto px-10 pt-8 pb-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 divide-x divide-white/10">

          {/* Column 1 â€” Contact */}
          <div className="flex flex-col gap-2">
            <p className="text-[10px] uppercase tracking-[0.35em] text-white/30 mb-1 font-semibold">Contact</p>
            <a href="mailto:info@nation.com.au" className="text-[13px] font-bold uppercase tracking-[0.15em] text-white/80 hover:text-[#7C3AED] transition-colors">
              info@nation.com.au
            </a>
            <a href="tel:0290904606" className="text-[13px] font-bold uppercase tracking-[0.15em] text-white/80 hover:text-[#7C3AED] transition-colors">
              02 9090 4606
            </a>
            <a href="#" className="text-[13px] font-bold uppercase tracking-[0.15em] text-white/80 hover:text-[#7C3AED] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[13px] font-bold uppercase tracking-[0.15em] text-white/80 hover:text-[#7C3AED] transition-colors">
              Data Collection Statement
            </a>
          </div>

          {/* Column 2 â€” Social */}
          <div className="flex flex-col gap-2 pl-12">
            <p className="text-[10px] uppercase tracking-[0.35em] text-white/30 mb-1 font-semibold">Follow Us</p>
            <a href="#" className="text-[13px] font-bold uppercase tracking-[0.15em] text-white/80 hover:text-[#7C3AED] transition-colors">
              Instagram
            </a>
            <a href="#" className="text-[13px] font-bold uppercase tracking-[0.15em] text-white/80 hover:text-[#7C3AED] transition-colors">
              Pinterest
            </a>
            <a href="#" className="text-[13px] font-bold uppercase tracking-[0.15em] text-white/80 hover:text-[#7C3AED] transition-colors">
              Spotify
            </a>
          </div>

          {/* Column 3 â€” Credit */}
          <div className="flex flex-col gap-2 pl-12">
            <p className="text-[10px] uppercase tracking-[0.35em] text-white/30 mb-1 font-semibold">Credit</p>
            <p className="text-[13px] font-bold uppercase tracking-[0.15em] text-white/80">
              Made with Coronation
            </p>
          </div>

          {/* Column 4 â€” Subscribe */}
          <div className="flex flex-col gap-2 pl-12">
            <p className="text-[10px] uppercase tracking-[0.35em] text-white/30 mb-1 font-semibold">Newsletter</p>
            <label className="text-[13px] font-bold uppercase tracking-[0.15em] text-white/80">
              Subscribe
            </label>
            <div className="flex items-center border-b border-white/30 pb-1 focus-within:border-[#7C3AED] transition-colors">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 bg-transparent text-[13px] text-white placeholder-white/25 focus:outline-none"
              />
              <button
                type="button"
                className="text-white/40 hover:text-[#7C3AED] transition-colors text-sm ml-2"
                onClick={() => setEmail('')}
              >
                Read More
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Large watermark wordmark */}
      <div className="overflow-hidden select-none" style={{ lineHeight: 0.8, marginTop: '-0.15em' }}>
        <p
          className="text-center font-light text-white/[0.04] px-4"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: 'italic',
            fontSize: 'clamp(48px, 9vw, 120px)',
            letterSpacing: '-0.02em',
          }}
        >
          nation
        </p>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.06] max-w-[1320px] mx-auto px-10 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[10px] text-white/25 uppercase tracking-[0.2em]">
          © {new Date().getFullYear()} Nation. All rights reserved.
        </p>

        {/* App store buttons */}
        <div className="flex gap-3">
          <a href="#" className="flex items-center gap-3 border border-white/20 rounded-xl px-5 py-3 hover:border-white/40 transition-colors">
            <svg viewBox="0 0 814 1000" width="24" height="24" fill="white">
              <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-57.8-155.5-127.4C46 383.8 62.4 211.4 104.2 139.8c27.1-46.3 64.6-73.8 97.4-73.8s72.3 39.5 151.5 39.5c77.4 0 122.2-39.5 166.3-39.5 31.4 0 72 23.5 98.7 73.8zm-189.7-94.3c14.1-31.6 22.4-67 22.4-102.4 0-5.1-.5-10.2-1.3-15.3-41.8 2.6-91.6 31.4-119.1 66.7-16.5 20.2-32 52.2-32 84.1 0 5.1.8 10.3 1.3 12.2 2.6.5 6.4.8 10.3.8 37.8 0 84.1-26.9 118.4-46.1z" />
            </svg>
            <div>
              <p className="text-[9px] text-white/40 uppercase tracking-[0.15em] leading-none mb-1">Download on the</p>
              <p className="text-[15px] font-semibold text-white leading-none">App Store</p>
            </div>
          </a>

          <a href="#" className="flex items-center gap-3 border border-white/20 rounded-xl px-5 py-3 hover:border-white/40 transition-colors">
            <svg viewBox="0 0 512 512" width="24" height="24" fill="white">
              <path d="M48 59.49v393a4.33 4.33 0 007.37 3.07L274 256 55.37 56.42A4.33 4.33 0 0048 59.49zM345.8 174L89.22 32.64l-.16-.09c-4.42-2.4-8.62 3.58-5 7.06L302.6 236.89zM84.08 472.39c-3.64 3.48.56 9.46 5 7.06l.16-.09L345.8 338l-43.2-62.89zM449.38 224.84l-89.6-49.92-52.37 52.37 52.37 52.37 89.6-49.92a24.51 24.51 0 000-42.9z" />
            </svg>
            <div>
              <p className="text-[9px] text-white/40 uppercase tracking-[0.15em] leading-none mb-1">Get it on</p>
              <p className="text-[15px] font-semibold text-white leading-none">Google Play</p>
            </div>
          </a>
        </div>
      </div>

    </footer>
  )
}
