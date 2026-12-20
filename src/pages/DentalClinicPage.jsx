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
    name: 'Invisible Clear Aligners',
    badge: '3D Digital Scan',
    duration: '6 – 12 Months',
    visits: '4 Check-ins',
    feeRange: '₹58,000 – ₹1,45,000',
    painLevel: 'Zero Brackets · Zero Pain',
    summary:
      'Custom 3D-printed crystal-clear aligner trays mapped with iTero digital intraoral scanning—zero messy putty impressions.',
    steps: [
      '10-minute 3D intraoral scan & instant digital smile simulation',
      'Precision clear trays delivered with remote progress check-ins',
      'Complimentary post-alignment retainers & enamel polish',
    ],
  },
  {
    id: 'veneers',
    name: 'Porcelain Smile Veneers',
    badge: 'Minimal-Prep Ceramic',
    duration: '2 Visits (7 Days)',
    visits: '2 Appointments',
    feeRange: '₹18,000 – ₹28,000 / tooth',
    painLevel: 'Microscopic Enamel Preservation',
    summary:
      'Hand-layered Swiss E-max porcelain veneers crafted to match natural light translucency, lip line harmony, and facial proportion.',
    steps: [
      'Mock-up trial smile so you test-drive your new smile before bonding',
      'Ultra-thin 0.3mm German ceramic layering by master ceramists',
      '10-year structural warranty & annual hygiene check included',
    ],
  },
  {
    id: 'implants',
    name: 'Single-Day Titanium Implants',
    badge: 'Guided CBCT Surgery',
    duration: '45 Mins Placement',
    visits: '2 Visits',
    feeRange: '₹32,000 – ₹54,000',
    painLevel: 'Computer-Guided Flapless Comfort',
    summary:
      'Swiss Straumann & Nobel Biocare implants placed using 3D CBCT surgical guides for rapid healing and lifelike zirconia crowns.',
    steps: [
      'Low-dose 3D CBCT bone mapping for millimeter-accurate placement',
      'Wand computer-controlled local anesthesia (no syringe sting)',
      'Biocompatible zirconia crown matched precisely to adjacent teeth',
    ],
  },
  {
    id: 'whitening',
    name: 'Philips Zoom Laser Whitening',
    badge: '45-Min Chairside',
    duration: '45 Minutes',
    visits: 'Single Visit',
    feeRange: '₹11,500',
    painLevel: 'Desensitizing Enamel Shield',
    summary:
      'Cold-LED photo-activated whitening that lifts up to 6 shades safely in a single lunch-hour session without post-op zingers.',
    steps: [
      'Ultrasonic Swiss EMS Airflow stain & tartar cleansing',
      '3 x 15-minute LED whitening cycles with gingival protection',
      'Nano-hydroxyapatite remineralizing serum finish',
    ],
  },
  {
    id: 'rct',
    name: 'Microscope Root Canal',
    badge: 'Single-Sitting Endodontics',
    duration: '50 Minutes',
    visits: '1 Visit',
    feeRange: '₹6,500 – ₹9,500',
    painLevel: 'ZEISS 25x Magnification · Painless',
    summary:
      'Performed under Zeiss dental operating microscopes with apex locators and biocompatible sealing so infected teeth stay saved for decades.',
    steps: [
      'Computerized painless numbing & rubber-dam isolation',
      'Ultrasonic rotary canal disinfection under 25x optics',
      '3D thermal obturation & digital crown scan on the same day',
    ],
  },
]

const SPECIALISTS = [
  {
    id: 'meera',
    name: 'Dr. Meera Nair, MDS',
    role: 'Lead Prosthodontist & Implantologist',
    exp: '14 Years · King’s College London Fellow',
    reg: 'KSDC Reg #38412-A',
    initials: 'MN',
    bio: 'Specialises in biomimetic porcelain veneers, full-mouth rehabilitation, and guided Swiss implantology.',
  },
  {
    id: 'kabir',
    name: 'Dr. Kabir Sen, MDS',
    role: 'Principal Orthodontist & Clear Aligner Lead',
    exp: '11 Years · Diamond Invisalign Provider',
    reg: 'MSC Reg #41902-B',
    initials: 'KS',
    bio: 'Over 1,600 digital aligner cases completed with airway-focused facial balance and zero-extraction protocols.',
  },
  {
    id: 'rhea',
    name: 'Dr. Rhea D’Souza, MDS',
    role: 'Microscopic Endodontist & Laser Specialist',
    exp: '9 Years · Zeiss Microscope Certified',
    reg: 'KSDC Reg #45208-A',
    initials: 'RD',
    bio: 'Renowned for anxious-patient care, single-sitting painless root canals, and gentle laser gum sculpting.',
  },
]

