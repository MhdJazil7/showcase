import { MoveHorizontal } from 'lucide-react'
import { useRef, useState } from 'react'

/**
 * Interactive touch + mouse Before / After comparison slider.
 * Works smoothly on mobile touchscreens and desktop pointers.
 */
export function BeforeAfterSlider({
  beforeContent,
  afterContent,
  beforeLabel = 'Before',
  afterLabel = 'After',
  className = '',
  handleBg = 'bg-[#1a1714] text-[#f4efe6]',
}) {
  const containerRef = useRef(null)
  const [percent, setPercent] = useState(52)

  const updateFromClientX = (clientX) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const next = ((clientX - rect.left) / rect.width) * 100
    setPercent(Math.max(8, Math.min(92, next)))
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        if (e.buttons === 1 || e.pointerType === 'mouse') {
          updateFromClientX(e.clientX)
        }
      }}
      onPointerDown={(e) => updateFromClientX(e.clientX)}
      onTouchMove={(e) => {
        const touch = e.touches?.[0]
        if (touch) updateFromClientX(touch.clientX)
      }}
      className={`relative select-none overflow-hidden touch-pan-y cursor-ew-resize ${className}`}
    >
      {/* After Layer (Full Width Underneath) */}
      <div className="relative h-full w-full">{afterContent}</div>

      {/* Before Layer (Clipped Left-to-Percent) */}
      <div
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
        className="absolute inset-0 h-full w-full"
      >
        {beforeContent}
      </div>

      {/* Corner Badges */}
      <span className="pointer-events-none absolute top-4 left-4 z-20 rounded-full bg-black/70 px-3 py-1 font-mono-spec text-[10px] uppercase tracking-widest text-white backdrop-blur-sm">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute top-4 right-4 z-20 rounded-full bg-white/90 px-3 py-1 font-mono-spec text-[10px] uppercase tracking-widest text-neutral-900 backdrop-blur-sm">
        {afterLabel}
      </span>

      {/* Divider Line & Draggable Handle */}
      <div
        style={{ left: `${percent}%` }}
        className="pointer-events-none absolute inset-y-0 z-30 -translate-x-1/2 flex flex-col items-center justify-center"
      >
        <div className="h-full w-[1.5px] bg-white/90 shadow-[0_0_8px_rgba(0,0,0,0.45)]" />
        <div
          className={`absolute flex h-10 w-10 items-center justify-center rounded-full shadow-xl border border-white/40 ${handleBg}`}
        >
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>
    </div>
  )
}
