import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  HeartPulse,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react'
import { useRef, useState } from 'react'
import dentalHeroImg from '../assets/dental-clinic.jpg'
import dentalSmileImg from '../assets/dental-smile.jpg'
import { formatINR } from '../config/brand'
import { usePortfolio } from '../context/usePortfolio'

const TREATMENTS = [
  {
    id: 'aligners',
    name: 'Clear Aligners (Invisible Braces)',
    badge: '3D Digital Scan',
    duration: '6 – 12 Months',
    visits: '4 Check-ups',
    feeRange: '₹58,000 – ₹1,45,000',
    painLevel: 'No Metal Wires · Comfortable',
    summary:
      'Straighten crowded or gapped teeth using crystal-clear removable trays designed from a 10-minute 3D mouth scan.',
    steps: [
      'Fast 3D digital scan to preview your final smile',
      'Custom clear trays changed every 10–14 days at home',
      'Complimentary post-treatment retainers included',
    ],
  },
  {
    id: 'veneers',
    name: 'Porcelain Smile Veneers',
    badge: 'Natural Look',
    duration: '2 Visits (7 Days)',
    visits: '2 Visits',
    feeRange: '₹18,000 – ₹28,000 / tooth',
    painLevel: 'Minimal Enamel Trim',
    summary:
      'Thin, stain-proof ceramic shells matched to your natural tooth colour to fix chips, gaps, and deep discoloration.',
    steps: [
      'Test a temporary smile mock-up before any bonding',
      'Precision-fitted German ceramic shells by master labs',
      '10-year warranty with annual dental polish',
    ],
  },
  {
    id: 'implants',
    name: 'Single-Day Dental Implants',
    badge: '3D Guided',
    duration: '45 Mins Placement',
    visits: '2 Visits',
    feeRange: '₹32,000 – ₹54,000',
    painLevel: 'Gentle Numbing · Quick Healing',
    summary:
      'Replace missing teeth permanently with Swiss titanium implants placed cleanly using 3D bone mapping.',
    steps: [
      'Low-dose 3D X-ray scan for exact placement',
      'Gentle numbing without sharp syringe sting',
      'Natural-looking zirconia tooth crown matched to your bite',
    ],
  },
  {
    id: 'whitening',
    name: 'Laser Teeth Whitening',
    badge: '45-Min Visit',
    duration: '45 Minutes',
    visits: '1 Visit',
    feeRange: '₹11,500',
    painLevel: 'Safe on Sensitive Teeth',
    summary:
      'Brighten coffee and tea stains by up to 6 shades in one lunch-hour session using cold LED whitening.',
    steps: [
      'Gentle ultrasonic cleaning & stain removal first',
      '3 short LED whitening rounds with gum shield',
      'Protective mineral gel to prevent tooth sensitivity',
    ],
  },
  {
    id: 'rct',
    name: 'Painless Root Canal',
    badge: 'Single Sitting',
    duration: '50 Minutes',
    visits: '1 Visit',
    feeRange: '₹6,500 – ₹9,500',
    painLevel: 'Microscope Assisted · Zero Pain',
    summary:
      'Save an aching or infected tooth comfortably in a single visit using gentle numbing and high-zoom optics.',
    steps: [
      'Calm numbing before the procedure starts',
      'Deep ultrasonic cleaning under dental microscope',
      'Digital scan for a custom-fit protective cap',
    ],
  },
]

const SPECIALISTS = [
  {
    id: 'lakshmi',
    name: 'Dr. Lakshmi Menon, MDS',
    role: 'Veneers & Implant Specialist',
    exp: '14 Yrs Experience · Kozhikode & London Trained',
    initials: 'LM',
  },
  {
    id: 'vivek',
    name: 'Dr. Vivek Varghese, MDS',
    role: 'Orthodontist (Aligners & Braces)',
    exp: '11 Yrs Experience · 1,400+ Aligner Cases',
    initials: 'VV',
  },
  {
    id: 'fathima',
    name: 'Dr. Fathima Rasheed, MDS',
    role: 'Painless Root Canal & Laser Care',
    exp: '9 Yrs Experience · Microscope Endodontist',
    initials: 'FR',
  },
]

