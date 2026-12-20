import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  Bookmark,
  BookmarkCheck,
  Calendar,
  CheckCircle2,
  Compass,
  FileCheck2,
  Globe2,
  GraduationCap,
  MapPin,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import campusHeroImg from '../assets/abroad-campus.jpg'
import libraryImg from '../assets/abroad-library.jpg'
import { formatINR } from '../config/brand'
import { usePortfolio } from '../context/usePortfolio'

const UNIVERSITIES = [
  {
    id: 'imperial',
    name: 'Imperial College London',
    country: 'UK',
    city: 'London',
    qsRank: '#2 Global',
    degree: 'Masters',
    program: 'MSc Artificial Intelligence & Computing',
    tuitionINR: 4250000,
    ielts: '7.0',
    intake: 'Sep 2026',
    psw: '2 Years Graduate Route',
    scholarship: 'Up to ₹11,00,000 Great Scholarship',
  },
  {
    id: 'tum',
    name: 'Technical University of Munich',
    country: 'Germany',
    city: 'Munich',
    qsRank: '#28 Global',
    degree: 'Masters',
    program: 'MSc Data Engineering & Robotics',
    tuitionINR: 180000,
    ielts: '6.5',
    intake: 'Oct 2026',
    psw: '18 Months Job-Seeker Visa',
    scholarship: 'Public Tuition Waiver (€0 Semester Core)',
  },
  {
    id: 'toronto',
    name: 'University of Toronto',
    country: 'Canada',
    city: 'Toronto',
    qsRank: '#25 Global',
    degree: 'Bachelors',
    program: 'BSc Computer Science & Rotman Commerce',
    tuitionINR: 3680000,
    ielts: '6.5',
    intake: 'Sep 2026',
    psw: '3 Years PGWP Work Permit',
    scholarship: 'Lester B. Pearson & Merit ₹14,50,000',
  },
  {
    id: 'columbia',
    name: 'Columbia University',
    country: 'USA',
    city: 'New York',
    qsRank: '#34 Global',
    degree: 'MBA',
    program: 'STEM-Designated Global MBA & Finance',
    tuitionINR: 5400000,
    ielts: '7.5',
    intake: 'Aug 2026',
    psw: '3 Years STEM OPT',
    scholarship: 'Merit Fellowship ₹18,00,000+',
  },
  {
    id: 'melbourne',
    name: 'University of Melbourne',
    country: 'Australia',
    city: 'Melbourne',
    qsRank: '#13 Global',
    degree: 'Masters',
    program: 'Master of Management & Business Analytics',
    tuitionINR: 2890000,
    ielts: '6.5',
    intake: 'Jul 2026',
    psw: 'Up to 3 Years Post-Study Rights',
    scholarship: '20%–50% Graduate Access Bursary',
  },
  {
    id: 'trinity',
    name: 'Trinity College Dublin',
    country: 'UK',
    city: 'Dublin (EU)',
    qsRank: '#87 Global',
    degree: 'Masters',
    program: 'MSc Financial Risk & Cloud Architecture',
    tuitionINR: 2150000,
    ielts: '6.5',
    intake: 'Sep 2026',
    psw: '2 Years Stamp 1G Stay-Back',
    scholarship: 'GOI-IES €10,000 + Fee Stipend',
  },
]

const COUNTRIES = ['All', 'UK', 'USA', 'Germany', 'Canada', 'Australia']
const DEGREES = ['All', 'Masters', 'Bachelors', 'MBA']

const ADVISORY_STEPS = [
  {
    step: '01',
    title: 'Psychometric & Profile Audit',
    desc: 'Deep evaluation of transcripts, backlogs, research projects, and career ROI across 6 countries.',
  },
  {
    step: '02',
    title: 'Dream, Target & Safe Shortlist',
    desc: 'Curated 8-university list balanced across tuition budget, acceptance rate, and post-study work visas.',
  },
  {
    step: '03',
    title: 'Oxbridge / Ivy SOP & LOR Editing',
    desc: 'Zero-template storytelling crafted alongside former admissions officers—never generic AI essays.',
  },
  {
    step: '04',
    title: 'Scholarships & Education Loans',
    desc: 'Dedicated fellowship essays plus non-collateral SBI, HDFC Credila & Prodigy loan negotiation.',
  },
  {
    step: '05',
    title: 'Mock Visa & Pre-Departure',
    desc: '1-on-1 mock F-1 / UKVI / APS interviews, blocked accounts, forex cards, and student housing.',
  },
]

