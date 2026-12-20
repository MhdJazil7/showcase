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
    id: 'marine-drive-penthouse',
    title: 'Marine Drive Sky Penthouse',
    category: 'Residences',
    location: 'Marine Drive, Kochi',
    area: '4,400 sq.ft',
    duration: '7 Months',
    budget: '₹1.35 Cr',
    image: interiorHeroImg,
    materials: ['Honed Travertine', 'Smoked Walnut', 'Cream Bouclé'],
    story:
      'A bare concrete apartment transformed with natural stone walls, custom walnut wardrobes, and sunlit open living.',
  },
  {
    id: 'kowdiar-villa',
    title: 'Kowdiar Courtyard Home',
    category: 'Residences',
    location: 'Kowdiar, Trivandrum',
    area: '5,200 sq.ft',
    duration: '9 Months',
    budget: '₹1.65 Cr',
    image: interiorSuiteImg,
    materials: ['Fluted Teak', 'Warm Limewash', 'Aged Brass'],
    story:
      'A quiet family villa pairing a calm master bedroom suite with a natural travertine dining room.',
  },
  {
    id: 'calicut-villa',
    title: 'Beach Road Private Villa',
    category: 'Hospitality',
    location: 'Beach Road, Calicut',
    area: '6,800 sq.ft',
    duration: '10 Months',
    budget: '₹2.10 Cr',
    image: interiorHeroImg,
    materials: ['Natural Stone', 'Teak Louvers', 'Linen Drapery'],
    story:
      'Modern coastal villa built for effortless airflow, warm daylight, and weather-resistant natural finishes.',
  },
  {
    id: 'panampilly-office',
    title: 'Panampilly Design Office',
    category: 'Offices',
    location: 'Panampilly Nagar, Kochi',
    area: '3,600 sq.ft',
    duration: '5 Months',
    budget: '₹92 Lakhs',
    image: interiorSuiteImg,
    materials: ['Acoustic Oak', 'Brushed Bronze', 'Grey Marble'],
    story:
      'Quiet executive cabins and client meeting suites built with warm lighting and sound-absorbing timber.',
  },
]

const MATERIAL_SAMPLES = [
  {
    id: 'travertine',
    name: 'Honed Travertine Stone',
    origin: 'Natural Matte Stone',
    swatchBg: 'linear-gradient(135deg, #E2D5C0 0%, #CBB89D 50%, #D8C7AE 100%)',
    finish: 'Smooth Matte · Easy-Clean Seal',
    useCase: 'Living Room Feature Walls & Coffee Tables',
    leadTime: '4–5 Weeks Delivery',
  },
  {
    id: 'walnut',
    name: 'Fluted Smoked Walnut',
    origin: 'Kiln-Dried Hardwood',
    swatchBg: 'linear-gradient(135deg, #5C3D28 0%, #3E2718 60%, #4E3220 100%)',
    finish: 'Humidity-Safe Natural Oil Finish',
    useCase: 'Wardrobes, TV Units & Wall Paneling',
    leadTime: '3 Weeks Workshop Craft',
  },
  {
    id: 'brass',
    name: 'Brushed Warm Brass',
    origin: 'Custom Metal Trim',
    swatchBg: 'linear-gradient(135deg, #C7A46B 0%, #8E6A45 55%, #A68255 100%)',
    finish: 'Soft Satin Brushed',
    useCase: 'Cabinet Handles, Wall Lights & Door Frames',
    leadTime: '2 Weeks',
  },
  {
    id: 'boucle',
    name: 'Soft Ivory Linen & Bouclé',
    origin: 'Breathable Upholstery',
    swatchBg: 'linear-gradient(135deg, #F5EFE6 0%, #E5DCCD 60%, #EFE8DC 100%)',
    finish: 'Stain-Resistant Woven Fabric',
    useCase: 'Sofas, Lounge Chairs & Headboards',
    leadTime: '2 Weeks',
  },
]

const PROPERTY_TYPES = [
  { id: 'apt', label: '3–4 BHK Flat', ratePerSqft: 2600 },
  { id: 'penthouse', label: 'Duplex / Penthouse', ratePerSqft: 3400 },
  { id: 'villa', label: 'Independent Villa', ratePerSqft: 3800 },
  { id: 'office', label: 'Commercial / Office', ratePerSqft: 3000 },
]

const FINISH_TIERS = [
  { id: 'signature', label: 'Essential Turnkey', mult: 1.0 },
  { id: 'bespoke', label: 'Custom Luxury', mult: 1.25 },
  { id: 'collectible', label: 'Premium Signature', mult: 1.55 },
]

