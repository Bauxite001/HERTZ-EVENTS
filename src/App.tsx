import { useState, useEffect, useRef } from 'react'
import logo from '@/imports/logo.png'
import img1 from '@/imports/SnapInsta.to_521322993_18312280153214950_6609683086493984349_n.jpg'
import img2 from '@/imports/SnapInsta.to_557569846_18320338987214950_6068144111806533442_n.jpg'
import heroVideo from '@/imports/SnapInsta.to_AQPtz7m3SQOgziOTQvG8OU1vNhWSkzvnG9AuL658H0SH7YUN8bGFCKJNUqCZbYQwKcYHgwCFp8q_kqbsVtbex5ikLiAuJwWp-NEva40.mp4'

function useScrolled(threshold = 50) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [threshold])
  return scrolled
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.12 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return { ref, visible }
}

const SERVICES = [
  {
    num: '01',
    title: 'Live Sound Reinforcement',
    desc: 'Professional sound solutions delivering clear, powerful audio for every corner of your event.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
        <circle cx="24" cy="24" r="10" />
        <path d="M14 24c0-5.52 4.48-10 10-10M34 24c0 5.52-4.48 10-10 10" />
        <path d="M8 24c0-8.84 7.16-16 16-16M40 24c0 8.84-7.16 16-16 16" />
        <line x1="24" y1="4" x2="24" y2="8" />
        <line x1="24" y1="40" x2="24" y2="44" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Lighting & Trussing',
    desc: 'Stage lighting and structural trussing systems engineered to transform any venue atmosphere.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
        <path d="M24 6l3 10h10l-8 6 3 10-8-6-8 6 3-10-8-6h10z" />
        <line x1="24" y1="32" x2="24" y2="42" />
        <line x1="8" y1="42" x2="40" y2="42" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'LED Mega Screens',
    desc: 'Large-format LED display solutions that make every moment visible and visually impactful.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
        <rect x="4" y="10" width="40" height="26" rx="2" />
        <line x1="16" y1="36" x2="12" y2="42" />
        <line x1="32" y1="36" x2="36" y2="42" />
        <line x1="10" y1="42" x2="38" y2="42" />
        <path d="M19 22l6 4-6 4V22z" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Live Band',
    desc: 'Live musical entertainment that brings real energy, atmosphere and performance to your event.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
        <ellipse cx="16" cy="36" rx="6" ry="4" />
        <ellipse cx="34" cy="32" rx="6" ry="4" />
        <line x1="22" y1="36" x2="22" y2="12" />
        <line x1="40" y1="32" x2="40" y2="10" />
        <path d="M22 12l18-2" />
      </svg>
    ),
  },
]

const EVENTS = [
  { label: 'Weddings', sub: 'Intimate to grand scale', symbol: '◇' },
  { label: 'Concerts', sub: 'Full production, full crowd', symbol: '◈' },
  { label: 'Corporate Events', sub: 'Precision meets impact', symbol: '◆' },
  { label: 'Parties & Celebrations', sub: 'Energy that stays with you', symbol: '◉' },
]

