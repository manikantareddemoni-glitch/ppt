import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Grid3X3, Maximize2, Minimize2, X } from 'lucide-react'
import {
  Slide01Welcome,
  Slide02ProjectOverview,
  Slide03ScalarFields,
  Slide04FieldAxioms,
  Slide05BijectionCayley,
} from './slides/SlidesPart1'
import {
  Slide06ExtendedEuclid,
  Slide07AffineCipher,
  Slide08VectorsAndNorm,
  Slide09DotCosineImpact,
  Slide10ThankYou,
} from './slides/SlidesPart2'

const SLIDES = [
  { id: 1, title: 'Welcome & LG Group Team', tag: 'Welcome' },
  { id: 2, title: 'Project Overview & 3 Mathematical Pillars', tag: 'Overview' },
  { id: 3, title: 'Scalar Fields: Continuous ℝ vs. Modular ℤₚ', tag: 'Fields' },
  { id: 4, title: 'The 7 Field Axioms & Zero Divisors', tag: 'Axioms' },
  { id: 5, title: 'Bijections & Cayley Multiplication Tables', tag: 'Matrices' },
  { id: 6, title: 'Extended Euclidean Algorithm & Bézout', tag: 'Inverses' },
  { id: 7, title: 'Affine Cipher Cryptography & GF(2⁸)', tag: 'Crypto' },
  { id: 8, title: 'Vectors, Euclidean Norm & Zero-Safe Units', tag: 'Vectors' },
  { id: 9, title: 'Dot Product, AI Cosine & Applications', tag: 'AI Math' },
  { id: 10, title: 'Thank You & Q&A Closing', tag: 'Closing' },
]

export default function App() {
  const [slideIdx, setSlideIdx] = useState(0)
  const [direction, setDirection] = useState(1)
  const [gridOpen, setGridOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [scale, setScale] = useState(1)

  // Scale fixed 1280x720 16:9 PowerPoint canvas to fit viewport cleanly with zero scroll
  useEffect(() => {
    const updateScale = () => {
      const vw = window.innerWidth
      const vh = window.innerHeight
      const next = Math.min((vw - 24) / 1280, (vh - 58) / 720)
      setScale(Math.max(0.25, next))
    }
    updateScale()
    window.addEventListener('resize', updateScale)
    return () => window.removeEventListener('resize', updateScale)
  }, [])

  const goTo = useCallback(
    (next) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, next))
      if (clamped === slideIdx) return
      setDirection(clamped > slideIdx ? 1 : -1)
      setSlideIdx(clamped)
      setGridOpen(false)
    },
    [slideIdx],
  )

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {})
    } else {
      document.exitFullscreen?.().catch(() => {})
    }
  }, [])

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT') return
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault()
        goTo(slideIdx + 1)
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        goTo(slideIdx - 1)
      } else if (e.key.toLowerCase() === 'g') {
        setGridOpen((v) => !v)
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen()
      } else if (e.key === 'Escape') {
        setGridOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [slideIdx, goTo, toggleFullscreen])

  const renderSlide = () => {
    switch (slideIdx) {
      case 0:
        return <Slide01Welcome onNext={() => goTo(1)} />
      case 1:
        return <Slide02ProjectOverview />
      case 2:
        return <Slide03ScalarFields />
      case 3:
        return <Slide04FieldAxioms />
      case 4:
        return <Slide05BijectionCayley />
      case 5:
        return <Slide06ExtendedEuclid />
      case 6:
        return <Slide07AffineCipher />
      case 7:
        return <Slide08VectorsAndNorm />
      case 8:
        return <Slide09DotCosineImpact />
      default:
        return <Slide10ThankYou onRestart={() => goTo(0)} />
    }
  }

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#12131c] flex flex-col items-center justify-between py-2 px-3 select-none">
      {/* Centered 16:9 PowerPoint Slide Canvas */}
      <div className="flex-1 w-full flex items-center justify-center overflow-hidden">
        <div
          style={{
            width: 1280,
            height: 720,
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
          }}
          className="shrink-0 rounded-2xl overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.65)] ring-1 ring-white/10 bg-[#faf9f6]"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={slideIdx}
              custom={direction}
              initial={{ opacity: 0, x: direction * 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -28 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="w-full h-full"
            >
              {renderSlide()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Minimal Floating Presenter Controls (PowerPoint HUD) */}
      <div className="shrink-0 flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/8 border border-white/12 text-white backdrop-blur-xs">
        <button
          type="button"
          disabled={slideIdx === 0}
          onClick={() => goTo(slideIdx - 1)}
          aria-label="Previous Slide"
          className="p-1 rounded-full hover:bg-white/10 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(idx)}
              title={`${s.id}. ${s.title}`}
              className={`w-6 h-6 rounded-full font-mono text-[11px] font-bold transition-colors cursor-pointer ${
                idx === slideIdx
                  ? 'bg-amber-400 text-[#17132b]'
                  : 'text-white/65 hover:text-white hover:bg-white/10'
              }`}
            >
              {s.id}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={slideIdx === SLIDES.length - 1}
          onClick={() => goTo(slideIdx + 1)}
          aria-label="Next Slide"
          className="p-1 rounded-full hover:bg-white/10 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <span className="w-px h-4 bg-white/15" />

        <button
          type="button"
          onClick={() => setGridOpen((v) => !v)}
          title="Slide Sorter (G)"
          className="p-1 rounded-full hover:bg-white/10 text-white/80 hover:text-white cursor-pointer"
        >
          <Grid3X3 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={toggleFullscreen}
          title="Fullscreen (F)"
          className="p-1 rounded-full hover:bg-white/10 text-white/80 hover:text-white cursor-pointer"
        >
          {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Slide Sorter Modal */}
      <AnimatePresence>
        {gridOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setGridOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-[#faf9f6] text-[#1a1829] rounded-2xl p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold">Slide Sorter — All 10 Slides</h3>
                <button type="button" onClick={() => setGridOpen(false)} className="p-1.5 rounded-lg hover:bg-violet-100 cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      idx === slideIdx
                        ? 'border-[#6d28d9] bg-violet-50'
                        : 'border-[#e6e2f0] bg-white hover:border-[#6d28d9]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] font-bold text-[#6d28d9]">
                      <span>SLIDE {String(s.id).padStart(2, '0')}</span>
                      <span>{s.tag}</span>
                    </div>
                    <div className="text-sm font-bold mt-0.5">{s.title}</div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
