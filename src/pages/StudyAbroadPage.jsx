import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  Bookmark,
  BookmarkCheck,
  Calendar,
  CheckCircle2,
  Compass,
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
    program: 'MSc AI & Computing',
    tuitionINR: 4250000,
    ielts: '7.0',
    intake: 'Sep 2026',
    psw: '2-Yr Work Visa',
    scholarship: 'Up to ₹11L Grant',
  },
  {
    id: 'tum',
    name: 'TU Munich',
    country: 'Germany',
    city: 'Munich',
    qsRank: '#28 Global',
    degree: 'Masters',
    program: 'MSc Data Engineering',
    tuitionINR: 180000,
    ielts: '6.5',
    intake: 'Oct 2026',
    psw: '18-Mo Job Visa',
    scholarship: 'Public Zero-Tuition',
  },
  {
    id: 'toronto',
    name: 'University of Toronto',
    country: 'Canada',
    city: 'Toronto',
    qsRank: '#25 Global',
    degree: 'Bachelors',
    program: 'BSc Computer Science',
    tuitionINR: 3680000,
    ielts: '6.5',
    intake: 'Sep 2026',
    psw: '3-Yr Work Permit',
    scholarship: 'Merit ₹14.5L',
  },
  {
    id: 'columbia',
    name: 'Columbia University',
    country: 'USA',
    city: 'New York',
    qsRank: '#34 Global',
    degree: 'MBA',
    program: 'STEM Global MBA',
    tuitionINR: 5400000,
    ielts: '7.5',
    intake: 'Aug 2026',
    psw: '3-Yr STEM OPT',
    scholarship: 'Fellowship ₹18L+',
  },
  {
    id: 'melbourne',
    name: 'University of Melbourne',
    country: 'Australia',
    city: 'Melbourne',
    qsRank: '#13 Global',
    degree: 'Masters',
    program: 'Master of Business Analytics',
    tuitionINR: 2890000,
    ielts: '6.5',
    intake: 'Jul 2026',
    psw: '3-Yr Post-Study Visa',
    scholarship: '20%–50% Fee Waiver',
  },
  {
    id: 'trinity',
    name: 'Trinity College Dublin',
    country: 'UK',
    city: 'Dublin (EU)',
    qsRank: '#87 Global',
    degree: 'Masters',
    program: 'MSc Cloud & FinTech',
    tuitionINR: 2150000,
    ielts: '6.5',
    intake: 'Sep 2026',
    psw: '2-Yr Stay-Back Visa',
    scholarship: 'GOI-IES €10K Grant',
  },
]

const COUNTRIES = ['All', 'UK', 'USA', 'Germany', 'Canada', 'Australia']
const DEGREES = ['All', 'Masters', 'Bachelors', 'MBA']