function Navbar() {
  const scrolled = useScrolled(40)
  const [open, setOpen] = useState(false)
  const links = ['Services', 'About', 'Our Work', 'Events']

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-18 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Hertz N Watts Events"
            className={`h-9 sm:h-10 w-auto transition-all duration-300 ${scrolled ? '' : 'brightness-0 invert'}`}
          />
          <span
            className={`hidden sm:block text-[10px] font-semibold tracking-[0.22em] uppercase transition-colors duration-300 ${
              scrolled ? 'text-[#F97316]' : 'text-[#FACC15]'
            }`}
          >
            Events
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(' ', '-')}`}
              className={`text-sm font-medium transition-colors duration-200 hover:text-[#F97316] ${
                scrolled ? 'text-[#0F172A]' : 'text-white/90'
              }`}
            >
              {l}
            </a>
          ))}
        </div>

        {/* CTA + mobile hamburger */}
        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden sm:block px-5 py-2 bg-[#F97316] text-white text-sm font-semibold rounded-full hover:bg-[#ea6c0a] transition-colors duration-200"
          >
            Book Us
          </a>
          <button
            className={`md:hidden p-1 transition-colors ${scrolled ? 'text-[#0F172A]' : 'text-white'}`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${open ? 'opacity-0' : ''}`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-white border-t border-[#E2E8F0] ${
          open ? 'max-h-80' : 'max-h-0'
        }`}
      >
        <div className="px-5 py-4 flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(' ', '-')}`}
              onClick={() => setOpen(false)}
              className="text-[#0F172A] font-medium py-2.5 text-sm border-b border-[#E2E8F0] last:border-0 hover:text-[#F97316] transition-colors"
            >
              {l}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-3 w-full text-center px-5 py-2.5 bg-[#F97316] text-white text-sm font-semibold rounded-full hover:bg-[#ea6c0a] transition-colors"
          >
            Book Us
          </a>
        </div>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section id="home" className="relative w-full" style={{ height: '88vh', minHeight: '560px' }}>
      {/* Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src={heroVideo}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/75" />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center px-5 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="max-w-4xl">
          <p className="text-[#FACC15] text-xs sm:text-sm font-semibold tracking-[0.25em] mb-4 sm:mb-6 uppercase">
            Event Production&nbsp;•&nbsp;Live Entertainment
          </p>
          <h1 className="text-white font-extrabold leading-[1.0] tracking-tight mb-5 sm:mb-7 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
            WE MAKE EVENTS<br />
            SOUND.&nbsp;
            <span className="text-[#F97316]">LOOK.</span>
            <br />
            FEEL.&nbsp;BIGGER.
          </h1>
          <p className="text-white/80 text-base sm:text-lg max-w-xl mb-8 sm:mb-10 leading-relaxed">
            Professional sound, lighting, LED screens and live-band entertainment for events that demand more.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="#services"
              className="inline-flex items-center justify-center px-7 py-3.5 bg-[#F97316] text-white font-semibold rounded-full hover:bg-[#ea6c0a] transition-colors duration-200 text-sm sm:text-base"
            >
              Book Our Services
            </a>
            <a
              href="#our-work"
              className="inline-flex items-center justify-center px-7 py-3.5 border-2 border-white/70 text-white font-semibold rounded-full hover:border-white hover:bg-white/10 transition-all duration-200 text-sm sm:text-base"
            >
              Explore Our Work
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60">
        <span className="text-[10px] tracking-[0.2em] uppercase font-medium">Scroll</span>
        <div className="w-px h-8 bg-white/30 relative overflow-hidden">
          <div className="absolute inset-0 bg-white/70 animate-bounce" style={{ animationDuration: '1.5s' }} />
        </div>
      </div>
    </section>
  )
}

function Services() {
  const { ref, visible } = useReveal()

  return (
    <section id="services" className="bg-[#F8FAFC] py-20 sm:py-28 lg:py-36 px-5 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="text-[#F97316] text-xs font-semibold tracking-[0.25em] uppercase mb-4">What We Offer</p>
          <h2 className="text-[#0F172A] font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-4">
            Everything Your Event Needs.
          </h2>
          <div className="w-12 h-1 bg-[#F97316] mb-14 sm:mb-20" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.num} service={s} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service, delay }: { service: typeof SERVICES[0]; delay: number }) {
  const { ref, visible } = useReveal()
  const [hovered, setHovered] = useState(false)

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`
        group bg-white border border-[#E2E8F0] rounded-2xl p-7 sm:p-8 cursor-default
        transition-all duration-500
        ${hovered ? '-translate-y-2 shadow-xl shadow-[#F97316]/10 border-[#F97316]/20' : 'shadow-sm'}
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
    >
      <div
        className={`mb-6 transition-colors duration-300 ${hovered ? 'text-[#F97316]' : 'text-[#64748B]'}`}
      >
        {service.icon}
      </div>
      <p className="text-[#F97316] text-xs font-bold tracking-[0.2em] mb-3">{service.num}</p>
      <h3 className="text-[#0F172A] font-bold text-lg mb-3 leading-snug">{service.title}</h3>
      <p className="text-[#64748B] text-sm leading-relaxed">{service.desc}</p>
    </div>
  )
}

function About() {
  const { ref, visible } = useReveal()

  return (
    <section id="about" className="bg-white py-20 sm:py-28 lg:py-36 px-5 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className={`flex flex-col lg:flex-row items-start gap-12 lg:gap-20 xl:gap-32 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Left */}
          <div className="flex-1 lg:sticky lg:top-24">
            <div className="flex items-start gap-3 mb-2">
              <div className="w-1.5 h-16 sm:h-20 bg-[#F97316] rounded-full shrink-0 mt-1" />
              <h2 className="text-[#0F172A] font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-6xl tracking-tight leading-tight">
                THE SOUND.<br />
                THE LIGHTS.<br />
                <span className="text-[#F97316]">THE MOMENT.</span>
              </h2>
            </div>
          </div>

          {/* Right */}
          <div className="flex-1 max-w-xl">
            <p className="text-[#64748B] text-xs font-semibold tracking-[0.25em] uppercase mb-6">Our Story</p>
            <p className="text-[#111827] text-lg sm:text-xl leading-relaxed mb-6 font-medium">
              Hertz N Watts Events brings together technical event production and live entertainment under one roof.
            </p>
            <p className="text-[#64748B] text-base leading-relaxed mb-6">
              We combine professional-grade sound reinforcement, precision lighting and structural trussing, large-format LED display technology, and live band performance to create seamless, memorable event experiences.
            </p>
            <p className="text-[#64748B] text-base leading-relaxed mb-10">
              Whether the event is intimate or large-scale, our team handles the technical complexity so your moment can be exactly what it should be.
            </p>
            <div className="flex items-center gap-4 pt-6 border-t border-[#E2E8F0]">
              <div className="h-px flex-1 bg-[#E2E8F0]" />
              <span className="text-[#F97316] font-bold text-sm tracking-widest uppercase">Sound. Light. Screens. Live.</span>
              <div className="h-px flex-1 bg-[#E2E8F0]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function EventExperience() {
  const { ref, visible } = useReveal()

  return (
    <section id="events" className="bg-[#0F172A] py-20 sm:py-28 lg:py-36 px-5 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="text-[#FACC15] text-xs font-semibold tracking-[0.25em] uppercase mb-4">Event Types</p>
          <h2 className="text-white font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-4">
            Built For The Moments<br />That Matter.
          </h2>
          <div className="w-12 h-1 bg-[#F97316] mb-14 sm:mb-20" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/5 rounded-2xl overflow-hidden">
          {EVENTS.map((e, i) => (
            <EventTile key={e.label} event={e} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}

function EventTile({ event, delay }: { event: typeof EVENTS[0]; delay: number }) {
  const { ref, visible } = useReveal()
  const [hovered, setHovered] = useState(false)

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`
        group relative bg-[#111827] p-8 sm:p-10 lg:p-12 cursor-default overflow-hidden
        transition-all duration-500
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br from-[#F97316]/10 to-transparent transition-opacity duration-500 ${
          hovered ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div className="relative">
        <span
          className={`text-4xl sm:text-5xl font-bold transition-colors duration-300 block mb-5 ${
            hovered ? 'text-[#F97316]' : 'text-white/10'
          }`}
        >
          {event.symbol}
        </span>
        <h3 className="text-white font-extrabold text-2xl sm:text-3xl mb-3 tracking-tight">{event.label}</h3>
        <p className={`text-sm font-medium tracking-wide transition-colors duration-300 ${hovered ? 'text-[#FACC15]' : 'text-[#64748B]'}`}>
          {event.sub}
        </p>
      </div>
    </div>
  )
}

function OurWork() {
  const { ref, visible } = useReveal()

  return (
    <section id="our-work" className="bg-[#F8FAFC] py-20 sm:py-28 lg:py-36 px-5 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="text-[#F97316] text-xs font-semibold tracking-[0.25em] uppercase mb-4">Our Work</p>
          <h2 className="text-[#0F172A] font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-4">
            See It In Action.
          </h2>
          <div className="w-12 h-1 bg-[#F97316] mb-14 sm:mb-20" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <WorkImage src={img1} label="Technical Production" desc="Sound. Staging. Lighting. Console." />
          <WorkImage src={img2} label="Live Performance" desc="Live band. Live energy. Live entertainment." />
        </div>
      </div>
    </section>
  )
}

function WorkImage({ src, label, desc }: { src: string; label: string; desc: string }) {
  const { ref, visible } = useReveal()
  const [hovered, setHovered] = useState(false)

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`
        group relative rounded-2xl overflow-hidden bg-[#E2E8F0] cursor-default
        transition-all duration-700
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
        <img
          src={src}
          alt={label}
          className={`w-full h-full object-cover transition-transform duration-700 ${hovered ? 'scale-105' : 'scale-100'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
        <p className="text-[#FACC15] text-xs font-semibold tracking-[0.2em] uppercase mb-1">{desc}</p>
        <h3 className="text-white font-extrabold text-2xl sm:text-3xl tracking-tight">{label}</h3>
      </div>
    </div>
  )
}

function CTA() {
  const { ref, visible } = useReveal()

  return (
    <section id="contact" className="bg-[#111827] py-20 sm:py-28 lg:py-36 px-5 sm:px-10 lg:px-16">
      <div className="max-w-4xl mx-auto text-center">
        <div
          ref={ref}
          className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="w-12 h-1 bg-[#F97316] mx-auto mb-8" />
          <h2 className="text-white font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-tight mb-6">
            Your Event Deserves More<br />
            <span className="text-[#F97316]">Than Just A Setup.</span>
          </h2>
          <p className="text-white/60 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Bring together powerful sound, striking visuals and live entertainment in one complete event experience.
          </p>
          <a
            href="mailto:bookings@hertznwattsevents.com"
            className="inline-flex items-center gap-3 px-8 sm:px-10 py-4 bg-[#F97316] text-white font-bold rounded-full hover:bg-[#ea6c0a] transition-colors duration-200 text-base sm:text-lg"
          >
            Book Hertz N Watts
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const navLinks = ['Services', 'About', 'Our Work', 'Contact']

  return (
    <footer className="bg-[#0F172A] border-t border-white/5 py-12 sm:py-16 px-5 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10 mb-12">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Hertz N Watts Events" className="h-10 w-auto brightness-0 invert" />
              <span className="text-[#F97316] text-[10px] font-semibold tracking-[0.22em] uppercase">Events</span>
            </div>
            <p className="text-[#64748B] text-sm leading-relaxed">
              Sound. Light. Screens. Live.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-white/40 text-xs font-semibold tracking-[0.2em] uppercase mb-5">Navigate</p>
            <ul className="flex flex-col gap-3">
              {navLinks.map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase().replace(' ', '-')}`}
                    className="text-[#64748B] text-sm hover:text-white transition-colors duration-200"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="text-white/40 text-xs font-semibold tracking-[0.2em] uppercase mb-5">Connect</p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#64748B] text-sm hover:text-white transition-colors duration-200"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              Instagram
            </a>
          </div>

          {/* Booking */}
          <div>
            <p className="text-white/40 text-xs font-semibold tracking-[0.2em] uppercase mb-5">Bookings</p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F97316] text-white text-sm font-semibold rounded-full hover:bg-[#ea6c0a] transition-colors duration-200"
            >
              Get In Touch
            </a>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#64748B] text-xs">
            © {new Date().getFullYear()} Hertz N Watts Events. All rights reserved.
          </p>
          <p className="text-[#64748B] text-xs tracking-widest font-medium uppercase">
            Sound · Light · Screens · Live
          </p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <EventExperience />
      <OurWork />
      <CTA />
      <Footer />
    </div>
  )
}
