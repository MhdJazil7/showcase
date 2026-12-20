import { useCallback, useState } from 'react'
import { PortfolioContext } from './usePortfolio'

/**
 * Shared client-demo interaction state:
 * - Toast notifications for realistic booking / inquiry confirmations
 * - Study Abroad university shortlist
 * - Luxury Salon chair service bag
 */
export function PortfolioProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const [shortlistedUnis, setShortlistedUnis] = useState(['imperial', 'tum'])
  const [salonBag, setSalonBag] = useState([])
  const [salonBagOpen, setSalonBagOpen] = useState(false)

  const pushToast = useCallback((title, subtitle = '') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    setToasts((prev) => [...prev.slice(-2), { id, title, subtitle }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3400)
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const toggleUniversityShortlist = useCallback(
    (uni) => {
      setShortlistedUnis((prev) => {
        const exists = prev.includes(uni.id)
        pushToast(
          exists ? 'Removed from Shortlist' : 'Added to University Shortlist',
          uni.name
        )
        return exists ? prev.filter((id) => id !== uni.id) : [...prev, uni.id]
      })
    },
    [pushToast]
  )

  const addSalonService = useCallback(
    (service) => {
      setSalonBag((prev) => {
        const exists = prev.find((s) => s.id === service.id)
        if (exists) {
          pushToast('Already in Your Chair Session', service.name)
          return prev
        }
        pushToast('Added to Salon Session', `${service.name} · ${service.duration} mins`)
        return [...prev, service]
      })
    },
    [pushToast]
  )

  const removeSalonService = useCallback((id) => {
    setSalonBag((prev) => prev.filter((s) => s.id !== id))
  }, [])

  const clearSalonBag = useCallback(() => {
    setSalonBag([])
  }, [])

  return (
    <PortfolioContext.Provider
      value={{
        toasts,
        pushToast,
        dismissToast,
        shortlistedUnis,
        toggleUniversityShortlist,
        salonBag,
        salonBagOpen,
        setSalonBagOpen,
        addSalonService,
        removeSalonService,
        clearSalonBag,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  )
}
