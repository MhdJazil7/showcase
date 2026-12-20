import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Compass,
  Layers,
  MapPin,
  Ruler,
  Send,
  X,
} from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import interiorHeroImg from '../assets/interior-hero.jpg'
import interiorShellImg from '../assets/interior-shell.jpg'
import interiorSuiteImg from '../assets/interior-suite.jpg'
import { BeforeAfterSlider } from '../components/BeforeAfterSlider'
import { formatINR } from '../config/brand'
import { usePortfolio } from '../context/usePortfolio'

const PROJECTS = [
  {
    id: 'worli-penthouse',
    title: 'The Travertine Residence',
    category: 'Residences',
    location: 'Worli Seaface, Mumbai',
    area: '4,800 sq.ft',
    duration: '8 Months',
    budget: '₹1.85 Cr',
    image: interiorHeroImg,
    materials: ['Roman Honed Travertine', 'Smoked European Walnut', 'Belgian Bouclé'],
    story:
      'A monolithic raw concrete sky-shell reimagined with hand-selected Tivoli stone slabs, concealed smoked-oak pocket doors, and morning-light glazing.',
  },
  {
    id: 'koramangala-villa',
    title: 'Courtyard House IV',
    category: 'Residences',
    location: 'Koramangala, Bengaluru',
    area: '6,200 sq.ft',
    duration: '11 Months',
    budget: '₹2.40 Cr',
    image: interiorSuiteImg,
    materials: ['Fluted Teak', 'Natural Limewash', 'Unlacquered Brass'],
    story:
      'Serene dual-aspect master suite opening into a bespoke dining pavilion anchored by warm natural timber and soft linen acoustics.',
  },
  {
    id: 'assagao-retreat',
    title: 'Casa Silêncio Villa',
    category: 'Hospitality',
    location: 'Assagao, North Goa',
    area: '8,400 sq.ft',
    duration: '12 Months',
    budget: '₹3.10 Cr',
    image: interiorHeroImg,
    materials: ['Laterite Plaster', 'Hand-Troweled Microcement', 'Rattan'],
    story:
      'Bespoke tropical modernism built around cross-ventilated living courts, deep shaded verandas, and artisanal Goan stonework.',
  },
  {
    id: 'bkc-atelier',
    title: 'Meridian Partners HQ',
    category: 'Executive Offices',
    location: 'BKC, Mumbai',
    area: '5,100 sq.ft',
    duration: '6 Months',
    budget: '₹1.60 Cr',
    image: interiorSuiteImg,
    materials: ['Acoustic Ribbed Oak', 'Brushed Bronze', 'Pietra Grey'],
    story:
      'Private wealth boardrooms and lounge libraries sculpted for acoustic stillness and tactile quiet authority.',
  },
]

const MATERIAL_SAMPLES = [
  {
    id: 'travertine',
    name: 'Honed Roman Travertine',
    origin: 'Tivoli, Italy',
    swatchBg: 'linear-gradient(135deg, #E2D5C0 0%, #CBB89D 50%, #D8C7AE 100%)',
    finish: 'Matte Unfilled Pore · Satin Seal',
    useCase: 'Feature Walls, Fireplace Monoliths & Plinth Tables',
    leadTime: '4–6 Weeks Import',
  },
  {
    id: 'walnut',
    name: 'Smoked European Walnut',
    origin: 'Black Forest Millwork',
    swatchBg: 'linear-gradient(135deg, #5C3D28 0%, #3E2718 60%, #4E3220 100%)',
    finish: 'Quarter-Sawn Fluted · Natural Oil',
    useCase: 'Full-Height Panelling, Pocket Doors & Libraries',
    leadTime: '3 Weeks Custom Mill',
  },
  {
    id: 'brass',
    name: 'Unlacquered Aged Brass',
    origin: 'Moradabad & Milan Foundry',
    swatchBg: 'linear-gradient(135deg, #C7A46B 0%, #8E6A45 55%, #A68255 100%)',
    finish: 'Hand-Brushed Living Patina',
    useCase: 'Architectural Hardware, Sconces & Trim Inlays',
    leadTime: '2–3 Weeks',
  },
  {
    id: 'boucle',
    name: 'Belgian Ivory Bouclé',
    origin: 'Antwerp Loom Mill',
    swatchBg: 'linear-gradient(135deg, #F5EFE6 0%, #E5DCCD 60%, #EFE8DC 100%)',
    finish: 'Heavyweight 680 GSM Woven Wool-Linen',
    useCase: 'Curved Modular Seating & Headboards',
    leadTime: '2 Weeks',
  },
]

