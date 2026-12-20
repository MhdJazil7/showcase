import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Crown,
  Plus,
  Scissors,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import salonHeroImg from '../assets/salon-hero.jpg'
import salonPortraitImg from '../assets/salon-portrait.jpg'
import { formatINR } from '../config/brand'
import { usePortfolio } from '../context/usePortfolio'

const SALON_CATEGORIES = [
  'All',
  'Hair Couture',
  'Scalp & Skin',
  'Bridal',
  'Men',
]

const RITUALS = [
  {
    id: 'balayage-couture',
    name: 'Balayage Hair Colour & Gloss',
    category: 'Hair Couture',
    duration: 150,
    price: 8800,
    productHouse: 'Olaplex + Kérastase',
    stylistLevel: 'Senior Colourist',
    desc: 'Natural sun-lit hair colour with bond protection and smooth glossy blowout.',
  },
  {
    id: 'precision-cut',
    name: 'Signature Haircut & Blowout',
    category: 'Hair Couture',
    duration: 60,
    price: 2400,
    productHouse: 'Kérastase',
    stylistLevel: 'Art Director',
    desc: 'Tailored haircut matched to your face shape, followed by a bouncy finish.',
  },
  {
    id: 'head-spa',
    name: 'Japanese Head Spa & Hair Fall Care',
    category: 'Scalp & Skin',
    duration: 75,
    price: 4200,
    productHouse: 'Davines Botanicals',
    stylistLevel: 'Scalp Specialist',
    desc: 'Deep scalp steam detox, relaxing head massage, and root-strengthening mask.',
  },
  {
    id: 'glass-facial',
    name: 'Glass-Skin Glow Facial',
    category: 'Scalp & Skin',
    duration: 75,
    price: 5500,
    productHouse: 'Hydra-Peptide',
    stylistLevel: 'Skin Therapist',
    desc: 'Cooling cryo massage and gentle LED facial for bright, event-ready skin.',
  },
  {
    id: 'bridal-suite',
    name: 'Kerala Bridal Makeup & Drape',
    category: 'Bridal',
    duration: 210,
    price: 28000,
    productHouse: 'Armani + MAC Pro',
    stylistLevel: 'Lead Bridal Artist',
    desc: 'Sweat-proof HD bridal makeup, floral hair styling, and saree or lehenga draping.',
  },
  {
    id: 'groom-tailor',
    name: 'Men’s Haircut, Beard & Facial',
    category: 'Men',
    duration: 60,
    price: 2200,
    productHouse: 'Aesop Grooming',
    stylistLevel: 'Master Barber',
    desc: 'Sharp scissor cut, hot towel beard trim, and refreshing charcoal cleanup.',
  },
]

const STYLISTS = [
  {
    id: 'zoya',
    name: 'Zoya Nambiar',
    title: 'Creative Hair Director',
    specialty: 'Haircuts · Dimensional Colour · Kochi',
  },
  {
    id: 'arjun',
    name: 'Arjun Menon',
    title: 'Senior Colour & Keratin Lead',
    specialty: 'Balayage · Frizz-Free Treatments · Calicut',
  },
  {
    id: 'anjali',
    name: 'Anjali Kurian',
    title: 'Bridal & Skin Aesthetics Lead',
    specialty: 'Bridal Makeup · Glass Skin · Trivandrum',
  },
]

const CHAIR_TIMES = ['11:00 AM', '01:30 PM', '03:45 PM', '05:30 PM', '07:00 PM']