const ESTIMATOR_ITEMS = [
  { id: 'consult', label: 'Doctor Checkup & 3D Scan', price: 1200 },
  { id: 'airflow', label: 'Scaling & Stain Polish', price: 2800 },
  { id: 'zoom', label: 'Laser Teeth Whitening', price: 11500 },
  { id: 'rct', label: 'Painless Root Canal', price: 7500 },
  { id: 'crown', label: 'Zirconia Tooth Cap', price: 14000 },
]

const TIME_SLOTS = ['10:30 AM', '12:00 PM', '03:15 PM', '04:30 PM', '06:15 PM']

export function DentalClinicPage() {
  const { pushToast } = usePortfolio()
  const bookingRef = useRef(null)

  const [selectedTreatmentId, setSelectedTreatmentId] = useState(TREATMENTS[0].id)
  const [selectedEstimates, setSelectedEstimates] = useState(['consult', 'airflow'])

  const [clinicBranch, setClinicBranch] = useState('Panampilly Nagar, Kochi')
  const [selectedDoctor, setSelectedDoctor] = useState(SPECIALISTS[0].name)
  const [selectedDate, setSelectedDate] = useState('Tomorrow · Tue')
  const [selectedSlot, setSelectedSlot] = useState('04:30 PM')
  const [patientName, setPatientName] = useState('')
  const [patientPhone, setPatientPhone] = useState('')
  const [confirmedPass, setConfirmedPass] = useState(null)

  const activeTreatment =
    TREATMENTS.find((t) => t.id === selectedTreatmentId) || TREATMENTS[0]

  const toggleEstimate = (id) => {
    setSelectedEstimates((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const estimateTotal = selectedEstimates.reduce((sum, id) => {
    const item = ESTIMATOR_ITEMS.find((e) => e.id === id)
    return sum + (item ? item.price : 0)
  }, 0)

  const handleConfirmVisit = (e) => {
    e.preventDefault()
    const pass = {
      patient: patientName || 'Valued Patient',
      branch: clinicBranch,
      doctor: selectedDoctor,
      date: selectedDate,
      slot: selectedSlot,
      token: `ALBA-${Math.floor(1000 + Math.random() * 9000)}`,
    }
    setConfirmedPass(pass)
    pushToast(
      'Dental Visit Confirmed',
      `${pass.date} at ${pass.slot} · ${pass.branch}`
    )
  }

  return (
    <div className="min-h-screen bg-[#F7FAF8] text-[#153B33] font-dental-body">
      {/* TOP BAR */}
      <div className="bg-[#153B33] text-[#E4EFEA] py-2 px-4">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-spec">
          <span>KOCHI · TRIVANDRUM · CALICUT · MON–SAT 9 AM – 8 PM</span>
          <span className="inline-flex items-center gap-1.5 text-[#D8C39E]">
            <Phone className="h-3 w-3" /> Same-Day Care: +91 484 401 9900
          </span>
        </div>
      </div>

      {/* HEADER */}
      <header className="sticky top-11 z-40 bg-[#F7FAF8]/95 backdrop-blur-md border-b border-[#153B33]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-[#E4EFEA] text-[#153B33] border border-[#153B33]/15">
              <HeartPulse className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <div className="font-dental-display text-base sm:text-xl font-semibold tracking-tight text-[#153B33] leading-none whitespace-nowrap">
                Alba Dental
              </div>
              <div className="font-mono-spec text-[9px] sm:text-[10px] uppercase tracking-widest text-[#617B74] mt-0.5 truncate">
                Kerala Smile &amp; Implant Clinics
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-[#153B33]/80">
            <a href="#treatments" className="hover:text-[#9C7E54] transition-colors">
              Treatments
            </a>
            <a href="#cost-guide" className="hover:text-[#9C7E54] transition-colors">
              Prices &amp; Doctors
            </a>
          </nav>

          <button
            type="button"
            onClick={() => bookingRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#153B33] px-3.5 sm:px-5 py-2 sm:py-2.5 text-xs font-semibold text-white whitespace-nowrap shadow-sm hover:bg-[#1e5247] transition-colors"
          >
            <span className="sm:hidden">Book Visit</span>
            <span className="hidden sm:inline">Book Chair Visit</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E4EFEA] px-3.5 py-1.5 text-xs font-semibold text-[#153B33]">
              <ShieldCheck className="h-4 w-4 text-[#153B33]" />
              <span>Gentle Numbing · 3D Digital Scans · Clear Prices</span>
            </span>

            <h1 className="font-dental-display text-4xl sm:text-5xl xl:text-6xl font-normal leading-[1.06] tracking-tight text-[#153B33]">
              Gentle Dental Care,{' '}
              <span className="italic text-[#8C6D46]">Without the Fear.</span>
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-[#43615A] max-w-xl">
              Visit a calm clinic in Kochi, Trivandrum, or Calicut—with painless treatments, friendly specialist doctors, and full cost clarity before we start.
            </p>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: '3D Scan', sub: 'No messy moulds' },
                { label: '4.98 ★', sub: '1,400+ patient reviews' },
                { label: '0% EMI', sub: 'Easy monthly split' },
              ].map((badge) => (
                <div
                  key={badge.label}
                  className="rounded-2xl bg-white border border-[#153B33]/10 p-3 shadow-sm"
                >
                  <div className="text-xs sm:text-sm font-bold text-[#153B33]">{badge.label}</div>
                  <div className="text-[11px] text-[#617B74] mt-0.5">{badge.sub}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => bookingRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 rounded-full bg-[#153B33] px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#1e5247] transition-all"
              >
                <span>Pick Your Appointment Slot</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#treatments"
                className="inline-flex items-center gap-2 rounded-full border border-[#153B33]/25 bg-white px-5 py-3 text-sm font-semibold text-[#153B33] hover:border-[#153B33] transition-all"
              >
                <span>See Treatments</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#153B33]/12 shadow-xl aspect-[16/10]">
              <img
                src={dentalHeroImg}
                alt="Alba Dental calm boutique clinic reception"
                className="h-full w-full object-cover animate-editorial-zoom"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#F7FAF8]/95 backdrop-blur-md p-3.5 border border-[#153B33]/12 shadow-lg flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-600 animate-pulse shrink-0" />
                  <div>
                    <div className="font-mono-spec text-[10px] uppercase tracking-wider text-[#617B74]">
                      Next Open Slot · Kochi
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#153B33]">
                      Tomorrow 04:30 PM · Dr. Lakshmi Menon
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => bookingRef.current?.scrollIntoView({ behavior: 'smooth' })}
                  className="rounded-full bg-[#153B33] px-3.5 py-2 text-xs font-semibold text-white shrink-0"
                >
                  Hold Slot
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TREATMENTS + NATURAL SMILE CARD */}
      <section
        id="treatments"
        className="bg-white border-y border-[#153B33]/10 py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <span className="font-mono-spec text-xs font-semibold uppercase tracking-widest text-[#8C6D46]">
              Simple Guide to Treatments
            </span>
            <h2 className="font-dental-display text-3xl sm:text-4xl font-normal text-[#153B33] mt-1">
              Tap a Treatment to See Time &amp; Price
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2">
              {TREATMENTS.map((t) => {
                const active = t.id === selectedTreatmentId
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTreatmentId(t.id)}
                    className={`w-full flex items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                      active
                        ? 'border-[#153B33] bg-[#153B33] text-white shadow'
                        : 'border-[#153B33]/12 bg-[#F7FAF8] text-[#153B33] hover:border-[#153B33]/40'
                    }`}
                  >
                    <div>
                      <span
                        className={`font-mono-spec text-[10px] uppercase tracking-wider ${
                          active ? 'text-[#D8C39E]' : 'text-[#617B74]'
                        }`}
                      >
                        {t.badge}
                      </span>
                      <div className="text-sm sm:text-base font-bold">{t.name}</div>
                    </div>
                    <span
                      className={`font-mono-spec text-xs font-semibold shrink-0 ${
                        active ? 'text-white' : 'text-[#8C6D46]'
                      }`}
                    >
                      {t.feeRange}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="lg:col-span-7 space-y-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTreatment.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-3xl bg-[#E4EFEA]/65 border border-[#153B33]/15 p-6 space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#153B33]">
                      <Sparkles className="h-3.5 w-3.5 text-[#8C6D46]" />
                      <span>{activeTreatment.painLevel}</span>
                    </span>
                    <span className="font-mono-spec text-xs font-bold text-[#153B33]">
                      {activeTreatment.feeRange}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-dental-display text-2xl sm:text-3xl font-normal text-[#153B33]">
                      {activeTreatment.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#43615A]">
                      {activeTreatment.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 rounded-2xl bg-white p-3.5 border border-[#153B33]/10 text-xs">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-[#8C6D46]" />
                      <span>
                        Time: <strong>{activeTreatment.duration}</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Stethoscope className="h-4 w-4 text-[#8C6D46]" />
                      <span>
                        Visits: <strong>{activeTreatment.visits}</strong>
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {activeTreatment.steps.map((step) => (
                      <div key={step} className="flex items-start gap-2 text-xs sm:text-sm text-[#153B33]">
                        <CheckCircle2 className="h-4 w-4 text-[#153B33] shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Compact Patient Smile Banner */}
              <div className="rounded-2xl overflow-hidden bg-[#F7FAF8] border border-[#153B33]/12 grid grid-cols-1 sm:grid-cols-12 items-center">
                <div className="sm:col-span-5 aspect-[16/10] sm:aspect-auto sm:h-full">
                  <img
                    src={dentalSmileImg}
                    alt="Natural confident smile result"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 p-4 sm:p-5 space-y-2">
                  <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#8C6D46]">
                    Natural Smile Design
                  </span>
                  <h4 className="font-dental-display text-xl text-[#153B33]">
                    Matches Your Face &amp; Natural Tooth Shade
                  </h4>
                  <p className="text-xs text-[#43615A]">
                    Preview your digital smile mock-up before committing to veneers or aligners.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COST ESTIMATOR + DOCTORS + SLOT SCHEDULER */}
      <section
        id="cost-guide"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Cost Estimator */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#153B33]/12 p-6 space-y-4 shadow-sm flex flex-col justify-between">
            <div>
              <span className="font-mono-spec text-[10px] font-semibold uppercase tracking-widest text-[#8C6D46]">
                Check Visit Cost Upfront
              </span>
              <h2 className="font-dental-display text-2xl sm:text-3xl font-normal text-[#153B33] mt-0.5">
                Quick Dental Cost Calculator
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
                {ESTIMATOR_ITEMS.map((item) => {
                  const checked = selectedEstimates.includes(item.id)
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleEstimate(item.id)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                        checked
                          ? 'border-[#153B33] bg-[#E4EFEA]'
                          : 'border-[#153B33]/12 bg-[#F7FAF8] hover:border-[#153B33]/35'
                      }`}
                    >
                      <span className="text-xs font-semibold text-[#153B33]">{item.label}</span>
                      <span className="font-mono-spec text-xs font-bold text-[#8C6D46]">
                        {formatINR(item.price)}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="rounded-2xl bg-[#153B33] text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#D8C39E] block">
                  Estimated Visit Total
                </span>
                <div className="font-dental-display text-3xl font-normal tabular-nums">
                  {formatINR(estimateTotal)}
                </div>
              </div>
              <button
                type="button"
                onClick={() => bookingRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="rounded-full bg-[#D8C39E] px-5 py-2.5 text-xs font-bold text-[#153B33] hover:brightness-105"
              >
                Book Slot Now
              </button>
            </div>
          </div>

          {/* Kerala Specialist Doctors */}
          <div className="lg:col-span-5 rounded-3xl bg-white border border-[#153B33]/12 p-6 space-y-4 shadow-sm">
            <div>
              <span className="font-mono-spec text-[10px] font-semibold uppercase tracking-widest text-[#8C6D46]">
                Specialist Team
              </span>
              <h2 className="font-dental-display text-2xl sm:text-3xl font-normal text-[#153B33] mt-0.5">
                Senior Kerala Doctors
              </h2>
            </div>

            <div className="space-y-3">
              {SPECIALISTS.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-2xl border border-[#153B33]/10 bg-[#F7FAF8] p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E4EFEA] font-dental-display text-sm font-semibold text-[#153B33]">
                      {doc.initials}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#153B33]">{doc.name}</div>
                      <div className="text-[11px] text-[#617B74]">
                        {doc.role} · {doc.exp}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDoctor(doc.name)
                      bookingRef.current?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="text-xs font-semibold text-[#153B33] underline shrink-0"
                  >
                    Book
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SLOT PICKER */}
      <section
        ref={bookingRef}
        className="bg-[#E4EFEA]/70 border-t border-[#153B33]/12 py-12"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-[#153B33]/15 p-6 sm:p-8 shadow-lg">
            <div className="text-center max-w-xl mx-auto mb-6">
              <span className="font-mono-spec text-xs uppercase tracking-widest text-[#8C6D46]">
                Online Booking
              </span>
              <h2 className="font-dental-display text-3xl font-normal text-[#153B33] mt-0.5">
                Book Your Clinic Visit in 30 Seconds
              </h2>
            </div>

            {confirmedPass ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl bg-[#E4EFEA] border border-[#153B33]/20 p-6 text-center space-y-3"
              >
                <Award className="mx-auto h-9 w-9 text-[#153B33]" />
                <div>
                  <span className="font-mono-spec text-xs font-bold text-[#8C6D46]">
                    TOKEN #{confirmedPass.token}
                  </span>
                  <h3 className="font-dental-display text-2xl font-semibold text-[#153B33]">
                    Appointment Booked for {confirmedPass.patient}
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-white rounded-xl p-3.5 border border-[#153B33]/10">
                  <div>
                    <span className="text-[#617B74] block">Clinic</span>
                    <strong>{confirmedPass.branch}</strong>
                  </div>
                  <div>
                    <span className="text-[#617B74] block">Doctor</span>
                    <strong>{confirmedPass.doctor}</strong>
                  </div>
                  <div>
                    <span className="text-[#617B74] block">Time</span>
                    <strong>
                      {confirmedPass.date} · {confirmedPass.slot}
                    </strong>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmedPass(null)}
                  className="text-xs font-semibold text-[#153B33] underline"
                >
                  Book Another Slot
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleConfirmVisit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Clinic Branch</label>
                    <select
                      value={clinicBranch}
                      onChange={(e) => setClinicBranch(e.target.value)}
                      className="w-full rounded-xl border border-[#153B33]/20 bg-[#F7FAF8] px-3 py-2 text-sm focus:border-[#153B33] focus:outline-none"
                    >
                      <option>Panampilly Nagar, Kochi</option>
                      <option>Kowdiar, Trivandrum</option>
                      <option>Mavoor Road, Calicut</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Select Doctor</label>
                    <select
                      value={selectedDoctor}
                      onChange={(e) => setSelectedDoctor(e.target.value)}
                      className="w-full rounded-xl border border-[#153B33]/20 bg-[#F7FAF8] px-3 py-2 text-sm focus:border-[#153B33] focus:outline-none"
                    >
                      {SPECIALISTS.map((s) => (
                        <option key={s.id}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Day</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Tomorrow · Tue', 'Thu 24 Dec', 'Fri 25 Dec'].map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setSelectedDate(d)}
                          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                            selectedDate === d
                              ? 'bg-[#153B33] text-white'
                              : 'bg-[#F7FAF8] border border-[#153B33]/15 text-[#153B33]'
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Time Slot</label>
                    <div className="flex flex-wrap gap-1.5">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`rounded-lg px-2.5 py-1.5 font-mono-spec text-xs font-semibold transition-all ${
                            selectedSlot === slot
                              ? 'bg-[#8C6D46] text-white'
                              : 'bg-[#F7FAF8] border border-[#153B33]/15 text-[#153B33]'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Patient Name *"
                    className="w-full rounded-xl border border-[#153B33]/20 bg-[#F7FAF8] px-3.5 py-2.5 text-sm focus:border-[#153B33] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="WhatsApp / Mobile *"
                    className="w-full rounded-xl border border-[#153B33]/20 bg-[#F7FAF8] px-3.5 py-2.5 text-sm focus:border-[#153B33] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#153B33] py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#1e5247] transition-colors flex items-center justify-center gap-2"
                >
                  <Calendar className="h-4 w-4" />
                  <span>
                    Confirm {selectedDate} at {selectedSlot}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#153B33] text-[#E4EFEA] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div>
            <div className="font-dental-display text-xl font-semibold text-white">
              Alba Dental Practice
            </div>
            <p className="text-[#E4EFEA]/80 mt-0.5 inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> Panampilly Nagar, Kochi · Kowdiar, Trivandrum
            </p>
          </div>
          <span className="font-mono-spec text-[11px] text-[#D8C39E]">
            care@albadental.in
          </span>
        </div>
      </footer>
    </div>
  )
}
