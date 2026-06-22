import { useState, useEffect } from 'react'
import {
  MapPin,
  Phone,
  MessageSquareText,
  Menu,
} from 'lucide-react'

const navLinks = [
  'Availability',
  'Amenities',
  'Apartments',
  'Location',
  'Enquire',
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)

    window.addEventListener('scroll', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white shadow-md'
          : 'bg-black/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-none px-8 h-[64px] flex items-center gap-0">

  {/* Logo */}
  <a
    href="#"
    className="shrink-0 mr-10 transition-colors duration-300"
    style={{
      color: scrolled ? '#000000' : '#ffffff',
      fontFamily: "'Cormorant Garamond', serif",
      fontWeight: 500,
    }}
  >
    <span className="text-[28px] leading-none tracking-wide">NATION</span>
  </a>

  {/* Left Navigation */}
  <nav className="hidden lg:flex items-center gap-7">
    {navLinks.map((link) => (
      <a
        key={link}
        href="#"
        className="text-[13px] font-semibold transition-colors duration-300 hover:text-white"
        style={{ color: scrolled ? '#000000' : '#ffffff' }}
      >
        {link}
      </a>
    ))}
  </nav>

  {/* Push everything else right */}
  <div className="flex-1" />

  {/* Open in Maps + Call us */}
  <div className="hidden lg:flex items-center gap-6 mr-8">
    <a
      href="#"
      className="flex items-center gap-1.5 text-[13px] transition-colors hover:text-white"
      style={{ color: scrolled ? '#000000' : '#ffffff' }}
    >
      <MapPin size={14} strokeWidth={1.6} />
      Open in Maps
    </a>

    <a
      href="#"
      className="flex items-center gap-1.5 text-[13px] transition-colors hover:text-white"
      style={{ color: scrolled ? '#000000' : '#ffffff' }}
    >
      <Phone size={14} strokeWidth={1.6} />
      Call us
    </a>
  </div>

  {/* Chat */}
  <button
    className="ml-2 w-[44px] h-[44px] rounded-full bg-[#D8F44D] flex items-center justify-center hover:scale-105 transition-transform"
  >
    <MessageSquareText
      size={18}
      strokeWidth={1.8}
      className="text-black"
    />
  </button>

  {/* CTA */}
  <button
    className="ml-3 h-[44px] px-[22px] rounded-full bg-[#D8F44D] text-black text-[13px] font-semibold hover:scale-105 transition-transform"
  >
    Find a home
  </button>

  {/* Divider */}
   <div className={`mx-5 h-8 w-px ${scrolled ? 'bg-gray-300' : 'bg-white/20'}`} />

  {/* Menu */}
  <button
    className={`transition-colors ${
      scrolled
        ? 'text-black'
        : 'text-white'
    }`}
  >
    <Menu
      size={22}
      strokeWidth={1.5}
    />
  </button>
</div>
    </header>
  )
} 