export function SalonPage() {
  const {
    salonBag,
    salonBagOpen,
    setSalonBagOpen,
    addSalonService,
    removeSalonService,
    clearSalonBag,
    pushToast,
  } = usePortfolio()

  const menuRef = useRef(null)
  const [activeCat, setActiveCat] = useState('All')
  const [chosenStylist, setChosenStylist] = useState(STYLISTS[0].name)
  const [chosenTime, setChosenTime] = useState('03:45 PM')
  const [guestName, setGuestName] = useState('')
  const [guestPhone, setGuestPhone] = useState('')
  const [bookingDone, setBookingDone] = useState(false)

  const visibleRituals = useMemo(() => {
    return activeCat === 'All'
      ? RITUALS
      : RITUALS.filter((r) => r.category === activeCat)
  }, [activeCat])

  const totalPrice = salonBag.reduce((sum, s) => sum + s.price, 0)
  const totalMinutes = salonBag.reduce((sum, s) => sum + s.duration, 0)

  const handleBookChair = (e) => {
    e.preventDefault()
    setBookingDone(true)
    pushToast(
      'Salon Chair Reserved',
      `${salonBag.length} services (${totalMinutes} mins) with ${chosenStylist} at ${chosenTime}.`
    )
    setTimeout(() => {
      clearSalonBag()
      setBookingDone(false)
      setSalonBagOpen(false)
      setGuestName('')
      setGuestPhone('')
    }, 1800)
  }

  return (
    <div className="min-h-screen bg-[#12100E] text-[#F4ECE4] font-salon-body">
      {/* HEADER */}
      <header className="sticky top-11 z-40 bg-[#12100E]/92 backdrop-blur-md border-b border-[#D5B386]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-salon-display text-2xl sm:text-3xl font-semibold tracking-wide text-[#F4ECE4]">
              SOLÈNE
            </span>
            <span className="hidden sm:inline-block font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#D5B386]">
              Kochi · Calicut · Trivandrum
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.16em] text-[#CFC4B8]">
            <button
              type="button"
              onClick={() => menuRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-[#D5B386] transition-colors"
            >
              Service Menu
            </button>
            <a href="#stylists" className="hover:text-[#D5B386] transition-colors">
              Stylists
            </a>
            <a href="#bridal-lounge" className="hover:text-[#D5B386] transition-colors">
              Bridal
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setSalonBagOpen(true)}
            className="inline-flex items-center gap-2 border border-[#D5B386]/50 bg-[#D5B386] px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#12100E] hover:bg-[#e5c89e] transition-colors"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Session ({salonBag.length})</span>
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="inline-flex items-center gap-2 border border-[#D5B386]/35 px-3.5 py-1 font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#D5B386]">
              <Scissors className="h-3 w-3" />
              <span>Panampilly Nagar · Mavoor Road · Kowdiar</span>
            </div>

            <h1 className="font-salon-display text-5xl sm:text-6xl font-normal leading-[0.96] tracking-tight text-[#F4ECE4]">
              Hair, Skin &amp;{' '}
              <span className="italic text-[#D5B386]">Bridal Couture.</span>
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-[#C2B6AA] max-w-lg">
              Pick your haircut, balayage, Japanese head spa, or bridal styling below—see exact duration and prices upfront, and book your chair in seconds.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => menuRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 bg-[#B65B43] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#9c4933] transition-colors"
              >
                <span>Choose Services</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setSalonBagOpen(true)}
                className="inline-flex items-center gap-2 border border-[#D5B386]/40 px-5 py-3 text-xs font-semibold uppercase tracking-widest text-[#F4ECE4] hover:border-[#D5B386] transition-colors"
              >
                <span>Open Session ({salonBag.length})</span>
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-7 overflow-hidden border border-[#D5B386]/25 aspect-[4/4.6]">
                <img
                  src={salonPortraitImg}
                  alt="Glossy hair blowout at Solène House"
                  className="h-full w-full object-cover animate-editorial-zoom"
                />
              </div>
              <div className="col-span-5 space-y-3">
                <div className="overflow-hidden border border-[#D5B386]/25 aspect-[4/3]">
                  <img
                    src={salonHeroImg}
                    alt="Solène House salon interior"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="border border-[#D5B386]/25 bg-[#1B1714] p-3.5">
                  <div className="font-mono-spec text-[10px] uppercase tracking-widest text-[#D5B386]">
                    Humidity-Proof Care
                  </div>
                  <p className="font-salon-display italic text-base text-[#F4ECE4] mt-1">
                    Smooth, frizz-free hair styling tailored for Kerala weather.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="border-y border-[#D5B386]/25 bg-[#1A1613] py-3 overflow-hidden select-none">
        <div className="animate-marquee-slow flex items-center gap-10 font-salon-display italic text-base sm:text-lg text-[#D5B386]">
          {[
            'FRENCH BALAYAGE',
            'KÉRASTASE HAIR SPA',
            'KERALA BRIDAL SUITE',
            'GLASS-SKIN FACIALS',
            'FRENCH BALAYAGE',
            'KÉRASTASE HAIR SPA',
            'KERALA BRIDAL SUITE',
          ].map((text, idx) => (
            <span key={idx} className="shrink-0 flex items-center gap-10">
              <span>{text}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#B65B43]" />
            </span>
          ))}
        </div>
      </div>

      {/* SERVICE MENU */}
      <section
        ref={menuRef}
        className="bg-[#F4ECE4] text-[#1A1613] py-12 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="font-mono-spec text-xs font-semibold uppercase tracking-[0.2em] text-[#B65B43]">
                Transparent Service Menu
              </span>
              <h2 className="font-salon-display text-3xl sm:text-4xl font-normal mt-0.5">
                Pick Services &amp; Book Your Chair
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {SALON_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeCat === cat
                      ? 'bg-[#12100E] text-[#F4ECE4]'
                      : 'border border-[#12100E]/20 text-[#52463D] hover:border-[#12100E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleRituals.map((ritual) => {
              const inBag = salonBag.some((s) => s.id === ritual.id)
              return (
                <div
                  key={ritual.id}
                  className="border border-[#12100E]/15 bg-white p-5 flex flex-col justify-between gap-4 hover:border-[#B65B43] transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#B65B43] font-semibold">
                          {ritual.category}
                        </span>
                        <h3 className="font-salon-display text-xl font-semibold text-[#12100E] mt-0.5">
                          {ritual.name}
                        </h3>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-mono-spec text-base font-bold text-[#12100E]">
                          {formatINR(ritual.price)}
                        </div>
                        <div className="font-mono-spec text-[11px] text-[#6B5D52] inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {ritual.duration}m
                        </div>
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-[#52463D]">
                      {ritual.desc}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      inBag ? setSalonBagOpen(true) : addSalonService(ritual)
                    }
                    className={`w-full inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                      inBag
                        ? 'bg-[#B65B43] text-white'
                        : 'bg-[#12100E] text-[#F4ECE4] hover:bg-[#B65B43]'
                    }`}
                  >
                    {inBag ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Added · View Session</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add to Session</span>
                      </>
                    )}
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* STYLISTS + BRIDAL LOUNGE */}
      <section
        id="stylists"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STYLISTS.map((s) => (
            <div
              key={s.id}
              className="border border-[#D5B386]/25 bg-[#191613] p-5 flex items-center justify-between gap-4"
            >
              <div>
                <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#D5B386]">
                  {s.title}
                </span>
                <h3 className="font-salon-display text-xl text-[#F4ECE4] mt-0.5">
                  {s.name}
                </h3>
                <p className="text-xs text-[#C2B6AA] mt-0.5">{s.specialty}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setChosenStylist(s.name)
                  setSalonBagOpen(true)
                }}
                className="border border-[#D5B386]/40 px-3 py-1.5 text-xs text-[#D5B386] hover:bg-[#D5B386] hover:text-[#12100E] transition-colors shrink-0"
              >
                Book
              </button>
            </div>
          ))}
        </div>

        <div
          id="bridal-lounge"
          className="border border-[#D5B386]/35 bg-[#1B1714] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono-spec text-[10px] uppercase tracking-widest text-[#D5B386]">
              <Crown className="h-3.5 w-3.5" />
              <span>Private Bridal Suite · On-Location Teams Across Kerala</span>
            </span>
            <h2 className="font-salon-display text-2xl sm:text-3xl text-[#F4ECE4]">
              Kerala Wedding &amp; Trousseau Packages
            </h2>
            <p className="text-xs sm:text-sm text-[#C2B6AA]">
              Includes skin prep, trial look, HD bridal finish, and on-location wedding venue travel across Kochi, Thrissur, Calicut &amp; Trivandrum.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              addSalonService(RITUALS[4])
              setSalonBagOpen(true)
            }}
            className="inline-flex items-center justify-center gap-2 bg-[#D5B386] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#12100E] hover:bg-[#e8cca2] transition-colors shrink-0"
          >
            <Sparkles className="h-4 w-4" />
            <span>Add Bridal Suite · ₹28,000</span>
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#D5B386]/20 bg-[#0D0B0A] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div>
            <div className="font-salon-display text-xl text-[#F4ECE4]">SOLÈNE HOUSE</div>
            <p className="text-[#9F9184] mt-0.5">
              Panampilly Nagar, Kochi · Beach Road, Calicut · Kowdiar, Trivandrum
            </p>
          </div>
          <span className="font-mono-spec text-[11px] uppercase tracking-widest text-[#D5B386]">
            concierge@solenehouse.in
          </span>
        </div>
      </footer>

      {/* CHAIR SESSION DRAWER */}
      <AnimatePresence>
        {salonBagOpen && (
          <div className="fixed inset-0 z-[75] flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSalonBagOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F4ECE4] text-[#12100E] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#12100E]/15 px-6 py-4 bg-white">
                <div className="flex items-center gap-2">
                  <Scissors className="h-4 w-4 text-[#B65B43]" />
                  <h2 className="font-salon-display text-2xl font-semibold">
                    Your Salon Session
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSalonBagOpen(false)}
                  aria-label="Close session drawer"
                  className="p-1.5 text-[#52463D] hover:text-[#12100E]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {bookingDone ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-3">
                  <div className="h-14 w-14 rounded-full bg-[#12100E] text-[#D5B386] flex items-center justify-center">
                    <Check className="h-7 w-7" />
                  </div>
                  <h3 className="font-salon-display text-3xl">Chair Reserved</h3>
                  <p className="text-xs text-[#52463D]">
                    Booked with {chosenStylist} at {chosenTime}.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleBookChair}
                  className="flex-1 flex flex-col justify-between overflow-y-auto"
                >
                  <div className="p-6 space-y-4">
                    {salonBag.length === 0 ? (
                      <div className="border border-dashed border-[#12100E]/25 p-6 text-center space-y-2">
                        <p className="font-salon-display text-xl">No services selected</p>
                        <p className="text-xs text-[#52463D]">
                          Tap “Add to Session” on any hair, skin, or bridal service to book.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {salonBag.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-start justify-between gap-3 bg-white border border-[#12100E]/12 p-3"
                          >
                            <div>
                              <div className="text-sm font-semibold">{item.name}</div>
                              <div className="font-mono-spec text-[11px] text-[#6B5D52]">
                                {item.duration} mins · {formatINR(item.price)}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeSalonService(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#6B5D52] hover:text-[#B65B43] p-1"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="space-y-3 border-t border-[#12100E]/15 pt-4">
                      <div>
                        <label className="block font-mono-spec text-[10px] uppercase tracking-widest text-[#6B5D52] mb-1">
                          Select Stylist
                        </label>
                        <select
                          value={chosenStylist}
                          onChange={(e) => setChosenStylist(e.target.value)}
                          className="w-full border border-[#12100E]/20 bg-white px-3 py-2 text-xs font-medium"
                        >
                          {STYLISTS.map((s) => (
                            <option key={s.id}>{s.name}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block font-mono-spec text-[10px] uppercase tracking-widest text-[#6B5D52] mb-1.5">
                          Time Slot
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {CHAIR_TIMES.map((time) => (
                            <button
                              key={time}
                              type="button"
                              onClick={() => setChosenTime(time)}
                              className={`px-2.5 py-1.5 font-mono-spec text-[11px] font-semibold transition-colors ${
                                chosenTime === time
                                  ? 'bg-[#12100E] text-[#F4ECE4]'
                                  : 'bg-white border border-[#12100E]/15 text-[#12100E]'
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <input
                          type="text"
                          required
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="Your Name *"
                          className="border border-[#12100E]/20 bg-white px-3 py-2 text-xs"
                        />
                        <input
                          type="tel"
                          required
                          value={guestPhone}
                          onChange={(e) => setGuestPhone(e.target.value)}
                          placeholder="WhatsApp / Mobile *"
                          className="border border-[#12100E]/20 bg-white px-3 py-2 text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-[#12100E]/15 bg-white p-6 space-y-3">
                    <div className="flex justify-between text-xs text-[#52463D]">
                      <span>Duration</span>
                      <span className="font-mono-spec font-semibold text-[#12100E]">
                        {totalMinutes} mins
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-[#12100E]">
                      <span>Total</span>
                      <span className="font-mono-spec">{formatINR(totalPrice)}</span>
                    </div>
                    <button
                      type="submit"
                      disabled={salonBag.length === 0}
                      className="w-full bg-[#B65B43] disabled:opacity-45 py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#9c4933] transition-colors flex items-center justify-center gap-2"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Reserve Salon Session</span>
                    </button>
                  </div>
                </form>
              )}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
