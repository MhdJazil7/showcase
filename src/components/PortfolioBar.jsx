import { AnimatePresence, motion } from 'framer-motion'
import { Layers } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { PORTFOLIO_DEMOS } from '../config/brand'
import { usePortfolio } from '../context/usePortfolio'

/**
 * Unobtrusive top utility ribbon & subtle toast layer so each of the 4 client
 * pages renders its own distinct native header/footer while letting clients
 * jump instantly between the 4 industry demos.
 */
export function PortfolioBar() {
  const { pathname } = useLocation()
  const { toasts, dismissToast } = usePortfolio()

  return (
    <>
      <div
        role="region"
        aria-label="Client Portfolio Switcher"
        className="sticky top-0 z-[60] w-full bg-[#141311] text-[#f5f1ea] border-b border-white/10"
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-6 h-11 flex items-center justify-between gap-3">
          <div className="hidden lg:flex items-center gap-2 text-[11px] font-mono-spec tracking-wider text-stone-400 shrink-0">
            <Layers className="h-3.5 w-3.5 text-[#d4b07e]" />
            <span>CLIENT DEMO SUITE</span>
          </div>

          <nav
            aria-label="4 Industry Demos"
            className="flex items-center gap-1 sm:gap-1.5 w-full lg:w-auto justify-between sm:justify-center"
          >
            {PORTFOLIO_DEMOS.map((demo) => {
              const active = pathname === demo.path
              return (
                <Link
                  key={demo.id}
                  to={demo.path}
                  className={`relative px-2 sm:px-3.5 py-1.5 rounded-md text-[10.5px] sm:text-[11px] font-medium whitespace-nowrap transition-colors flex items-center gap-1 sm:gap-1.5 ${
                    active
                      ? 'bg-[#f5f1ea] text-[#141311] font-semibold shadow-sm'
                      : 'text-stone-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span
                    className={`font-mono-spec text-[9.5px] sm:text-[10px] ${
                      active ? 'text-[#8E6A45]' : 'text-stone-500'
                    }`}
                  >
                    {demo.num}
                  </span>
                  <span className="sm:hidden">{demo.mobileLabel}</span>
                  <span className="hidden sm:inline">{demo.shortLabel}</span>
                </Link>
              )
            })}
          </nav>

          <span className="hidden xl:inline font-mono-spec text-[10px] tracking-widest text-stone-400 shrink-0">
            4 BESPOKE WEBSITES
          </span>
        </div>
      </div>

      {/* Subtle Floating Toast Notifications (bottom-left clears header & right drawers) */}
      <div
        className="fixed bottom-4 left-4 z-[85] flex flex-col gap-2 max-w-xs w-[calc(100vw-2rem)] pointer-events-none"
        aria-live="polite"
      >
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24, scale: 0.95 }}
              onClick={() => dismissToast(toast.id)}
              className="pointer-events-auto cursor-pointer rounded-xl bg-[#181614] text-[#faf7f2] px-4 py-3 shadow-2xl border border-white/15"
            >
              <p className="text-xs font-semibold">{toast.title}</p>
              {toast.subtitle && (
                <p className="text-[11px] text-stone-300 mt-0.5 truncate">
                  {toast.subtitle}
                </p>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  )
}
