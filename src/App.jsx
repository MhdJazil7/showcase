import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import { useEffect, useRef } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { PortfolioBar } from './components/PortfolioBar'
import { PortfolioProvider } from './context/PortfolioContext'
import { DentalClinicPage } from './pages/DentalClinicPage'
import { InteriorDesignPage } from './pages/InteriorDesignPage'
import { SalonPage } from './pages/SalonPage'
import { StudyAbroadPage } from './pages/StudyAbroadPage'

function PortfolioRoutes({ lenisRef }) {
  const location = useLocation()

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
  }, [location.pathname, lenisRef])

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0.92 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        className="flex-1"
      >
        <Routes location={location}>
          <Route path="/" element={<InteriorDesignPage />} />
          <Route path="/study-abroad" element={<StudyAbroadPage />} />
          <Route path="/dental" element={<DentalClinicPage />} />
          <Route path="/salon" element={<SalonPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

function PortfolioShell() {
  const lenisRef = useRef(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis
    let rafId = 0
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <PortfolioBar />
      <PortfolioRoutes lenisRef={lenisRef} />
    </div>
  )
}

export default function App() {
  return (
    <PortfolioProvider>
      <HashRouter>
        <PortfolioShell />
      </HashRouter>
    </PortfolioProvider>
  )
}