const PROPERTY_TYPES = [
  { id: 'apt', label: '3–4 BHK Apartment', ratePerSqft: 3400 },
  { id: 'penthouse', label: 'Penthouse / Duplex', ratePerSqft: 4400 },
  { id: 'villa', label: 'Independent Villa', ratePerSqft: 4800 },
  { id: 'office', label: 'Boutique Commercial', ratePerSqft: 3900 },
]

const FINISH_TIERS = [
  { id: 'signature', label: 'Signature Turnkey', mult: 1.0 },
  { id: 'bespoke', label: 'Bespoke Joinery', mult: 1.28 },
  { id: 'collectible', label: 'Collectible Luxury', mult: 1.6 },
]

export function InteriorDesignPage() {
  const { pushToast } = usePortfolio()
  const portfolioRef = useRef(null)
  const consultRef = useRef(null)

  const [category, setCategory] = useState('All')
  const [activeMaterial, setActiveMaterial] = useState(MATERIAL_SAMPLES[0])
  const [selectedProject, setSelectedProject] = useState(null)

  // Budget & Scope Estimator state
  const [propType, setPropType] = useState('penthouse')
  const [sqft, setSqft] = useState(3200)
  const [finishTier, setFinishTier] = useState('bespoke')

  // Consultation Form
  const [clientName, setClientName] = useState('')
  const [clientCity, setClientCity] = useState('Mumbai')
  const [clientPhone, setClientPhone] = useState('')
  const [consultSent, setConsultSent] = useState(false)

  const visibleProjects = useMemo(() => {
    return category === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === category)
  }, [category])

  const estimate = useMemo(() => {
    const p = PROPERTY_TYPES.find((x) => x.id === propType) || PROPERTY_TYPES[1]
    const t = FINISH_TIERS.find((x) => x.id === finishTier) || FINISH_TIERS[1]
    return Math.round((sqft * p.ratePerSqft * t.mult) / 50000) * 50000
  }, [propType, sqft, finishTier])

  const handleBookConsult = (e) => {
    e.preventDefault()
    setConsultSent(true)
    pushToast(
      'Design Audit Scheduled',
      `Principal architect desk in ${clientCity} will contact you within 24h.`
    )
    setTimeout(() => {
      setConsultSent(false)
      setClientName('')
      setClientPhone('')
    }, 2400)
  }

  return (
    <div className="min-h-screen bg-[#F4EFE6] text-[#1A1714] font-interior-body">
      {/* =================================================================== */}
      {/* ARCHITECTURAL MONOGRAPH HEADER                                      */}
      {/* =================================================================== */}
      <header className="sticky top-11 z-40 bg-[#F4EFE6]/92 backdrop-blur-md border-b border-[#1A1714]/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-interior-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1A1714]">
              KAIRA &amp; CO.
            </span>
            <span className="hidden md:inline-block h-4 w-px bg-[#1A1714]/20" />
            <span className="hidden md:inline-block font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#786D61]">
              Architecture &amp; Interiors
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-8 text-xs font-medium uppercase tracking-[0.14em] text-[#4B433B]">
            <button
              type="button"
              onClick={() => portfolioRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-[#8E6A45] transition-colors"
            >
              Projects
            </button>
            <a href="#before-after" className="hover:text-[#8E6A45] transition-colors">
              Transformation
            </a>
            <a href="#material-library" className="hover:text-[#8E6A45] transition-colors">
              Material Library
            </a>
            <button
              type="button"
              onClick={() => consultRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-[#8E6A45] transition-colors"
            >
              Fee Estimator
            </button>
          </nav>

          <button
            type="button"
            onClick={() => consultRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 border border-[#1A1714] bg-[#1A1714] px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#F4EFE6] hover:bg-[#8E6A45] hover:border-[#8E6A45] transition-colors"
          >
            <span>Book Site Audit</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* =================================================================== */}
      {/* ARCHITECTURAL DIGEST EDITORIAL SPLIT HERO                           */}
      {/* =================================================================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="flex items-center gap-3 font-mono-spec text-[11px] uppercase tracking-[0.2em] text-[#8E6A45]">
              <span>Mumbai · New Delhi · Goa</span>
              <span className="h-px flex-1 bg-[#8E6A45]/35" />
            </div>

            <h1 className="font-interior-display text-5xl sm:text-6xl xl:text-7xl font-medium leading-[0.96] tracking-tight text-[#1A1714]">
              Spaces Shaped by{' '}
              <span className="italic font-normal text-[#8E6A45]">
                Light, Stone
              </span>{' '}
              &amp; Quiet Restraint.
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-[#524940]">
              Turnkey architectural consultancy for private residences, penthouses, and boutique hospitality. From bare concrete structural shells to museum-grade bespoke joinery.
            </p>

            <div className="grid grid-cols-3 gap-4 border-y border-[#1A1714]/15 py-4">
              <div>
                <div className="font-interior-display text-2xl sm:text-3xl font-semibold text-[#1A1714]">
                  42
                </div>
                <div className="font-mono-spec text-[10px] uppercase tracking-wider text-[#786D61]">
                  Built Spaces
                </div>
              </div>
              <div>
                <div className="font-interior-display text-2xl sm:text-3xl font-semibold text-[#1A1714]">
                  AD100
                </div>
                <div className="font-mono-spec text-[10px] uppercase tracking-wider text-[#786D61]">
                  Featured Studio
                </div>
              </div>
              <div>
                <div className="font-interior-display text-2xl sm:text-3xl font-semibold text-[#1A1714]">
                  100%
                </div>
                <div className="font-mono-spec text-[10px] uppercase tracking-wider text-[#786D61]">
                  Turnkey Delivery
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => consultRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 bg-[#1A1714] px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#F4EFE6] hover:bg-[#8E6A45] transition-colors"
              >
                <span>Request Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => portfolioRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 border border-[#1A1714]/30 px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#1A1714] hover:border-[#1A1714] transition-colors"
              >
                <span>View Works</span>
              </button>
            </div>
          </motion.div>

          {/* Right Framed Living Room Monograph Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden border border-[#1A1714]/15 bg-[#EAE2D3] p-2.5 sm:p-3 shadow-2xl">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={interiorHeroImg}
                  alt="Travertine and smoked walnut luxury living room designed by Kaira & Co."
                  className="h-full w-full object-cover animate-editorial-zoom"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 px-1 font-mono-spec text-[10px] uppercase tracking-widest text-[#524940]">
                <span>Monograph 014 · Worli Seaface Penthouse</span>
                <span>4,800 sq.ft · Completed 2026</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* INTERACTIVE BEFORE & AFTER STRUCTURAL SHELL SLIDER                  */}
      {/* =================================================================== */}
      <section
        id="before-after"
        className="bg-[#EAE2D3] border-y border-[#1A1714]/12 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono-spec text-xs uppercase tracking-[0.2em] text-[#8E6A45]">
                Interactive Spatial Transformation
              </span>
              <h2 className="font-interior-display text-3xl sm:text-5xl font-medium text-[#1A1714] mt-1">
                From Raw Concrete Shell to{' '}
                <span className="italic">Quiet Living</span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#524940] max-w-md">
              Drag or swipe the center handle horizontally to compare the bare developer slab against our finished bespoke residence.
            </p>
          </div>

          <BeforeAfterSlider
            beforeLabel="01 · Bare Concrete Shell"
            afterLabel="02 · Completed Kaira Residence"
            handleBg="bg-[#1A1714] text-[#F4EFE6]"
            className="aspect-[16/10] sm:aspect-[16/8.5] w-full border border-[#1A1714]/20 shadow-2xl"
            beforeContent={
              <img
                src={interiorShellImg}
                alt="Unfinished concrete shell prior to interior architecture"
                className="h-full w-full object-cover"
              />
            }
            afterContent={
              <img
                src={interiorHeroImg}
                alt="Finished luxury travertine living room after design completion"
                className="h-full w-full object-cover"
              />
            }
          />
        </div>
      </section>

      {/* =================================================================== */}
      {/* INTERACTIVE MATERIAL & TACTILE FINISH LIBRARY                       */}
      {/* =================================================================== */}
      <section
        id="material-library"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="font-mono-spec text-xs uppercase tracking-[0.2em] text-[#8E6A45]">
              Tactile Provenance
            </span>
            <h2 className="font-interior-display text-3xl sm:text-4xl font-medium text-[#1A1714]">
              Curated Stone, Timber &amp; Living Patinas
            </h2>
            <p className="text-sm text-[#524940] leading-relaxed">
              Clients inspect physical quarry samples during week two. Select a specimen below to review provenance, surface finish, and fabrication lead time.
            </p>

            <div className="space-y-2.5 pt-2">
              {MATERIAL_SAMPLES.map((mat) => {
                const active = activeMaterial.id === mat.id
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setActiveMaterial(mat)}
                    className={`w-full flex items-center justify-between gap-4 border px-4 py-3 text-left transition-all ${
                      active
                        ? 'border-[#1A1714] bg-[#1A1714] text-[#F4EFE6]'
                        : 'border-[#1A1714]/15 bg-white/60 text-[#1A1714] hover:border-[#8E6A45]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        style={{ background: mat.swatchBg }}
                        className="h-7 w-7 shrink-0 border border-black/20"
                      />
                      <div>
                        <div className="text-sm font-semibold">{mat.name}</div>
                        <div
                          className={`font-mono-spec text-[10px] ${
                            active ? 'text-[#D4B896]' : 'text-[#786D61]'
                          }`}
                        >
                          {mat.origin}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMaterial.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="border border-[#1A1714]/15 bg-white p-6 sm:p-10 shadow-xl space-y-6"
              >
                <div
                  style={{ background: activeMaterial.swatchBg }}
                  className="h-48 sm:h-56 w-full border border-[#1A1714]/15 relative flex items-end p-5"
                >
                  <span className="bg-[#1A1714]/85 px-3 py-1 font-mono-spec text-[10px] uppercase tracking-widest text-[#F4EFE6]">
                    SPECIMEN · {activeMaterial.origin}
                  </span>
                </div>

                <div>
                  <h3 className="font-interior-display text-3xl font-semibold text-[#1A1714]">
                    {activeMaterial.name}
                  </h3>
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#1A1714]/12 pt-4 text-xs">
                    <div>
                      <span className="font-mono-spec text-[10px] uppercase text-[#786D61] block">
                        Surface Treatment
                      </span>
                      <span className="font-semibold text-[#1A1714] mt-1 block">
                        {activeMaterial.finish}
                      </span>
                    </div>
                    <div>
                      <span className="font-mono-spec text-[10px] uppercase text-[#786D61] block">
                        Application
                      </span>
                      <span className="font-semibold text-[#1A1714] mt-1 block">
                        {activeMaterial.useCase}
                      </span>
                    </div>
                    <div>
                      <span className="font-mono-spec text-[10px] uppercase text-[#786D61] block">
                        Procurement
                      </span>
                      <span className="font-semibold text-[#8E6A45] mt-1 block">
                        {activeMaterial.leadTime}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SIGNATURE PORTFOLIO GALLERY + DOSSIER MODAL                         */}
      {/* =================================================================== */}
      <section
        ref={portfolioRef}
        className="bg-white border-y border-[#1A1714]/12 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono-spec text-xs uppercase tracking-[0.2em] text-[#8E6A45]">
                Selected Works
              </span>
              <h2 className="font-interior-display text-3xl sm:text-5xl font-medium text-[#1A1714] mt-1">
                Architectural Portfolio
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', 'Residences', 'Hospitality', 'Executive Offices'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 text-xs font-medium uppercase tracking-widest transition-colors ${
                    category === cat
                      ? 'bg-[#1A1714] text-[#F4EFE6]'
                      : 'border border-[#1A1714]/20 text-[#524940] hover:border-[#1A1714]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedProject(project)}
                className="group cursor-pointer border border-[#1A1714]/12 bg-[#F4EFE6]/45 p-4 hover:border-[#8E6A45] transition-colors"
              >
                <div className="relative aspect-[16/10] overflow-hidden mb-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 bg-[#1A1714]/85 px-3 py-1 font-mono-spec text-[10px] uppercase tracking-widest text-[#F4EFE6]">
                    {project.category}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-interior-display text-2xl font-semibold text-[#1A1714] group-hover:text-[#8E6A45] transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-[#6B6156] mt-1">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {project.location}
                      </span>
                      <span>· {project.area}</span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono-spec text-[11px] uppercase tracking-wider text-[#8E6A45] shrink-0">
                    <span>Dossier</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* INTERACTIVE TURNKEY BUDGET ESTIMATOR & SITE AUDIT FORM              */}
      {/* =================================================================== */}
      <section
        ref={consultRef}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border border-[#1A1714]/15 bg-[#1A1714] text-[#F4EFE6] p-6 sm:p-10 lg:p-12 shadow-2xl">
          {/* Estimator Left */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-mono-spec text-xs uppercase tracking-[0.2em] text-[#D4B896]">
                Transparent Consultancy Scope
              </span>
              <h2 className="font-interior-display text-3xl sm:text-4xl font-medium mt-1">
                Turnkey Budget &amp; Timeline Estimator
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block font-mono-spec text-[11px] uppercase tracking-wider text-stone-400 mb-2">
                  1. Property Typology
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {PROPERTY_TYPES.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPropType(p.id)}
                      className={`border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                        propType === p.id
                          ? 'border-[#D4B896] bg-[#D4B896]/15 text-white'
                          : 'border-white/15 text-stone-300 hover:border-white/40'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="font-mono-spec uppercase tracking-wider text-stone-400">
                    2. Carpet Area
                  </span>
                  <span className="font-mono-spec text-[#D4B896] font-bold">
                    {sqft.toLocaleString('en-IN')} sq.ft
                  </span>
                </div>
                <input
                  type="range"
                  min={1000}
                  max={8000}
                  step={200}
                  value={sqft}
                  onChange={(e) => setSqft(Number(e.target.value))}
                  className="w-full accent-[#D4B896] cursor-pointer"
                />
              </div>

              <div>
                <label className="block font-mono-spec text-[11px] uppercase tracking-wider text-stone-400 mb-2">
                  3. Material Specification Tier
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {FINISH_TIERS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setFinishTier(t.id)}
                      className={`border px-3 py-2 text-center text-xs font-medium transition-colors ${
                        finishTier === t.id
                          ? 'border-[#D4B896] bg-[#D4B896] text-[#1A1714] font-semibold'
                          : 'border-white/15 text-stone-300 hover:border-white/40'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-white/15 pt-5 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <span className="font-mono-spec text-[10px] uppercase tracking-widest text-stone-400 block">
                  Indicative Turnkey Budget (Civil + Joinery + Lighting)
                </span>
                <div className="font-interior-display text-4xl sm:text-5xl font-semibold text-[#D4B896] mt-1">
                  {formatINR(estimate)}
                </div>
              </div>
              <span className="font-mono-spec text-xs text-stone-300">
                Est. Execution: {Math.max(4, Math.round(sqft / 520))} Months
              </span>
            </div>
          </div>

          {/* Direct Consultation Booking Form Right */}
          <div className="lg:col-span-5 bg-[#F4EFE6] text-[#1A1714] p-6 sm:p-8">
            {consultSent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-3">
                <Check className="h-10 w-10 text-[#313F35]" />
                <h3 className="font-interior-display text-2xl font-semibold">
                  Site Audit Requested
                </h3>
                <p className="text-xs text-[#524940]">
                  A Principal Architect will reach out with a tailored floorplan &amp; scope deck.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookConsult} className="space-y-4">
                <div>
                  <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#8E6A45]">
                    Private Consultation
                  </span>
                  <h3 className="font-interior-display text-2xl font-semibold mt-0.5">
                    Schedule Architectural Review
                  </h3>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Siddharth Kapoor"
                    className="w-full border border-[#1A1714]/25 bg-white px-3.5 py-2.5 text-sm focus:border-[#1A1714] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1">City</label>
                    <select
                      value={clientCity}
                      onChange={(e) => setClientCity(e.target.value)}
                      className="w-full border border-[#1A1714]/25 bg-white px-3 py-2.5 text-sm focus:border-[#1A1714] focus:outline-none"
                    >
                      <option>Mumbai</option>
                      <option>New Delhi</option>
                      <option>Bengaluru</option>
                      <option>Goa</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+91 98200..."
                      className="w-full border border-[#1A1714]/25 bg-white px-3 py-2.5 text-sm focus:border-[#1A1714] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="border border-[#1A1714]/12 bg-white/70 p-3 font-mono-spec text-[11px] text-[#524940]">
                  Scope Summary: {sqft.toLocaleString('en-IN')} sq.ft · Est. {formatINR(estimate)}
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#1A1714] py-3.5 text-xs font-semibold uppercase tracking-widest text-[#F4EFE6] hover:bg-[#8E6A45] transition-colors flex items-center justify-center gap-2"
                >
                  <span>Book Design Consultation</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* ARCHITECTURAL MONOGRAPH FOOTER                                      */}
      {/* =================================================================== */}
      <footer className="border-t border-[#1A1714]/15 bg-[#EAE2D3] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="font-interior-display text-2xl font-semibold text-[#1A1714]">
              KAIRA &amp; CO. ARCHITECTURAL INTERIORS
            </div>
            <p className="font-mono-spec text-[11px] text-[#524940] mt-1">
              Kala Ghoda, Mumbai · Mehrauli, New Delhi · Assagao, Goa
            </p>
          </div>
          <span className="font-mono-spec text-[11px] uppercase tracking-widest text-[#8E6A45]">
            studio@kairainteriors.in
          </span>
        </div>
      </footer>

      {/* =================================================================== */}
      {/* PROJECT DOSSIER DETAIL MODAL                                        */}
      {/* =================================================================== */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              className="relative z-10 w-full max-w-2xl max-h-[88svh] overflow-y-auto bg-[#F4EFE6] text-[#1A1714] border border-[#1A1714]/20 shadow-2xl"
            >
              <div className="relative aspect-[16/8]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project dossier"
                  className="absolute top-3 right-3 bg-[#1A1714] text-white p-2"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-5 sm:p-7 space-y-4">
                <div>
                  <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#8E6A45]">
                    {selectedProject.category} · {selectedProject.location}
                  </span>
                  <h2 className="font-interior-display text-3xl font-semibold mt-1">
                    {selectedProject.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#524940] leading-relaxed">
                    {selectedProject.story}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 border-y border-[#1A1714]/15 py-4 font-mono-spec text-xs">
                  <div>
                    <Ruler className="h-3.5 w-3.5 text-[#8E6A45] mb-1" />
                    <div className="font-bold">{selectedProject.area}</div>
                  </div>
                  <div>
                    <Calendar className="h-3.5 w-3.5 text-[#8E6A45] mb-1" />
                    <div className="font-bold">{selectedProject.duration}</div>
                  </div>
                  <div>
                    <Layers className="h-3.5 w-3.5 text-[#8E6A45] mb-1" />
                    <div className="font-bold">{selectedProject.budget}</div>
                  </div>
                </div>

                <div>
                  <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#786D61]">
                    Material Palette
                  </span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedProject.materials.map((m) => (
                      <span
                        key={m}
                        className="border border-[#1A1714]/20 bg-white px-3 py-1 text-xs font-medium"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedProject(null)
                    consultRef.current?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="w-full bg-[#1A1714] py-3 text-xs font-semibold uppercase tracking-widest text-[#F4EFE6] hover:bg-[#8E6A45] transition-colors flex items-center justify-center gap-2"
                >
                  <Compass className="h-3.5 w-3.5" />
                  <span>Commission a Similar Space</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
