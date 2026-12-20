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
  'All Rituals',
  'Hair Couture',
  'Scalp & Botanicals',
  'Bridal & Editorial',
  'Men’s Grooming',
]

const RITUALS = [
  {
    id: 'balayage-couture',
    name: 'Lived-In French Balayage & Gloss',
    category: 'Hair Couture',
    duration: 150,
    price: 9800,
    productHouse: 'Olaplex + Shu Uemura',
    stylistLevel: 'Art Director',
    desc: 'Hand-painted dimensional ribbon highlights finished with pH-balancing botanical gloss and signature blowout.',
  },
  {
    id: 'precision-cut',
    name: 'Architectural Cut & Silk Blowout',
    category: 'Hair Couture',
    duration: 60,
    price: 3400,
    productHouse: 'Kérastase Chronologiste',
    stylistLevel: 'Creative Stylist',
    desc: 'Face-framing dry & wet sculpting tailored to natural bone structure, movement, and effortless home styling.',
  },
  {
    id: 'head-spa',
    name: 'Japanese Head Spa & Scalp Detox',
    category: 'Scalp & Botanicals',
    duration: 75,
    price: 5200,
    productHouse: 'Davines Naturaltech',
    stylistLevel: 'Scalp Therapist',
    desc: 'Micro-mist waterfall therapy, lymphatic cranial massage, and high-frequency follicle oxygenation.',
  },
  {
    id: 'glass-facial',
    name: 'Cellular Glass-Skin Peptide Facial',
    category: 'Scalp & Botanicals',
    duration: 75,
    price: 6800,
    productHouse: 'Augustinus Bader',
    stylistLevel: 'Senior Aesthetician',
    desc: 'Lymphatic sculpting, cold cryo-spheres, and LED phototherapy for immediate red-carpet luminosity.',
  },
  {
    id: 'bridal-suite',
    name: 'Private Bridal Trousseau Suite',
    category: 'Bridal & Editorial',
    duration: 210,
    price: 32000,
    productHouse: 'Armani Beauty + Hourglass',
    stylistLevel: 'Lead Bridal Artist',
    desc: 'Full private suite reservation including airbrush editorial finish, drape artistry, and bespoke hair architecture.',
  },
  {
    id: 'groom-tailor',
    name: 'Bespoke Barbering & Charcoal Ritual',
    category: 'Men’s Grooming',
    duration: 60,
    price: 2600,
    productHouse: 'Aesop + Acqua di Parma',
    stylistLevel: 'Master Barber',
    desc: 'Precision scissor crop, hot eucalyptus towel straight-razor shave, and soothing botanical skin finish.',
  },
]