export function StudyAbroadPage() {
  const { shortlistedUnis, toggleUniversityShortlist, pushToast } = usePortfolio()
  const finderRef = useRef(null)

  const [country, setCountry] = useState('All')
  const [degree, setDegree] = useState('All')
  const [maxTuition, setMaxTuition] = useState(5500000)
  const [search, setSearch] = useState('')
  const [shortlistOpen, setShortlistOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)

  const [score, setScore] = useState(82)
  const [ielts, setIelts] = useState(7.0)
  const [track, setTrack] = useState('STEM & AI')

  const [studentName, setStudentName] = useState('')
  const [studentCity, setStudentCity] = useState('Kochi')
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
        tier: 'Top 30 Global & Russell Group Universities',
        chance: 'High Admit Chance (84%)',
        scholarshipRange: '₹9,50,000 – ₹18,00,000',
        loanStatus: 'Non-Collateral Bank Loan Eligible',
      }
    }
    if (composite >= 76) {
      return {
        tier: 'Top 100 Global & Tuition-Free German Universities',
        chance: 'Strong Admit Chance (89%)',
        scholarshipRange: '₹4,50,000 – ₹10,50,000',
        loanStatus: '7-Day Fast Loan Sanction Ready',
      }
    }
    return {
      tier: 'High-Visa Career & Co-Op Universities',
      chance: 'Guaranteed Pathway Match (94%)',
      scholarshipRange: '₹2,00,000 – ₹5,00,000',
      loanStatus: 'Co-Applicant Loan Support Included',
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
      'Free Evaluation Booked',
      `Our ${studentCity} counselor will call you within 2 hours.`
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
      {/* TOP BAR */}
      <div className="bg-[#10213D] text-[#FAF7F0] py-2 px-4 text-center text-[11px] font-mono-spec tracking-wider">
        2026–27 INTAKES OPEN · 98.4% VISA APPROVAL · KOCHI · CALICUT · TRIVANDRUM
      </div>

      {/* HEADER */}
      <header className="sticky top-11 z-40 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#10213D]/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-[#10213D] text-[#D4A74A]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="font-abroad-display text-lg sm:text-xl font-bold tracking-tight text-[#10213D] leading-none truncate">
                Meridian Scholars
              </div>
              <div className="font-mono-spec text-[10px] uppercase tracking-widest text-[#7A242E] mt-0.5 truncate">
                Kerala Study Abroad Desk
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-[#10213D]/80">
            <button
              type="button"
              onClick={() => finderRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-[#7A242E] transition-colors"
            >
              Find Universities
            </button>
            <a href="#scholarship-predictor" className="hover:text-[#7A242E] transition-colors">
              Scholarship Check
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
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
              <span>Free Counseling</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#7A242E]/25 bg-[#7A242E]/8 px-3.5 py-1 text-xs font-semibold text-[#7A242E]">
              <Award className="h-3.5 w-3.5" />
              <span>Zero Processing Fee · Bank Loan &amp; Visa Support</span>
            </div>

            <h1 className="font-abroad-display text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.06] tracking-tight text-[#10213D]">
              Study at Top{' '}
              <span className="italic font-normal text-[#7A242E]">
                Global Universities.
              </span>
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-[#3D4C63] max-w-xl">
              Clear course matching, genuine SOP help, scholarship applications, and student visa coaching—trusted by students from Kochi, Calicut, Thrissur, and Trivandrum.
            </p>

            <div className="flex flex-wrap gap-2">
              {['UK', 'Germany', 'USA', 'Canada', 'Australia'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => jumpToCountry(c)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#10213D]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#10213D] hover:bg-[#10213D] hover:text-white transition-all"
                >
                  <Globe2 className="h-3.5 w-3.5 text-[#B5822D]" />
                  <span>{c}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#10213D] px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#1a335c] transition-all"
              >
                <span>Book Free Counseling</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => finderRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 rounded-lg border border-[#10213D]/25 bg-white px-5 py-3 text-sm font-semibold text-[#10213D] hover:border-[#10213D] transition-all"
              >
                <span>Browse Universities</span>
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#10213D]/15 shadow-xl aspect-[16/10]">
              <img
                src={campusHeroImg}
                alt="Historic university campus courtyard"
                className="h-full w-full object-cover animate-editorial-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10213D]/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#FAF7F0]/95 backdrop-blur-md p-3.5 border border-[#10213D]/15 shadow-lg flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-1.5 font-mono-spec text-[10px] font-semibold uppercase text-[#7A242E]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                    <span>2026 Kerala Admit Batch</span>
                  </div>
                  <p className="font-abroad-display text-base sm:text-lg font-bold text-[#10213D]">
                    412+ University Offers Won
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-abroad-display text-xl font-bold text-[#10213D]">98.4%</div>
                  <div className="text-[10px] text-[#53627A]">Visa Approval</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* UNIVERSITY FINDER */}
      <section
        ref={finderRef}
        className="bg-white border-y border-[#10213D]/10 py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="font-mono-spec text-xs font-semibold uppercase tracking-widest text-[#7A242E]">
                Compare Fees &amp; Visas
              </span>
              <h2 className="font-abroad-display text-3xl font-bold text-[#10213D] mt-1">
                Top Universities for 2026–27
              </h2>
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#68758A]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search university or course..."
                className="w-full rounded-xl border border-[#10213D]/18 bg-[#FAF7F0] pl-9 pr-4 py-2 text-sm text-[#10213D] placeholder:text-[#68758A] focus:border-[#10213D] focus:outline-none"
              />
            </div>
          </div>

          {/* Filter Strip */}
          <div className="rounded-2xl border border-[#10213D]/12 bg-[#FAF7F0] p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5 flex flex-wrap gap-1.5">
              {COUNTRIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCountry(c)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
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
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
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
                <span className="text-[#53627A]">Max Annual Fee:</span>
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

          {filteredUnis.length === 0 ? (
            <div className="rounded-2xl border border-[#10213D]/12 bg-[#FAF7F0] p-10 text-center">
              <p className="font-abroad-display text-xl font-bold text-[#10213D]">
                No courses matched your filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setCountry('All')
                  setDegree('All')
                  setMaxTuition(5500000)
                  setSearch('')
                }}
                className="mt-3 rounded-lg bg-[#10213D] px-4 py-2 text-xs font-semibold text-white"
              >
                Show All Universities
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredUnis.map((uni) => {
                const saved = shortlistedUnis.includes(uni.id)
                return (
                  <div
                    key={uni.id}
                    className="rounded-2xl border border-[#10213D]/14 bg-[#FAF7F0]/65 p-5 flex flex-col justify-between gap-4 hover:border-[#7A242E]/45 hover:bg-white transition-all shadow-sm"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <span className="rounded-md bg-[#10213D] px-2.5 py-1 font-mono-spec text-[10px] font-semibold text-[#D4A74A]">
                          {uni.qsRank} · {uni.country}
                        </span>
                        <span className="rounded-md bg-[#7A242E]/10 px-2 py-1 font-mono-spec text-[10px] font-semibold text-[#7A242E]">
                          {uni.intake}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-abroad-display text-lg font-bold text-[#10213D]">
                          {uni.name}
                        </h3>
                        <div className="flex items-center gap-1 text-xs text-[#53627A]">
                          <MapPin className="h-3 w-3" />
                          <span>{uni.city} · {uni.program}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#10213D]/10 text-xs">
                        <div>
                          <span className="text-[#68758A] block text-[11px]">Annual Tuition</span>
                          <span className="font-mono-spec font-bold text-[#10213D]">
                            {formatINR(uni.tuitionINR)}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#68758A] block text-[11px]">IELTS &amp; Visa</span>
                          <span className="font-semibold text-emerald-800">
                            {uni.ielts} · {uni.psw}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => toggleUniversityShortlist(uni)}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all ${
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
                        className="rounded-lg border border-[#10213D]/20 bg-white px-3 py-2 text-xs font-semibold text-[#10213D] hover:border-[#7A242E]"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* SCHOLARSHIP PREDICTOR + SOP & VISA STEPS COMBINED */}
      <section
        id="scholarship-predictor"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12"
      >
        <div className="rounded-3xl bg-[#10213D] text-[#FAF7F0] p-6 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <span className="font-mono-spec text-xs uppercase tracking-widest text-[#D4A74A]">
                Instant Profile Check
              </span>
              <h2 className="font-abroad-display text-3xl font-bold mt-1">
                Check Your Scholarship &amp; Admit Tier
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Your Academic Marks (%)</span>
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
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>IELTS Score</span>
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

            <div className="rounded-xl bg-[#FAF7F0] text-[#10213D] p-5 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono-spec text-[#7A242E] font-semibold">
                <span>MATCH FOR {track.toUpperCase()}</span>
                <Sparkles className="h-4 w-4 text-[#B5822D]" />
              </div>
              <div className="font-abroad-display text-xl font-bold">
                {predictorResult.tier}
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs border-t border-[#10213D]/10 pt-3">
                <div>
                  <span className="text-[#53627A] block">Possible Scholarship</span>
                  <strong className="font-mono-spec text-[#7A242E]">
                    {predictorResult.scholarshipRange}
                  </strong>
                </div>
                <div>
                  <span className="text-[#53627A] block">Admit Outlook</span>
                  <strong className="text-emerald-800">{predictorResult.chance}</strong>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#3D4C63]">
                <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0" />
                <span>{predictorResult.loanStatus}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 aspect-[16/9]">
              <img
                src={libraryImg}
                alt="University study library hall"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              {[
                { n: '01', title: 'Free Shortlisting', desc: 'Balanced 8-university list' },
                { n: '02', title: 'SOP & Essay Editing', desc: 'Zero-template reviews' },
                { n: '03', title: 'Loan & Scholarships', desc: 'SBI, HDFC & merit grants' },
                { n: '04', title: 'Mock Visa & Stay', desc: 'Full pre-departure help' },
              ].map((step) => (
                <div key={step.n} className="rounded-xl bg-white/8 border border-white/10 p-3.5">
                  <span className="font-mono-spec text-[10px] text-[#D4A74A]">STEP {step.n}</span>
                  <div className="font-semibold text-sm mt-0.5">{step.title}</div>
                  <div className="text-[11px] text-slate-300 mt-0.5">{step.desc}</div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="w-full rounded-xl bg-[#7A242E] py-3.5 text-sm font-semibold text-white hover:bg-[#5f1a22] transition-colors flex items-center justify-center gap-2"
            >
              <span>Talk to Our Kerala Counselor Team</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#10213D] text-[#FAF7F0] border-t border-white/10 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="font-abroad-display text-xl font-bold">Meridian Scholars</div>
            <p className="text-xs text-slate-300 mt-0.5">
              MG Road, Kochi · Mavoor Road, Calicut · Vellayambalam, Trivandrum
            </p>
          </div>
          <span className="font-mono-spec text-xs text-[#D4A74A]">
            admissions@meridianscholars.in
          </span>
        </div>
      </footer>

      {/* SHORTLIST DRAWER */}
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
                    Your Shortlisted Universities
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
                    Tap “+ Shortlist” on any university card to save it here.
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
                  Check Eligibility for Shortlist ({shortlistedItems.length})
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* FREE COUNSELING MODAL */}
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
              className="relative z-10 w-full max-w-lg rounded-t-2xl sm:rounded-2xl bg-[#FAF7F0] text-[#10213D] p-6 sm:p-7 shadow-2xl border border-[#10213D]/15"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#10213D]/10">
                <div>
                  <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#7A242E] font-semibold">
                    Meridian Scholars Kerala
                  </span>
                  <h2 className="font-abroad-display text-2xl font-bold text-[#10213D]">
                    Book Free Counseling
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
                    Counseling Booked!
                  </h3>
                  <p className="text-sm text-[#53627A]">
                    Our {studentCity} office will send your shortlist &amp; loan options on WhatsApp.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitInquiry} className="pt-4 space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Student Name *</label>
                    <input
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Rohan Mathew"
                      className="w-full rounded-lg border border-[#10213D]/20 bg-white px-3.5 py-2 text-sm focus:border-[#10213D] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold mb-1">Preferred Branch</label>
                      <select
                        value={studentCity}
                        onChange={(e) => setStudentCity(e.target.value)}
                        className="w-full rounded-lg border border-[#10213D]/20 bg-white px-3 py-2 text-sm focus:border-[#10213D] focus:outline-none"
                      >
                        <option>Kochi</option>
                        <option>Calicut</option>
                        <option>Trivandrum</option>
                        <option>Online Call</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Target Intake</label>
                      <select
                        value={targetIntake}
                        onChange={(e) => setTargetIntake(e.target.value)}
                        className="w-full rounded-lg border border-[#10213D]/20 bg-white px-3 py-2 text-sm focus:border-[#10213D] focus:outline-none"
                      >
                        <option>September 2026</option>
                        <option>January 2027</option>
                        <option>September 2027</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">WhatsApp / Phone *</label>
                    <input
                      type="tel"
                      required
                      value={studentPhone}
                      onChange={(e) => setStudentPhone(e.target.value)}
                      placeholder="+91 98470 12345"
                      className="w-full rounded-lg border border-[#10213D]/20 bg-white px-3.5 py-2 text-sm focus:border-[#10213D] focus:outline-none"
                    />
                  </div>
                  <div className="rounded-lg bg-white p-3 border border-[#10213D]/10 text-xs text-[#3D4C63] flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#7A242E] shrink-0" />
                    <span>
                      Includes {shortlistedItems.length} shortlisted universities &amp; {track} check.
                    </span>
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#10213D] py-3 text-sm font-semibold text-white hover:bg-[#1a335c] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Confirm Free Counseling</span>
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