export function StudyAbroadPage() {
  const { shortlistedUnis, toggleUniversityShortlist, pushToast } = usePortfolio()
  const finderRef = useRef(null)

  const [country, setCountry] = useState('All')
  const [degree, setDegree] = useState('All')
  const [maxTuition, setMaxTuition] = useState(5500000)
  const [search, setSearch] = useState('')
  const [shortlistOpen, setShortlistOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)

  // Scholarship & Admit Predictor state
  const [score, setScore] = useState(82)
  const [ielts, setIelts] = useState(7.0)
  const [track, setTrack] = useState('STEM & AI')

  // Counseling form state
  const [studentName, setStudentName] = useState('')
  const [studentPhone, setStudentPhone] = useState('')
  const [targetIntake, setTargetIntake] = useState('September 2026')
  const [submitted, setSubmitted] = useState(false)

  const filteredUnis = useMemo(() => {
    const q = search.trim().toLowerCase()
    return UNIVERSITIES.filter((u) => {
      const cOk = country === 'All' || u.country === country
      const dOk = degree === 'All' || u.degree === degree
      const tOk = u.tuitionINR <= maxTuition
      const qOk =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.program.toLowerCase().includes(q) ||
        u.city.toLowerCase().includes(q)
      return cOk && dOk && tOk && qOk
    })
  }, [country, degree, maxTuition, search])

  const shortlistedItems = useMemo(
    () => UNIVERSITIES.filter((u) => shortlistedUnis.includes(u.id)),
    [shortlistedUnis]
  )

  const predictorResult = useMemo(() => {
    const composite = score + (ielts - 6) * 4
    if (composite >= 88) {
      return {
        tier: 'Global Top 30 / Russell Group & Ivy Track',
        chance: 'High Admit Probability (84%)',
        scholarshipRange: '₹9,50,000 – ₹18,00,000',
        loanStatus: 'Eligible for Non-Collateral Prime Rate',
      }
    }
    if (composite >= 76) {
      return {
        tier: 'Global Top 100 & Public German Universities',
        chance: 'Strong Admit Probability (89%)',
        scholarshipRange: '₹4,50,000 – ₹10,50,000',
        loanStatus: 'Fast-Track Sanction in 7 Working Days',
      }
    }
    return {
      tier: 'Pathway, Co-Op & High-Visa-Rate Universities',
      chance: 'Guaranteed Pathway Placement (94%)',
      scholarshipRange: '₹2,00,000 – ₹5,00,000',
      loanStatus: 'Co-Applicant Secured Financing Ready',
    }
  }, [score, ielts])

  const jumpToCountry = (c) => {
    setCountry(c)
    finderRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSubmitInquiry = (e) => {
    e.preventDefault()
    setSubmitted(true)
    pushToast(
      'Profile Evaluation Scheduled',
      `Senior counselor assigned for ${targetIntake} intake.`
    )
    setTimeout(() => {
      setSubmitted(false)
      setBookingOpen(false)
      setShortlistOpen(false)
      setStudentName('')
      setStudentPhone('')
    }, 1800)
  }

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#10213D] font-abroad-body">
      {/* =================================================================== */}
      {/* NATIVE STUDY ABROAD HEADER (Oxford Ivory + Navy + Burgundy)         */}
      {/* =================================================================== */}
      <div className="bg-[#10213D] text-[#FAF7F0] py-2 px-4 text-center text-[11px] font-mono-spec tracking-wider">
        2026–27 FALL & SPRING INTAKES OPEN · 98.4% STUDENT VISA APPROVAL · BENGALURU · KOCHI · LONDON
      </div>

      <header className="sticky top-11 z-40 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#10213D]/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#10213D] text-[#D4A74A]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <div className="font-abroad-display text-lg sm:text-xl font-bold tracking-tight text-[#10213D] leading-none">
                Meridian Scholars
              </div>
              <div className="font-mono-spec text-[10px] uppercase tracking-widest text-[#7A242E] mt-0.5">
                Global University Advisory
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-[#10213D]/80">
            <button
              type="button"
              onClick={() => finderRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-[#7A242E] transition-colors"
            >
              University Finder
            </button>
            <a href="#scholarship-predictor" className="hover:text-[#7A242E] transition-colors">
              Scholarship Predictor
            </a>
            <a href="#visa-roadmap" className="hover:text-[#7A242E] transition-colors">
              Visa Roadmap
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShortlistOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#10213D]/20 bg-white px-3 py-2 text-xs font-semibold text-[#10213D] hover:border-[#7A242E] transition-colors"
            >
              <BookmarkCheck className="h-3.5 w-3.5 text-[#7A242E]" />
              <span>Shortlist</span>
              <span className="rounded bg-[#10213D] px-1.5 py-0.5 font-mono-spec text-[10px] text-white">
                {shortlistedItems.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#7A242E] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#5f1a22] transition-colors"
            >
              <span>Free Profile Audit</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* =================================================================== */}
      {/* ACADEMIC HERITAGE SPLIT HERO                                        */}
      {/* =================================================================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#7A242E]/25 bg-[#7A242E]/8 px-3.5 py-1 text-xs font-semibold text-[#7A242E]">
              <Award className="h-3.5 w-3.5" />
              <span>₹48 Cr+ in Merit Scholarships Secured for Indian Students</span>
            </div>

            <h1 className="font-abroad-display text-4xl sm:text-6xl font-bold leading-[1.06] tracking-tight text-[#10213D]">
              Your Seat at the World’s{' '}
              <span className="italic font-normal text-[#7A242E]">
                Finest Universities.
              </span>
            </h1>

            <p className="text-base leading-relaxed text-[#3D4C63] max-w-xl">
              Personalised admissions mentorship for UK Russell Group, US Ivy & STEM, German Tuition-Free TU9, Canada, and Australia. Every SOP, scholarship application, and visa interview guided 1-on-1.
            </p>

            {/* Quick Country Jump Pills */}
            <div className="space-y-2">
              <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#68758A]">
                Explore Top Study Destinations
              </span>
              <div className="flex flex-wrap gap-2">
                {['UK', 'Germany', 'USA', 'Canada', 'Australia'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => jumpToCountry(c)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#10213D]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#10213D] hover:bg-[#10213D] hover:text-white transition-all"
                  >
                    <Globe2 className="h-3.5 w-3.5 text-[#B5822D]" />
                    <span>{c}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#10213D] px-6 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-[#1a335c] transition-all"
              >
                <span>Book Free 1-on-1 Counseling</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => finderRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 rounded-lg border border-[#10213D]/25 bg-white px-5 py-3.5 text-sm font-semibold text-[#10213D] hover:border-[#10213D] transition-all"
              >
                <span>Compare 2026 Tuition & Visas</span>
              </button>
            </div>
          </motion.div>

          {/* Right Campus Editorial Photograph + Admit Proof Overlay */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#10213D]/15 shadow-2xl aspect-[4/3]">
              <img
                src={campusHeroImg}
                alt="Historic limestone university courtyard in autumn sunlight"
                className="h-full w-full object-cover animate-editorial-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10213D]/80 via-transparent to-transparent" />

              {/* Floating Offer Letter Verification Card */}
              <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#FAF7F0]/95 backdrop-blur-md p-4 border border-[#10213D]/15 shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 font-mono-spec text-[10px] font-semibold uppercase tracking-wider text-[#7A242E]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                      <span>Verified Fall 2026 Offer Cohort</span>
                    </div>
                    <p className="font-abroad-display text-lg font-bold text-[#10213D] mt-0.5">
                      412+ Admit Letters Across 14 Countries
                    </p>
                  </div>
                  <div className="flex items-center gap-4 border-t sm:border-t-0 sm:border-l border-[#10213D]/15 pt-2 sm:pt-0 sm:pl-4">
                    <div>
                      <div className="font-abroad-display text-xl font-bold text-[#10213D]">
                        98.4%
                      </div>
                      <div className="text-[10px] text-[#53627A]">Visa Approval</div>
                    </div>
                    <div>
                      <div className="font-abroad-display text-xl font-bold text-[#7A242E]">
                        100%
                      </div>
                      <div className="text-[10px] text-[#53627A]">Loan Support</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* INTERACTIVE UNIVERSITY & COURSE FINDER                              */}
      {/* =================================================================== */}
      <section
        ref={finderRef}
        className="bg-white border-y border-[#10213D]/10 py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="font-mono-spec text-xs font-semibold uppercase tracking-widest text-[#7A242E]">
                Live Admissions Database
              </span>
              <h2 className="font-abroad-display text-3xl sm:text-4xl font-bold text-[#10213D] mt-1">
                University & Program Explorer
              </h2>
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#68758A]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search university, city, MSc, MBA..."
                className="w-full rounded-xl border border-[#10213D]/18 bg-[#FAF7F0] pl-10 pr-4 py-2.5 text-sm text-[#10213D] placeholder:text-[#68758A] focus:border-[#10213D] focus:outline-none"
              />
            </div>
          </div>

          {/* Filter Strip */}
          <div className="rounded-2xl border border-[#10213D]/12 bg-[#FAF7F0] p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 flex flex-wrap gap-1.5">
              {COUNTRIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCountry(c)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    country === c
                      ? 'bg-[#10213D] text-white'
                      : 'bg-white border border-[#10213D]/12 text-[#3D4C63] hover:text-[#10213D]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="lg:col-span-3 flex flex-wrap gap-1.5">
              {DEGREES.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDegree(d)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    degree === d
                      ? 'bg-[#7A242E] text-white'
                      : 'bg-white border border-[#10213D]/12 text-[#3D4C63] hover:text-[#10213D]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            <div className="lg:col-span-4 space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-[#53627A]">Max Annual Tuition:</span>
                <span className="font-mono-spec text-[#10213D]">
                  {formatINR(maxTuition)}
                </span>
              </div>
              <input
                type="range"
                min={500000}
                max={5500000}
                step={250000}
                value={maxTuition}
                onChange={(e) => setMaxTuition(Number(e.target.value))}
                aria-label="Filter by maximum annual tuition in INR"
                className="w-full accent-[#7A242E] cursor-pointer"
              />
            </div>
          </div>

          {/* University Cards Grid */}
          {filteredUnis.length === 0 ? (
            <div className="rounded-2xl border border-[#10213D]/12 bg-[#FAF7F0] p-12 text-center">
              <p className="font-abroad-display text-2xl font-bold text-[#10213D]">
                No programs match your current filters
              </p>
              <button
                type="button"
                onClick={() => {
                  setCountry('All')
                  setDegree('All')
                  setMaxTuition(5500000)
                  setSearch('')
                }}
                className="mt-4 rounded-lg bg-[#10213D] px-4 py-2 text-xs font-semibold text-white"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredUnis.map((uni) => {
                const saved = shortlistedUnis.includes(uni.id)
                return (
                  <motion.div
                    key={uni.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-[#10213D]/14 bg-[#FAF7F0]/65 p-6 flex flex-col justify-between gap-5 hover:border-[#7A242E]/45 hover:bg-white transition-all shadow-sm"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <span className="inline-flex items-center gap-1 rounded-md bg-[#10213D] px-2.5 py-1 font-mono-spec text-[10px] font-semibold text-[#D4A74A]">
                          {uni.qsRank} · {uni.country}
                        </span>
                        <span className="rounded-md bg-[#7A242E]/10 px-2 py-1 font-mono-spec text-[10px] font-semibold text-[#7A242E]">
                          {uni.intake}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-abroad-display text-xl font-bold text-[#10213D]">
                          {uni.name}
                        </h3>
                        <div className="flex items-center gap-1 text-xs text-[#53627A] mt-0.5">
                          <MapPin className="h-3.5 w-3.5" />
                          <span>{uni.city}</span>
                        </div>
                      </div>

                      <p className="text-sm font-medium text-[#10213D]">
                        {uni.program}
                      </p>

                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#10213D]/10 text-xs">
                        <div>
                          <span className="text-[#68758A] block text-[11px]">Annual Tuition</span>
                          <span className="font-mono-spec font-bold text-[#10213D]">
                            {formatINR(uni.tuitionINR)}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#68758A] block text-[11px]">IELTS Min</span>
                          <span className="font-mono-spec font-bold text-[#10213D]">
                            Band {uni.ielts}
                          </span>
                        </div>
                        <div className="col-span-2 pt-1">
                          <span className="text-[#68758A] block text-[11px]">
                            Post-Study Work & Scholarship
                          </span>
                          <span className="text-xs font-semibold text-emerald-800">
                            {uni.psw} · {uni.scholarship}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => toggleUniversityShortlist(uni)}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-semibold transition-all ${
                          saved
                            ? 'bg-[#7A242E] text-white'
                            : 'border border-[#10213D]/20 bg-white text-[#10213D] hover:bg-[#10213D] hover:text-white'
                        }`}
                      >
                        {saved ? (
                          <>
                            <BookmarkCheck className="h-3.5 w-3.5" />
                            <span>Shortlisted</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="h-3.5 w-3.5" />
                            <span>+ Shortlist</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setBookingOpen(true)}
                        className="rounded-lg border border-[#10213D]/20 bg-white px-3 py-2.5 text-xs font-semibold text-[#10213D] hover:border-[#7A242E]"
                      >
                        Apply
                      </button>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* =================================================================== */}
      {/* INTERACTIVE SCHOLARSHIP & ELIGIBILITY PREDICTOR                     */}
      {/* =================================================================== */}
      <section
        id="scholarship-predictor"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16"
      >
        <div className="rounded-3xl bg-[#10213D] text-[#FAF7F0] p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="font-mono-spec text-xs uppercase tracking-widest text-[#D4A74A]">
                  Instant Merit Evaluation
                </span>
                <h2 className="font-abroad-display text-3xl sm:text-4xl font-bold mt-1">
                  Admission & Scholarship Predictor
                </h2>
                <p className="text-sm text-slate-300 mt-2">
                  Adjust your academic percentage and English test score to preview eligible university tiers and estimated merit scholarships.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span>Academic Percentage / Equivalent GPA</span>
                    <span className="font-mono-spec text-[#D4A74A]">{score}%</span>
                  </div>
                  <input
                    type="range"
                    min={60}
                    max={95}
                    value={score}
                    onChange={(e) => setScore(Number(e.target.value))}
                    className="w-full accent-[#D4A74A] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span>IELTS Overall Band</span>
                    <span className="font-mono-spec text-[#D4A74A]">Band {ielts.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min={6.0}
                    max={8.5}
                    step={0.5}
                    value={ielts}
                    onChange={(e) => setIelts(Number(e.target.value))}
                    className="w-full accent-[#D4A74A] cursor-pointer"
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold mb-2">Study Discipline</span>
                  <div className="flex flex-wrap gap-2">
                    {['STEM & AI', 'Finance & MBA', 'Design & Arch', 'Healthcare'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTrack(t)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                          track === t
                            ? 'bg-[#D4A74A] text-[#10213D]'
                            : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-[#FAF7F0] text-[#10213D] p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between border-b border-[#10213D]/10 pb-4">
                <span className="font-mono-spec text-[11px] uppercase tracking-wider text-[#7A242E] font-semibold">
                  Profile Match Report · {track}
                </span>
                <Sparkles className="h-4 w-4 text-[#B5822D]" />
              </div>

              <div>
                <div className="text-xs text-[#53627A]">Recommended University Bracket</div>
                <div className="font-abroad-display text-2xl font-bold text-[#10213D] mt-0.5">
                  {predictorResult.tier}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl bg-white p-4 border border-[#10213D]/10">
                  <div className="text-[11px] text-[#53627A]">Estimated Merit Award</div>
                  <div className="font-mono-spec text-base font-bold text-[#7A242E] mt-1">
                    {predictorResult.scholarshipRange}
                  </div>
                </div>
                <div className="rounded-xl bg-white p-4 border border-[#10213D]/10">
                  <div className="text-[11px] text-[#53627A]">Admit & Visa Outlook</div>
                  <div className="text-xs font-bold text-emerald-800 mt-1">
                    {predictorResult.chance}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#3D4C63]">
                <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0" />
                <span>{predictorResult.loanStatus}</span>
              </div>

              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="w-full rounded-xl bg-[#7A242E] py-3.5 text-sm font-semibold text-white hover:bg-[#5f1a22] transition-colors flex items-center justify-center gap-2"
              >
                <span>Claim Free Scholarship Strategy Call</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* OXBRIDGE & IVY ESSAY MENTORSHIP BANNER                              */}
      {/* =================================================================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-3xl overflow-hidden border border-[#10213D]/14 bg-white grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-sm">
          <div className="lg:col-span-6 relative min-h-[260px]">
            <img
              src={libraryImg}
              alt="Historic university oak library reading hall"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center space-y-4">
            <span className="font-mono-spec text-xs font-semibold uppercase tracking-widest text-[#7A242E]">
              Oxbridge &amp; Ivy League Editorial Desk
            </span>
            <h2 className="font-abroad-display text-3xl font-bold text-[#10213D]">
              Statements of Purpose Written With Real Academic Depth
            </h2>
            <p className="text-sm leading-relaxed text-[#3D4C63]">
              Admissions committees immediately reject template essays. Our former UK &amp; US faculty reviewers work alongside you across four iterative drafts to highlight research fit, measurable impact, and post-study career clarity.
            </p>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="self-start inline-flex items-center gap-2 rounded-lg bg-[#7A242E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#5f1a22] transition-colors"
            >
              <span>Request Sample SOP Review</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5-STAGE ADMISSIONS & VISA ROADMAP                                   */}
      {/* =================================================================== */}
      <section
        id="visa-roadmap"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20"
      >
        <div className="max-w-2xl mb-10">
          <span className="font-mono-spec text-xs font-semibold uppercase tracking-widest text-[#7A242E]">
            Zero-Stress Global Mobility
          </span>
          <h2 className="font-abroad-display text-3xl sm:text-4xl font-bold text-[#10213D] mt-1">
            Five Milestones From Profile Audit to Campus Arrival
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {ADVISORY_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#10213D]/12 bg-white p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <span className="font-mono-spec text-xs font-bold text-[#7A242E]">
                  STEP {item.step}
                </span>
                <h3 className="font-abroad-display text-lg font-bold text-[#10213D] mt-2">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#53627A]">
                  {item.desc}
                </p>
              </div>
              <FileCheck2 className="h-4 w-4 text-[#B5822D]" />
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================== */}
      {/* DEDICATED STUDY ABROAD FOOTER                                       */}
      {/* =================================================================== */}
      <footer className="bg-[#10213D] text-[#FAF7F0] border-t border-white/10 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-abroad-display text-2xl font-bold">
              Meridian Scholars
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Bengaluru · Kochi · London · Toronto · admissions@meridianscholars.in
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-lg bg-white/10 px-3 py-1.5 font-mono-spec">
              AIRC Certified Advisory
            </span>
            <span className="rounded-lg bg-white/10 px-3 py-1.5 font-mono-spec">
              British Council Trained
            </span>
          </div>
        </div>
      </footer>

      {/* =================================================================== */}
      {/* UNIVERSITY SHORTLIST DRAWER                                         */}
      {/* =================================================================== */}
      <AnimatePresence>
        {shortlistOpen && (
          <div className="fixed inset-0 z-[75] flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShortlistOpen(false)}
              className="absolute inset-0 bg-black/55 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 350, damping: 32 }}
              className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF7F0] text-[#10213D] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#10213D]/12 px-6 py-4 bg-white">
                <div className="flex items-center gap-2">
                  <Compass className="h-5 w-5 text-[#7A242E]" />
                  <h2 className="font-abroad-display text-xl font-bold">
                    Your University Shortlist
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShortlistOpen(false)}
                  aria-label="Close shortlist"
                  className="p-1.5 text-[#53627A] hover:text-[#10213D]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-3">
                {shortlistedItems.length === 0 ? (
                  <p className="text-sm text-[#53627A] text-center py-10">
                    Click “+ Shortlist” on any university card to build your application list.
                  </p>
                ) : (
                  shortlistedItems.map((u) => (
                    <div
                      key={u.id}
                      className="rounded-xl border border-[#10213D]/12 bg-white p-4 flex items-start justify-between gap-3"
                    >
                      <div>
                        <span className="font-mono-spec text-[10px] font-semibold text-[#7A242E]">
                          {u.qsRank} · {u.country}
                        </span>
                        <h3 className="font-abroad-display text-base font-bold text-[#10213D]">
                          {u.name}
                        </h3>
                        <p className="text-xs text-[#53627A]">{u.program}</p>
                        <p className="font-mono-spec text-xs font-semibold text-[#10213D] mt-1">
                          {formatINR(u.tuitionINR)} / yr
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleUniversityShortlist(u)}
                        aria-label={`Remove ${u.name}`}
                        className="text-[#68758A] hover:text-[#7A242E] p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="border-t border-[#10213D]/12 bg-white p-6">
                <button
                  type="button"
                  onClick={() => {
                    setShortlistOpen(false)
                    setBookingOpen(true)
                  }}
                  className="w-full rounded-xl bg-[#7A242E] py-3 text-sm font-semibold text-white hover:bg-[#5f1a22] transition-colors"
                >
                  Request Free Eligibility Check ({shortlistedItems.length})
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* =================================================================== */}
      {/* FREE COUNSELING MODAL                                               */}
      {/* =================================================================== */}
      <AnimatePresence>
        {bookingOpen && (
          <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBookingOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              className="relative z-10 w-full max-w-lg rounded-t-2xl sm:rounded-2xl bg-[#FAF7F0] text-[#10213D] p-6 sm:p-8 shadow-2xl border border-[#10213D]/15"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#10213D]/10">
                <div>
                  <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#7A242E] font-semibold">
                    Meridian Scholars Advisory
                  </span>
                  <h2 className="font-abroad-display text-2xl font-bold text-[#10213D]">
                    Book Free Profile Audit
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingOpen(false)}
                  aria-label="Close modal"
                  className="p-1 text-[#53627A] hover:text-[#10213D]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {submitted ? (
                <div className="py-10 text-center space-y-2">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700" />
                  <h3 className="font-abroad-display text-2xl font-bold">
                    Counseling Session Requested!
                  </h3>
                  <p className="text-sm text-[#53627A]">
                    Our country specialist will share shortlisted university matches on WhatsApp & Email.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitInquiry} className="pt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Student Name *</label>
                    <input
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Diya Krishnan"
                      className="w-full rounded-lg border border-[#10213D]/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#10213D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      value={studentPhone}
                      onChange={(e) => setStudentPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-lg border border-[#10213D]/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#10213D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Target Intake</label>
                    <select
                      value={targetIntake}
                      onChange={(e) => setTargetIntake(e.target.value)}
                      className="w-full rounded-lg border border-[#10213D]/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#10213D] focus:outline-none"
                    >
                      <option>September 2026</option>
                      <option>January 2027</option>
                      <option>September 2027</option>
                    </select>
                  </div>
                  <div className="rounded-lg bg-white p-3 border border-[#10213D]/10 text-xs text-[#3D4C63] flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#7A242E] shrink-0" />
                    <span>
                      Includes {shortlistedItems.length} shortlisted universities & {track} scholarship review.
                    </span>
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#10213D] py-3 text-sm font-semibold text-white hover:bg-[#1a335c] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Confirm Free Evaluation</span>
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
