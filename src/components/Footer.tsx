const footerLinks: Record<string, string[]> = {
  Apartments: ['Studio Apartments', '1 Bedroom', '2 Bedroom', '3 Bedroom', 'View Availability'],
  'About Us': ['About Nation', 'About Greystar', 'Careers at Greystar', 'Press & Media', 'Contact Us'],
  Residents: ['Resident Portal', 'Maintenance Requests', 'Events Calendar', 'Community App', 'FAQs'],
  Legal: [
    'Privacy Policy',
    'Terms of Use',
    'Cookie Policy',
    'Building Safety Act',
    'Corporate Lets',
  ],
}

const socialLinks = [
  { name: 'Instagram', href: '#' },
  { name: 'WeChat', href: '#' },
  { name: 'Xiaohongshu', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white">
      {/* CTA Strip */}
      <div className="bg-[#c1e000] py-10">
        <div className="max-w-[1320px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-5">
          <div>
            <h3
              className="text-2xl font-light text-white mb-1"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Ready to Call Nation Home?
            </h3>
            <p className="text-white/75 text-sm">
              Book a viewing today â€” our team is here to help you find the perfect apartment.
            </p>
          </div>
          <div className="flex gap-4 flex-shrink-0">
            <a
              href="#"
              className="bg-white text-[#c1e000] uppercase tracking-[0.2em] text-xs font-bold px-8 py-4 hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              Book a Viewing
            </a>
            <a
              href="tel:+442012345678"
              className="border-2 border-white text-white uppercase tracking-[0.2em] text-xs font-bold px-8 py-4 hover:bg-white hover:text-[#c1e000] transition-colors whitespace-nowrap"
            >
              Call Us
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-[1320px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex flex-col leading-none mb-7">
              <span
                className="text-2xl font-semibold tracking-[0.35em] text-white uppercase"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Nation
              </span>
              <span className="text-[8px] tracking-[0.55em] text-gray-500 uppercase mt-1">
                
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-7">
              London's finest rental residences, thoughtfully designed for those who expect the very
              best in urban living. Professionally managed by Greystar.
            </p>
            <div className="space-y-2 text-sm text-gray-500">
              <p className="font-medium text-gray-300">55-57  Lane</p>
              <p>London, SW11 7DS</p>
              <a
                href="tel:+442012345678"
                className="block hover:text-[#c1e000] transition-colors mt-3"
              >
                +44 (0)20 1234 5678
              </a>
              <a
                href="mailto:hello@Nation-nineelms.co.uk"
                className="block hover:text-[#c1e000] transition-colors"
              >
                hello@Nation-nineelms.co.uk
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white text-[10px] uppercase tracking-[0.3em] font-semibold mb-5">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-500 text-sm hover:text-[#c1e000] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-[1320px] mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">
            Â© 2025 Nation . All rights reserved. Managed by Greystar Real Estate Partners, LLC.
          </p>
          {/* Social Links */}
          <div className="flex items-center gap-6">
            {socialLinks.map(({ name, href }) => (
              <a
                key={name}
                href={href}
                className="text-gray-600 hover:text-[#c1e000] transition-colors text-xs font-medium uppercase tracking-wide"
              >
                {name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