export function InteriorDesignPage() {
  const { pushToast } = usePortfolio()
  const portfolioRef = useRef(null)
  const consultRef = useRef(null)

  const [category, setCategory] = useState('All')
  const [activeMaterial, setActiveMaterial] = useState(MATERIAL_SAMPLES[0])
  const [selectedProject, setSelectedProject] = useState(null)

  const [propType, setPropType] = useState('penthouse')
  const [sqft, setSqft] = useState(2800)
  const [finishTier, setFinishTier] = useState('bespoke')

  const [clientName, setClientName] = useState('')
  const [clientCity, setClientCity] = useState('Kochi')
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
      'Site Visit Scheduled',
      `Our ${clientCity} architect team will call you within 24 hours.`
    )
    setTimeout(() => {
      setConsultSent(false)
      setClientName('')
      setClientPhone('')
    }, 2200)
  }

  return (
    <div className="min-h-screen bg-[#F4EFE6] text-[#1A1714] font-interior-body">
      {/* HEADER */}
      <header className="sticky top-11 z-40 bg-[#F4EFE6]/92 backdrop-blur-md border-b border-[#1A1714]/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-interior-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1A1714]">
              KAIRA &amp; CO.
            </span>
            <span className="hidden md:inline-block h-4 w-px bg-[#1A1714]/20" />
            <span className="hidden md:inline-block font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#786D61]">
              Kochi · Trivandrum · Calicut
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-7 text-xs font-medium uppercase tracking-[0.14em] text-[#4B433B]">
            <a href="#before-after" className="hover:text-[#8E6A45] transition-colors">
              Before &amp; After
            </a>
            <a href="#material-library" className="hover:text-[#8E6A45] transition-colors">
              Materials
            </a>
            <button
              type="button"
              onClick={() => portfolioRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-[#8E6A45] transition-colors"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => consultRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-[#8E6A45] transition-colors"
            >
              Budget Estimator
            </button>
          </nav>

          <button
            type="button"
            onClick={() => consultRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 border border-[#1A1714] bg-[#1A1714] px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#F4EFE6] hover:bg-[#8E6A45] hover:border-[#8E6A45] transition-colors"
          >
            <span>Book Site Visit</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="flex items-center gap-3 font-mono-spec text-[11px] uppercase tracking-[0.18em] text-[#8E6A45]">
              <span>Kerala’s Turnkey Design Studio</span>
              <span className="h-px flex-1 bg-[#8E6A45]/35" />
            </div>

            <h1 className="font-interior-display text-5xl sm:text-6xl font-medium leading-[0.98] tracking-tight text-[#1A1714]">
              Homes Shaped by{' '}
              <span className="italic font-normal text-[#8E6A45]">
                Natural Light
              </span>{' '}
              &amp; Warm Stone.
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-[#524940]">
              End-to-end home and office interiors across Kochi, Trivandrum, and Calicut. Clear pricing, 3D visuals before work begins, and complete on-time handover.
            </p>

            <div className="grid grid-cols-3 gap-4 border-y border-[#1A1714]/15 py-3.5">
              <div>
                <div className="font-interior-display text-2xl sm:text-3xl font-semibold text-[#1A1714]">
                  45+
                </div>
                <div className="font-mono-spec text-[10px] uppercase tracking-wider text-[#786D61]">
                  Projects Done
                </div>
              </div>
              <div>
                <div className="font-interior-display text-2xl sm:text-3xl font-semibold text-[#1A1714]">
                  10 Yr
                </div>
                <div className="font-mono-spec text-[10px] uppercase tracking-wider text-[#786D61]">
                  Wood Warranty
                </div>
              </div>
              <div>
                <div className="font-interior-display text-2xl sm:text-3xl font-semibold text-[#1A1714]">
                  100%
                </div>
                <div className="font-mono-spec text-[10px] uppercase tracking-wider text-[#786D61]">
                  Fixed Timeline
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => consultRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 bg-[#1A1714] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#F4EFE6] hover:bg-[#8E6A45] transition-colors"
              >
                <span>Check Cost &amp; Book Visit</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => portfolioRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 border border-[#1A1714]/30 px-5 py-3 text-xs font-semibold uppercase tracking-widest text-[#1A1714] hover:border-[#1A1714] transition-colors"
              >
                <span>View Projects</span>
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden border border-[#1A1714]/15 bg-[#EAE2D3] p-2.5 shadow-xl">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={interiorHeroImg}
                  alt="Travertine and walnut living room designed in Kochi"
                  className="h-full w-full object-cover animate-editorial-zoom"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 px-1 font-mono-spec text-[10px] uppercase tracking-widest text-[#524940]">
                <span>Marine Drive Penthouse · Kochi</span>
                <span>4,400 sq.ft · Completed 2026</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BEFORE & AFTER */}
      <section
        id="before-after"
        className="bg-[#EAE2D3] border-y border-[#1A1714]/12 py-12 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <span className="font-mono-spec text-xs uppercase tracking-[0.2em] text-[#8E6A45]">
                Before &amp; After Transformation
              </span>
              <h2 className="font-interior-display text-3xl sm:text-4xl font-medium text-[#1A1714] mt-1">
                From Bare Concrete to Ready Home
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#524940]">
              Drag or swipe the center line to compare the empty shell with the finished space.
            </p>
          </div>

          <BeforeAfterSlider
            beforeLabel="Before · Empty Shell"
            afterLabel="After · Finished Home"
            handleBg="bg-[#1A1714] text-[#F4EFE6]"
            className="aspect-[16/10] sm:aspect-[16/7.5] w-full border border-[#1A1714]/20 shadow-xl"
            beforeContent={
              <img
                src={interiorShellImg}
                alt="Unfinished concrete shell prior to interior design"
                className="h-full w-full object-cover"
              />
            }
            afterContent={
              <img
                src={interiorHeroImg}
                alt="Finished travertine and walnut living room"
                className="h-full w-full object-cover"
              />
            }
          />
        </div>
      </section>

      {/* MATERIAL LIBRARY + PORTFOLIO */}
      <section
        id="material-library"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono-spec text-xs uppercase tracking-[0.2em] text-[#8E6A45]">
              Materials Built for Kerala Weather
            </span>
            <h2 className="font-interior-display text-3xl sm:text-4xl font-medium text-[#1A1714]">
              Touch &amp; Compare Finishes
            </h2>
            <p className="text-sm text-[#524940]">
              We bring real stone, wood, and fabric samples to your home before work starts. Tap any material to view details.
            </p>

            <div className="space-y-2 pt-1">
              {MATERIAL_SAMPLES.map((mat) => {
                const active = activeMaterial.id === mat.id
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setActiveMaterial(mat)}
                    className={`w-full flex items-center justify-between gap-4 border px-4 py-2.5 text-left transition-all ${
                      active
                        ? 'border-[#1A1714] bg-[#1A1714] text-[#F4EFE6]'
                        : 'border-[#1A1714]/15 bg-white/70 text-[#1A1714] hover:border-[#8E6A45]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        style={{ background: mat.swatchBg }}
                        className="h-6 w-6 shrink-0 border border-black/20"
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
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="border border-[#1A1714]/15 bg-white p-5 sm:p-8 shadow-lg space-y-5"
              >
                <div
                  style={{ background: activeMaterial.swatchBg }}
                  className="h-36 sm:h-44 w-full border border-[#1A1714]/15 relative flex items-end p-4"
                >
                  <span className="bg-[#1A1714]/85 px-3 py-1 font-mono-spec text-[10px] uppercase tracking-widest text-[#F4EFE6]">
                    SAMPLE · {activeMaterial.origin}
                  </span>
                </div>

                <div>
                  <h3 className="font-interior-display text-2xl sm:text-3xl font-semibold text-[#1A1714]">
                    {activeMaterial.name}
                  </h3>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#1A1714]/12 pt-4 text-xs">
                    <div>
                      <span className="font-mono-spec text-[10px] uppercase text-[#786D61] block">
                        Finish
                      </span>
                      <span className="font-semibold text-[#1A1714] mt-1 block">
                        {activeMaterial.finish}
                      </span>
                    </div>
                    <div>
                      <span className="font-mono-spec text-[10px] uppercase text-[#786D61] block">
                        Best Used For
                      </span>
                      <span className="font-semibold text-[#1A1714] mt-1 block">
                        {activeMaterial.useCase}
                      </span>
                    </div>
                    <div>
                      <span className="font-mono-spec text-[10px] uppercase text-[#786D61] block">
                        Ready In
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

      {/* PORTFOLIO */}
      <section
        ref={portfolioRef}
        className="bg-white border-y border-[#1A1714]/12 py-12 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono-spec text-xs uppercase tracking-[0.2em] text-[#8E6A45]">
                Completed Works in Kerala
              </span>
              <h2 className="font-interior-display text-3xl sm:text-4xl font-medium text-[#1A1714] mt-1">
                Recent Home &amp; Office Projects
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', 'Residences', 'Hospitality', 'Offices'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs font-medium uppercase tracking-widest transition-colors ${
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedProject(project)}
                className="group cursor-pointer border border-[#1A1714]/12 bg-[#F4EFE6]/45 p-3.5 hover:border-[#8E6A45] transition-colors"
              >
                <div className="relative aspect-[16/9] overflow-hidden mb-3">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 bg-[#1A1714]/85 px-2.5 py-1 font-mono-spec text-[10px] uppercase tracking-widest text-[#F4EFE6]">
                    {project.category}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-interior-display text-2xl font-semibold text-[#1A1714] group-hover:text-[#8E6A45] transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-[#6B6156] mt-0.5">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {project.location}
                      </span>
                      <span>· {project.area}</span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono-spec text-[11px] uppercase tracking-wider text-[#8E6A45] shrink-0">
                    <span>Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BUDGET ESTIMATOR & SITE VISIT FORM */}
      <section
        ref={consultRef}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border border-[#1A1714]/15 bg-[#1A1714] text-[#F4EFE6] p-6 sm:p-10 shadow-2xl">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="font-mono-spec text-xs uppercase tracking-[0.2em] text-[#D4B896]">
                Quick Cost Calculator
              </span>
              <h2 className="font-interior-display text-3xl sm:text-4xl font-medium mt-1">
                Estimate Your Interior Budget
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block font-mono-spec text-[11px] uppercase tracking-wider text-stone-400 mb-2">
                  1. Property Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {PROPERTY_TYPES.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPropType(p.id)}
                      className={`border px-3 py-2 text-left text-xs font-medium transition-colors ${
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
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-mono-spec uppercase tracking-wider text-stone-400">
                    2. Area (sq.ft)
                  </span>
                  <span className="font-mono-spec text-[#D4B896] font-bold">
                    {sqft.toLocaleString('en-IN')} sq.ft
                  </span>
                </div>
                <input
                  type="range"
                  min={1000}
                  max={7000}
                  step={200}
                  value={sqft}
                  onChange={(e) => setSqft(Number(e.target.value))}
                  className="w-full accent-[#D4B896] cursor-pointer"
                />
              </div>

              <div>
                <label className="block font-mono-spec text-[11px] uppercase tracking-wider text-stone-400 mb-2">
                  3. Finish Package
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {FINISH_TIERS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setFinishTier(t.id)}
                      className={`border px-2.5 py-2 text-center text-xs font-medium transition-colors ${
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

            <div className="border-t border-white/15 pt-4 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <span className="font-mono-spec text-[10px] uppercase tracking-widest text-stone-400 block">
                  Estimated Total (Design + Woodwork + Lighting)
                </span>
                <div className="font-interior-display text-3xl sm:text-4xl font-semibold text-[#D4B896] mt-1">
                  {formatINR(estimate)}
                </div>
              </div>
              <span className="font-mono-spec text-xs text-stone-300">
                Handover: ~{Math.max(3, Math.round(sqft / 520))} Months
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F4EFE6] text-[#1A1714] p-6">
            {consultSent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-2">
                <Check className="h-10 w-10 text-[#313F35]" />
                <h3 className="font-interior-display text-2xl font-semibold">
                  Site Visit Booked
                </h3>
                <p className="text-xs text-[#524940]">
                  Our {clientCity} team will contact you shortly to confirm a free visit.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookConsult} className="space-y-3.5">
                <div>
                  <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#8E6A45]">
                    Free Home Visit
                  </span>
                  <h3 className="font-interior-display text-2xl font-semibold mt-0.5">
                    Book a Design Consultation
                  </h3>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Arjun Nair"
                    className="w-full border border-[#1A1714]/25 bg-white px-3 py-2 text-sm focus:border-[#1A1714] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1">District</label>
                    <select
                      value={clientCity}
                      onChange={(e) => setClientCity(e.target.value)}
                      className="w-full border border-[#1A1714]/25 bg-white px-2.5 py-2 text-sm focus:border-[#1A1714] focus:outline-none"
                    >
                      <option>Kochi</option>
                      <option>Trivandrum</option>
                      <option>Calicut</option>
                      <option>Thrissur</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+91 98470..."
                      className="w-full border border-[#1A1714]/25 bg-white px-3 py-2 text-sm focus:border-[#1A1714] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="border border-[#1A1714]/12 bg-white/70 p-2.5 font-mono-spec text-[11px] text-[#524940]">
                  Selected: {sqft.toLocaleString('en-IN')} sq.ft · {formatINR(estimate)}
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#1A1714] py-3 text-xs font-semibold uppercase tracking-widest text-[#F4EFE6] hover:bg-[#8E6A45] transition-colors flex items-center justify-center gap-2"
                >
                  <span>Request Free Site Visit</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#1A1714]/15 bg-[#EAE2D3] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="font-interior-display text-xl font-semibold text-[#1A1714]">
              KAIRA &amp; CO. INTERIORS
            </div>
            <p className="font-mono-spec text-[11px] text-[#524940] mt-0.5">
              Panampilly Nagar, Kochi · Kowdiar, Trivandrum · Mavoor Road, Calicut
            </p>
          </div>
          <span className="font-mono-spec text-[11px] uppercase tracking-widest text-[#8E6A45]">
            studio@kairainteriors.in
          </span>
        </div>
      </footer>

      {/* PROJECT MODAL */}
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
                  aria-label="Close project details"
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

                <div className="grid grid-cols-3 gap-4 border-y border-[#1A1714]/15 py-3.5 font-mono-spec text-xs">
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
                    Materials Used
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
                  <span>Plan a Similar Home</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