const ESTIMATOR_ITEMS = [
  { id: 'consult', label: '3D Scan & Specialist Checkup', price: 1500 },
  { id: 'airflow', label: 'Swiss Airflow Hygiene & Polish', price: 3200 },
  { id: 'zoom', label: 'Laser Whitening (6 Shades)', price: 11500 },
  { id: 'aligner', label: 'Clear Aligner Starter Arch', price: 58000 },
  { id: 'crown', label: 'Zirconia Ceramic Crown', price: 14500 },
]

const TIME_SLOTS = ['10:30 AM', '12:00 PM', '03:15 PM', '04:30 PM', '06:15 PM']

export function DentalClinicPage() {
  const { pushToast } = usePortfolio()
  const bookingRef = useRef(null)

  const [selectedTreatmentId, setSelectedTreatmentId] = useState(TREATMENTS[0].id)
  const [selectedEstimates, setSelectedEstimates] = useState(['consult', 'airflow'])

  // Interactive Clinic Slot Scheduler state
  const [clinicBranch, setClinicBranch] = useState('Indiranagar, Bengaluru')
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
      treatment: activeTreatment.name,
      token: `ALBA-${Math.floor(1000 + Math.random() * 9000)}`,
    }
    setConfirmedPass(pass)
    pushToast(
      'Dental Appointment Confirmed',
      `${pass.date} at ${pass.slot} · ${pass.branch}`
    )
  }

  return (
    <div className="min-h-screen bg-[#F7FAF8] text-[#153B33] font-dental-body">
      {/* =================================================================== */}
      {/* CALM CLINIC INFO BAR & NATIVE HEADER                                */}
      {/* =================================================================== */}
      <div className="bg-[#153B33] text-[#E4EFEA] py-2 px-4">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-spec">
          <span>INDIRANAGAR (BENGALURU) · BANDRA WEST (MUMBAI) · MON–SAT 9 AM – 8 PM</span>
          <span className="inline-flex items-center gap-1.5 text-[#D8C39E]">
            <Phone className="h-3 w-3" /> Same-Day Emergency Care: +91 80 4123 9900
          </span>
        </div>
      </div>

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
                Restorative &amp; Smile Studio
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-[#153B33]/80">
            <a href="#treatments" className="hover:text-[#9C7E54] transition-colors">
              Treatments
            </a>
            <a href="#cost-guide" className="hover:text-[#9C7E54] transition-colors">
              Fee Estimator
            </a>
            <a href="#specialists" className="hover:text-[#9C7E54] transition-colors">
              Doctors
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

      {/* =================================================================== */}
      {/* SERENE CLINICAL WELLNESS HERO                                       */}
      {/* =================================================================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E4EFEA] px-3.5 py-1.5 text-xs font-semibold text-[#153B33]">
              <ShieldCheck className="h-4 w-4 text-[#153B33]" />
              <span>NABH Sterilization · Zero-Pain Wand Anesthesia</span>
            </span>

            <h1 className="font-dental-display text-4xl sm:text-6xl font-normal leading-[1.06] tracking-tight text-[#153B33]">
              Dentistry Designed Around{' '}
              <span className="italic text-[#8C6D46]">Calm &amp; Precision.</span>
            </h1>

            <p className="text-base leading-relaxed text-[#43615A] max-w-xl">
              Step into a quiet botanical sanctuary rather than a noisy waiting room. Experience 3D digital scanning, microscopic root canals, Swiss porcelain veneers, and clear aligners with transparent upfront fees.
            </p>

            <div className="grid grid-cols-3 gap-3 pt-1">
              {[
                { label: '3D CBCT Scan', sub: 'Low-dose digital' },
                { label: '4.98 ★ Rating', sub: '1,400+ patient reviews' },
                { label: '0% EMI Plans', sub: '6–12 months easy' },
              ].map((badge) => (
                <div
                  key={badge.label}
                  className="rounded-2xl bg-white border border-[#153B33]/10 p-3.5 shadow-sm"
                >
                  <div className="text-xs sm:text-sm font-bold text-[#153B33]">
                    {badge.label}
                  </div>
                  <div className="text-[11px] text-[#617B74] mt-0.5">{badge.sub}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => bookingRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 rounded-full bg-[#153B33] px-6 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-[#1e5247] transition-all"
              >
                <span>Reserve an Appointment Slot</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#treatments"
                className="inline-flex items-center gap-2 rounded-full border border-[#153B33]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#153B33] hover:border-[#153B33] transition-all"
              >
                <span>Explore Treatments</span>
              </a>
            </div>
          </motion.div>

          {/* Right Serene Boutique Clinic Image + Live Next Slot Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#153B33]/12 shadow-2xl aspect-[4/3]">
              <img
                src={dentalHeroImg}
                alt="Alba Dental calm sage marble and fluted oak boutique clinic reception"
                className="h-full w-full object-cover animate-editorial-zoom"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#F7FAF8]/95 backdrop-blur-md p-4 border border-[#153B33]/12 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-600 animate-pulse shrink-0" />
                  <div>
                    <div className="font-mono-spec text-[10px] uppercase tracking-wider text-[#617B74]">
                      Next Available Consultation
                    </div>
                    <div className="text-sm font-bold text-[#153B33]">
                      Tomorrow · 04:30 PM with Dr. Meera Nair
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => bookingRef.current?.scrollIntoView({ behavior: 'smooth' })}
                  className="rounded-full bg-[#153B33] px-4 py-2 text-xs font-semibold text-white shrink-0"
                >
                  Hold Slot
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* INTERACTIVE TREATMENT & COMFORT PROTOCOL EXPLORER                   */}
      {/* =================================================================== */}
      <section
        id="treatments"
        className="bg-white border-y border-[#153B33]/10 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <span className="font-mono-spec text-xs font-semibold uppercase tracking-widest text-[#8C6D46]">
              Clinical Specialties
            </span>
            <h2 className="font-dental-display text-3xl sm:text-5xl font-normal text-[#153B33] mt-1">
              Select a Concern to Preview Our{' '}
              <span className="italic">Gentle Protocol</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-2.5">
              {TREATMENTS.map((t) => {
                const active = t.id === selectedTreatmentId
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTreatmentId(t.id)}
                    className={`w-full flex items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? 'border-[#153B33] bg-[#153B33] text-white shadow-md'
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
                      <div className="text-base font-bold mt-0.5">{t.name}</div>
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

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTreatment.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-3xl bg-[#E4EFEA]/65 border border-[#153B33]/15 p-6 sm:p-10 space-y-6"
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
                    <h3 className="font-dental-display text-3xl font-normal text-[#153B33]">
                      {activeTreatment.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#43615A]">
                      {activeTreatment.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 rounded-2xl bg-white p-4 border border-[#153B33]/10 text-xs">
                    <div className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 text-[#8C6D46]" />
                      <div>
                        <div className="text-[#617B74]">Chair Time</div>
                        <div className="font-bold text-[#153B33]">{activeTreatment.duration}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Stethoscope className="h-4 w-4 text-[#8C6D46]" />
                      <div>
                        <div className="text-[#617B74]">Clinic Visits</div>
                        <div className="font-bold text-[#153B33]">{activeTreatment.visits}</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="font-mono-spec text-[10px] uppercase tracking-widest text-[#617B74]">
                      Step-by-Step Clinical Protocol
                    </div>
                    {activeTreatment.steps.map((step) => (
                      <div key={step} className="flex items-start gap-2.5 text-sm text-[#153B33]">
                        <CheckCircle2 className="h-4 w-4 text-[#153B33] shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => bookingRef.current?.scrollIntoView({ behavior: 'smooth' })}
                    className="inline-flex items-center gap-2 rounded-full bg-[#153B33] px-6 py-3 text-xs font-semibold text-white hover:bg-[#1e5247] transition-colors"
                  >
                    <span>Book {activeTreatment.name} Consultation</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* NATURAL SMILE DESIGN PHILOSOPHY                                     */}
      {/* =================================================================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16">
        <div className="rounded-3xl overflow-hidden bg-[#E4EFEA] border border-[#153B33]/12 grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center space-y-4">
            <span className="font-mono-spec text-xs font-semibold uppercase tracking-widest text-[#8C6D46]">
              Biomimetic Aesthetic Philosophy
            </span>
            <h2 className="font-dental-display text-3xl sm:text-4xl font-normal text-[#153B33]">
              Natural Enamel Translucency—Never Over-Bleached “Chiclet” Veneers
            </h2>
            <p className="text-sm leading-relaxed text-[#43615A]">
              Using Digital Smile Design photography and minimally invasive ceramic artistry, we preserve 90%+ of healthy natural tooth structure while restoring balanced facial harmony.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {['3D Mock-Up Preview', 'Zero Enamel Sensitivity', '10-Year Ceramic Guarantee'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#153B33]"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
          <div className="lg:col-span-6 relative min-h-[260px]">
            <img
              src={dentalSmileImg}
              alt="Natural confident smile designed at Alba Dental Practice"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* TRANSPARENT FEE ESTIMATOR + MEET THE MDS SPECIALISTS                */}
      {/* =================================================================== */}
      <section
        id="cost-guide"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-16"
      >
        <div className="rounded-3xl bg-white border border-[#153B33]/12 p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono-spec text-xs font-semibold uppercase tracking-widest text-[#8C6D46]">
              Zero-Surprise Billing
            </span>
            <h2 className="font-dental-display text-3xl font-normal text-[#153B33]">
              Interactive Visit Cost Estimator
            </h2>
            <p className="text-sm text-[#43615A]">
              Toggle common procedures to estimate your visit investment upfront before stepping into the clinic.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {ESTIMATOR_ITEMS.map((item) => {
                const checked = selectedEstimates.includes(item.id)
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleEstimate(item.id)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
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

          <div className="lg:col-span-5 rounded-2xl bg-[#153B33] text-white p-6 sm:p-8 space-y-4">
            <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#D8C39E]">
              Estimated Visit Total
            </span>
            <div className="font-dental-display text-4xl sm:text-5xl font-normal tabular-nums">
              {formatINR(estimateTotal)}
            </div>
            <p className="text-xs text-[#E4EFEA]/85 leading-relaxed">
              Includes sterilization kit, digital X-ray review, and doctor consultation report. 0% interest EMI available above ₹15,000.
            </p>
            <button
              type="button"
              onClick={() => bookingRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full rounded-full bg-[#D8C39E] py-3 text-xs font-bold text-[#153B33] hover:brightness-105 transition-all"
            >
              Lock Estimate &amp; Choose Time Slot
            </button>
          </div>
        </div>

        {/* Specialists Row */}
        <div id="specialists" className="space-y-8">
          <div className="max-w-xl">
            <span className="font-mono-spec text-xs font-semibold uppercase tracking-widest text-[#8C6D46]">
              MDS Clinical Board
            </span>
            <h2 className="font-dental-display text-3xl sm:text-4xl font-normal text-[#153B33] mt-1">
              Meet Our Specialist Doctors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SPECIALISTS.map((doc) => (
              <div
                key={doc.id}
                className="rounded-3xl bg-white border border-[#153B33]/12 p-6 flex flex-col justify-between gap-5 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E4EFEA] font-dental-display text-lg font-semibold text-[#153B33] border border-[#153B33]/15">
                      {doc.initials}
                    </div>
                    <div>
                      <h3 className="font-dental-display text-lg font-semibold text-[#153B33]">
                        {doc.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#8C6D46]">{doc.role}</p>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-[#43615A]">{doc.bio}</p>
                </div>

                <div className="border-t border-[#153B33]/10 pt-3 flex items-center justify-between text-[11px] font-mono-spec text-[#617B74]">
                  <span>{doc.exp}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDoctor(doc.name)
                      bookingRef.current?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="font-semibold text-[#153B33] underline hover:text-[#8C6D46]"
                  >
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* INTERACTIVE APPOINTMENT SLOT PICKER                                 */}
      {/* =================================================================== */}
      <section
        ref={bookingRef}
        className="bg-[#E4EFEA]/70 border-t border-[#153B33]/12 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-[#153B33]/15 p-6 sm:p-10 shadow-xl">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="font-mono-spec text-xs uppercase tracking-widest text-[#8C6D46]">
                Online Chair Reservation
              </span>
              <h2 className="font-dental-display text-3xl sm:text-4xl font-normal text-[#153B33] mt-1">
                Book Your Clinic Visit in 30 Seconds
              </h2>
            </div>

            {confirmedPass ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl bg-[#E4EFEA] border border-[#153B33]/20 p-6 sm:p-8 text-center space-y-4"
              >
                <Award className="mx-auto h-10 w-10 text-[#153B33]" />
                <div>
                  <span className="font-mono-spec text-xs font-bold text-[#8C6D46]">
                    TOKEN #{confirmedPass.token}
                  </span>
                  <h3 className="font-dental-display text-2xl font-semibold text-[#153B33]">
                    Appointment Reserved for {confirmedPass.patient}
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-white rounded-xl p-4 border border-[#153B33]/10">
                  <div>
                    <span className="text-[#617B74] block">Clinic</span>
                    <strong>{confirmedPass.branch}</strong>
                  </div>
                  <div>
                    <span className="text-[#617B74] block">Doctor</span>
                    <strong>{confirmedPass.doctor}</strong>
                  </div>
                  <div>
                    <span className="text-[#617B74] block">Time Slot</span>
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
              <form onSubmit={handleConfirmVisit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Clinic Location</label>
                    <select
                      value={clinicBranch}
                      onChange={(e) => setClinicBranch(e.target.value)}
                      className="w-full rounded-xl border border-[#153B33]/20 bg-[#F7FAF8] px-3.5 py-2.5 text-sm focus:border-[#153B33] focus:outline-none"
                    >
                      <option>Indiranagar, Bengaluru</option>
                      <option>Bandra West, Mumbai</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Preferred Specialist</label>
                    <select
                      value={selectedDoctor}
                      onChange={(e) => setSelectedDoctor(e.target.value)}
                      className="w-full rounded-xl border border-[#153B33]/20 bg-[#F7FAF8] px-3.5 py-2.5 text-sm focus:border-[#153B33] focus:outline-none"
                    >
                      {SPECIALISTS.map((s) => (
                        <option key={s.id}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Select Day</label>
                    <div className="flex flex-wrap gap-2">
                      {['Tomorrow · Tue', 'Thu 24 Dec', 'Fri 25 Dec'].map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setSelectedDate(d)}
                          className={`rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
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
                    <label className="block text-xs font-semibold mb-1.5">Available Time Slot</label>
                    <div className="flex flex-wrap gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`rounded-lg px-3 py-2 font-mono-spec text-xs font-semibold transition-all ${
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
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Patient Name *</label>
                    <input
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Neha Menon"
                      className="w-full rounded-xl border border-[#153B33]/20 bg-[#F7FAF8] px-3.5 py-2.5 text-sm focus:border-[#153B33] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      placeholder="+91 98450 11223"
                      className="w-full rounded-xl border border-[#153B33]/20 bg-[#F7FAF8] px-3.5 py-2.5 text-sm focus:border-[#153B33] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#153B33] py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-[#1e5247] transition-colors flex items-center justify-center gap-2"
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

      {/* =================================================================== */}
      {/* CALM CLINIC FOOTER                                                  */}
      {/* =================================================================== */}
      <footer className="bg-[#153B33] text-[#E4EFEA] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div>
            <div className="font-dental-display text-xl font-semibold text-white">
              Alba Dental &amp; Implant Practice
            </div>
            <p className="text-[#E4EFEA]/80 mt-1 inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> 100 Feet Road, Indiranagar · Pali Hill, Bandra West
            </p>
          </div>
          <span className="font-mono-spec text-[11px] text-[#D8C39E]">
            care@albadental.in · ISO &amp; NABH Compliant
          </span>
        </div>
      </footer>
    </div>
  )
}