const STYLISTS = [
  {
    id: 'celine',
    name: 'Anaïs Verma',
    title: 'Creative Hair Director',
    specialty: 'Editorial Cuts · French Balayage',
    credits: 'Vogue India · Paris Fashion Week Backstage',
  },
  {
    id: 'kabir-hair',
    name: 'Kabir Merchant',
    title: 'Master Colourist & Texture Lead',
    specialty: 'Dimensional Brunettes · Curly Couture',
    credits: '12 Years · London Vidal Sassoon Trained',
  },
  {
    id: 'mehak',
    name: 'Mehak Oberoi',
    title: 'Bridal & Skin Aesthetics Director',
    specialty: 'Glass-Skin Bridal · Cryo Sculpting',
    credits: '320+ Destination Brides Across Udaipur & Goa',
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
  const [activeCat, setActiveCat] = useState('All Rituals')
  const [chosenStylist, setChosenStylist] = useState(STYLISTS[0].name)
  const [chosenTime, setChosenTime] = useState('03:45 PM')
  const [guestName, setGuestName] = useState('')
  const [guestPhone, setGuestPhone] = useState('')
  const [bookingDone, setBookingDone] = useState(false)

  const visibleRituals = useMemo(() => {
    return activeCat === 'All Rituals'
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
      `${salonBag.length} rituals (${totalMinutes} mins) with ${chosenStylist} at ${chosenTime}.`
    )
    setTimeout(() => {
      clearSalonBag()
      setBookingDone(false)
      setSalonBagOpen(false)
      setGuestName('')
      setGuestPhone('')
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-[#12100E] text-[#F4ECE4] font-salon-body">
      {/* =================================================================== */}
      {/* RUNWAY EDITORIAL HEADER (Velvet Espresso + Champagne Gold)          */}
      {/* =================================================================== */}
      <header className="sticky top-11 z-40 bg-[#12100E]/92 backdrop-blur-md border-b border-[#D5B386]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-salon-display text-2xl sm:text-3xl font-semibold tracking-wide text-[#F4ECE4]">
              SOLÈNE
            </span>
            <span className="hidden sm:inline-block font-mono-spec text-[10px] uppercase tracking-[0.22em] text-[#D5B386]">
              Hair &amp; Botanical House
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-[#CFC4B8]">
            <button
              type="button"
              onClick={() => menuRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-[#D5B386] transition-colors"
            >
              Ritual Menu
            </button>
            <a href="#stylists" className="hover:text-[#D5B386] transition-colors">
              Creative Directors
            </a>
            <a href="#bridal-lounge" className="hover:text-[#D5B386] transition-colors">
              Bridal Lounge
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

      {/* =================================================================== */}
      {/* HIGH-FASHION VOGUE RUNWAY HERO                                      */}
      {/* =================================================================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 border border-[#D5B386]/35 px-3.5 py-1 font-mono-spec text-[10px] uppercase tracking-[0.22em] text-[#D5B386]">
              <Scissors className="h-3 w-3" />
              <span>Juhu, Mumbai · Khan Market, New Delhi</span>
            </div>

            <h1 className="font-salon-display text-5xl sm:text-6xl xl:text-7xl font-normal leading-[0.95] tracking-tight text-[#F4ECE4]">
              Hair Couture.{' '}
              <span className="italic text-[#D5B386]">
                Rituals in Quiet Luxury.
              </span>
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-[#C2B6AA] max-w-lg">
              An intimate sanctuary of bespoke French balayage, Japanese micro-mist head spas, and editorial bridal artistry. Curate your personal chair session below and reserve your exact stylist time slot.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => menuRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 bg-[#B65B43] px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#9c4933] transition-colors"
              >
                <span>Curate Your Session</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setSalonBagOpen(true)}
                className="inline-flex items-center gap-2 border border-[#D5B386]/40 px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#F4ECE4] hover:border-[#D5B386] transition-colors"
              >
                <span>Open Chair Bag ({salonBag.length})</span>
              </button>
            </div>
          </motion.div>

          {/* Right Overlapping Dual-Frame Salon Lookbook */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-7 overflow-hidden border border-[#D5B386]/25 aspect-[4/5]">
                <img
                  src={salonPortraitImg}
                  alt="Glossy editorial blowout waves at Solène House"
                  className="h-full w-full object-cover animate-editorial-zoom"
                />
              </div>
              <div className="col-span-5 space-y-4">
                <div className="overflow-hidden border border-[#D5B386]/25 aspect-[4/3]">
                  <img
                    src={salonHeroImg}
                    alt="Solène House walnut and champagne brass salon interior"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="border border-[#D5B386]/25 bg-[#1B1714] p-4">
                  <div className="font-mono-spec text-[10px] uppercase tracking-widest text-[#D5B386]">
                    House Philosophy
                  </div>
                  <p className="font-salon-display italic text-lg text-[#F4ECE4] mt-1">
                    “Every appointment begins with a silent scalp &amp; tone consultation.”
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* RUNWAY MARQUEE RIBBON                                               */}
      {/* =================================================================== */}
      <div className="border-y border-[#D5B386]/25 bg-[#1A1613] py-3.5 overflow-hidden select-none">
        <div className="animate-marquee-slow flex items-center gap-10 font-salon-display italic text-lg sm:text-xl text-[#D5B386]">
          {[
            'FRENCH BALAYAGE ATELIER',
            'KÉRASTASE CHRONOLOGISTE',
            'JAPANESE MICRO-MIST HEAD SPA',
            'PRIVATE BRIDAL TROUSSEAU SUITE',
            'AUGUSTINUS BADER CELLULAR FACIALS',
            'FRENCH BALAYAGE ATELIER',
            'KÉRASTASE CHRONOLOGISTE',
            'JAPANESE MICRO-MIST HEAD SPA',
          ].map((text, idx) => (
            <span key={idx} className="shrink-0 flex items-center gap-10">
              <span>{text}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#B65B43]" />
            </span>
          ))}
        </div>
      </div>

      {/* =================================================================== */}
      {/* WARM SILK RITUAL MENU & SESSION BUILDER                             */}
      {/* =================================================================== */}
      <section
        ref={menuRef}
        className="bg-[#F4ECE4] text-[#1A1613] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="font-mono-spec text-xs font-semibold uppercase tracking-[0.2em] text-[#B65B43]">
                Curated Service Menu
              </span>
              <h2 className="font-salon-display text-4xl sm:text-5xl font-normal mt-1">
                Build Your Salon Ritual Session
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {SALON_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleRituals.map((ritual) => {
              const inBag = salonBag.some((s) => s.id === ritual.id)
              return (
                <motion.div
                  key={ritual.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border border-[#12100E]/15 bg-white p-6 flex flex-col justify-between gap-5 hover:border-[#B65B43] transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#B65B43] font-semibold">
                          {ritual.category} · {ritual.productHouse}
                        </span>
                        <h3 className="font-salon-display text-2xl font-semibold text-[#12100E] mt-0.5">
                          {ritual.name}
                        </h3>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-mono-spec text-lg font-bold text-[#12100E]">
                          {formatINR(ritual.price)}
                        </div>
                        <div className="font-mono-spec text-[11px] text-[#6B5D52] inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {ritual.duration}m
                        </div>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed text-[#52463D]">
                      {ritual.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-[#12100E]/10 pt-4">
                    <span className="font-mono-spec text-[11px] text-[#6B5D52]">
                      Performed by {ritual.stylistLevel}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        inBag ? setSalonBagOpen(true) : addSalonService(ritual)
                      }
                      className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                        inBag
                          ? 'bg-[#B65B43] text-white'
                          : 'bg-[#12100E] text-[#F4ECE4] hover:bg-[#B65B43]'
                      }`}
                    >
                      {inBag ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>In Session · View</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add to Session</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CREATIVE DIRECTORS & PRIVATE BRIDAL LOUNGE                          */}
      {/* =================================================================== */}
      <section
        id="stylists"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-16"
      >
        <div className="space-y-8">
          <div className="max-w-xl">
            <span className="font-mono-spec text-xs uppercase tracking-[0.2em] text-[#D5B386]">
              The Artists
            </span>
            <h2 className="font-salon-display text-3xl sm:text-5xl font-normal text-[#F4ECE4] mt-1">
              Creative Directors &amp; Specialists
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STYLISTS.map((s) => (
              <div
                key={s.id}
                className="border border-[#D5B386]/25 bg-[#191613] p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2">
                  <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#D5B386]">
                    {s.title}
                  </span>
                  <h3 className="font-salon-display text-2xl text-[#F4ECE4]">
                    {s.name}
                  </h3>
                  <p className="text-xs text-[#C2B6AA]">{s.specialty}</p>
                </div>
                <div className="border-t border-[#D5B386]/15 pt-4 flex items-center justify-between gap-2 text-[11px] font-mono-spec text-[#9F9184]">
                  <span>{s.credits}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setChosenStylist(s.name)
                      setSalonBagOpen(true)
                    }}
                    className="text-[#D5B386] underline shrink-0"
                  >
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Private Bridal Lounge Banner */}
        <div
          id="bridal-lounge"
          className="border border-[#D5B386]/35 bg-gradient-to-r from-[#1E1915] to-[#14110F] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-8 space-y-3">
            <span className="inline-flex items-center gap-2 font-mono-spec text-[11px] uppercase tracking-widest text-[#D5B386]">
              <Crown className="h-4 w-4" />
              <span>Private Bridal Suite · Destination Team</span>
            </span>
            <h2 className="font-salon-display text-3xl sm:text-4xl text-[#F4ECE4]">
              Trousseau Prep, Trial Sessions &amp; On-Location Bridal Squads
            </h2>
            <p className="text-sm text-[#C2B6AA] max-w-2xl">
              Reserve our private travertine suite in Mumbai or fly our three-artist bridal team to Udaipur, Jaipur, Goa, or Lake Como for multi-day wedding celebrations.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={() => {
                addSalonService(RITUALS[4])
                setSalonBagOpen(true)
              }}
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2 bg-[#D5B386] px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#12100E] hover:bg-[#e8cca2] transition-colors"
            >
              <Sparkles className="h-4 w-4" />
              <span>Add Bridal Suite · ₹32,000</span>
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* RUNWAY SALON FOOTER                                                 */}
      {/* =================================================================== */}
      <footer className="border-t border-[#D5B386]/20 bg-[#0D0B0A] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div>
            <div className="font-salon-display text-2xl text-[#F4ECE4]">
              SOLÈNE HOUSE
            </div>
            <p className="text-[#9F9184] mt-1">
              14th Road, Juhu, Mumbai · Middle Lane, Khan Market, New Delhi
            </p>
          </div>
          <span className="font-mono-spec text-[11px] uppercase tracking-widest text-[#D5B386]">
            concierge@solenehouse.in · Tue–Sun 10 AM – 8:30 PM
          </span>
        </div>
      </footer>

      {/* =================================================================== */}
      {/* LIVE CHAIR SESSION BOOKING DRAWER                                   */}
      {/* =================================================================== */}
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
                    Your Chair Session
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
                    Looking forward to welcoming you with {chosenStylist} at {chosenTime}.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleBookChair}
                  className="flex-1 flex flex-col justify-between overflow-y-auto"
                >
                  <div className="p-6 space-y-5">
                    {salonBag.length === 0 ? (
                      <div className="border border-dashed border-[#12100E]/25 p-6 text-center space-y-2">
                        <p className="font-salon-display text-xl">
                          No rituals selected yet
                        </p>
                        <p className="text-xs text-[#52463D]">
                          Tap “Add to Session” on any hair, scalp, or bridal ritual to calculate duration and reserve your chair.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {salonBag.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-start justify-between gap-3 bg-white border border-[#12100E]/12 p-3.5"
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

                    {/* Stylist & Chair Time Selector */}
                    <div className="space-y-3 border-t border-[#12100E]/15 pt-4">
                      <div>
                        <label className="block font-mono-spec text-[10px] uppercase tracking-widest text-[#6B5D52] mb-1">
                          Select Creative Artist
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
                          Preferred Chair Slot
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

                  {/* Sticky Footer Totals */}
                  <div className="border-t border-[#12100E]/15 bg-white p-6 space-y-3">
                    <div className="flex justify-between text-xs text-[#52463D]">
                      <span>Total Session Duration</span>
                      <span className="font-mono-spec font-semibold text-[#12100E]">
                        {totalMinutes} mins
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-[#12100E]">
                      <span>Estimated Total</span>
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
