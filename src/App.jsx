import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Grid3X3, Maximize2, Minimize2, Moon, Sun, X } from 'lucide-react'
import {
  Slide01Overview,
  Slide02ScalarFields,
  Slide03FieldAxioms,
  Slide04BijectionCayley,
  Slide05ExtendedEuclid,
} from './slides/SlidesPart1'
import {
  Slide06AffineCipher,
  Slide07VectorsParallelogram,
  Slide08NormUnitVectors,
  Slide09DotCosineAI,
  Slide10ImpactSummary,
} from './slides/SlidesPart2'

const SLIDES = [
  { id: 1, title: 'Project Overview & 3 Mathematical Pillars', tag: 'Intro' },
  { id: 2, title: 'Scalar Fields: Continuous ℝ vs. Modular ℤₚ', tag: 'Fields' },
  { id: 3, title: 'The 7 Field Axioms & Zero Divisors', tag: 'Axioms' },
  { id: 4, title: 'Multiplication Bijections & Cayley Tables', tag: 'Matrices' },
  { id: 5, title: 'Extended Euclidean Algorithm & Bézout', tag: 'Inverses' },
  { id: 6, title: 'Affine Cipher Mathematics & GF(2⁸)', tag: 'Crypto' },
  { id: 7, title: 'Scalars vs. Vectors in ℝ² & ℝ³', tag: 'Vectors' },
  { id: 8, title: 'Euclidean Norm & Zero-Safe Unit Vectors', tag: 'Norms' },
  { id: 9, title: 'Dot Product, Orthogonality & AI Cosine', tag: 'AI Math' },
  { id: 10, title: 'Real-World Applications & Summary', tag: 'Impact' },
]

export default function App() {
  const [slideIdx, setSlideIdx] = useState(0)
  const [direction, setDirection] = useState(1)
  const [darkMode, setDarkMode] = useState(false)
  const [gridOpen, setGridOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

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
        return <Slide01Overview onJump={goTo} />
      case 1:
        return <Slide02ScalarFields />
      case 2:
        return <Slide03FieldAxioms />
      case 3:
        return <Slide04BijectionCayley />
      case 4:
        return <Slide05ExtendedEuclid />
      case 5:
        return <Slide06AffineCipher />
      case 6:
        return <Slide07VectorsParallelogram />
      case 7:
        return <Slide08NormUnitVectors />
      case 8:
        return <Slide09DotCosineAI />
      default:
        return <Slide10ImpactSummary onJump={goTo} />
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#f2f9ff] dark:bg-[#08121e] text-slate-900 dark:text-slate-50 transition-colors">
      {/* Top Deck Bar */}
      <header className="px-4 sm:px-8 py-3 border-b border-sky-200/70 dark:border-[#1b324e] bg-white/80 dark:bg-[#0b1626]/85 backdrop-blur flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-sky-600 text-white font-mono font-extrabold text-sm flex items-center justify-center">
            ℤₚ
          </div>
          <div>
            <div className="text-sm font-extrabold leading-tight">FieldLab • Mathematical Presentation</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Slide {slideIdx + 1} of {SLIDES.length} — {SLIDES[slideIdx].title}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setGridOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] cursor-pointer hover:border-sky-400"
          >
            <Grid3X3 className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
            <span className="hidden sm:inline">All 10 Slides</span>
          </button>
          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            aria-label="Toggle Theme"
            className="p-2 rounded-lg border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] cursor-pointer hover:border-sky-400"
          >
            {darkMode ? <Sun className="w-4 h-4 text-sky-400" /> : <Moon className="w-4 h-4 text-sky-600" />}
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label="Toggle Fullscreen"
            className="p-2 rounded-lg border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] cursor-pointer hover:border-sky-400"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Progress Track */}
      <div className="h-1 bg-sky-100 dark:bg-[#0e1c2f]">
        <motion.div
          className="h-full bg-sky-500"
          animate={{ width: `${((slideIdx + 1) / SLIDES.length) * 100}%` }}
          transition={{ duration: 0.25 }}
        />
      </div>

      {/* Main 16:9 Slide Stage */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-8 py-5 overflow-hidden">
        <div className="w-full max-w-6xl min-h-[540px] slide-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={slideIdx}
              custom={direction}
              initial={{ opacity: 0, x: direction * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -36 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="flex-1 flex flex-col"
            >
              {renderSlide()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Bottom Slide Controls */}
      <footer className="px-4 sm:px-8 py-3 border-t border-sky-200/70 dark:border-[#1b324e] bg-white/80 dark:bg-[#0b1626]/85 backdrop-blur flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={slideIdx === 0}
          onClick={() => goTo(slideIdx - 1)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold border border-sky-200 dark:border-[#1b324e] bg-white dark:bg-[#0e1c2f] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>

        <div className="flex items-center gap-1.5 overflow-x-auto">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(idx)}
              title={`${s.id}. ${s.title}`}
              className={`px-2.5 py-1 rounded-md font-mono text-[11px] font-bold transition-colors cursor-pointer ${
                idx === slideIdx
                  ? 'bg-sky-600 text-white'
                  : 'bg-sky-50 dark:bg-[#0e1c2f] text-slate-600 dark:text-slate-300 border border-sky-200/80 dark:border-[#1b324e] hover:border-sky-400'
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
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold bg-sky-600 text-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-sky-700"
        >
          Next Slide
          <ChevronRight className="w-4 h-4" />
        </button>
      </footer>

      {/* All 10 Slides Quick Drawer */}
      <AnimatePresence>
        {gridOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setGridOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl slide-card rounded-2xl p-6 space-y-4 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold">All 10 Mathematical Slides</h3>
                <button type="button" onClick={() => setGridOpen(false)} className="p-1.5 rounded-lg hover:bg-sky-50 dark:hover:bg-[#08121e] cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      idx === slideIdx
                        ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/40'
                        : 'border-sky-200 dark:border-[#1b324e] hover:border-sky-400'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono font-bold text-sky-600 dark:text-sky-400">
                      <span>SLIDE {String(s.id).padStart(2, '0')}</span>
                      <span>{s.tag}</span>
                    </div>
                    <div className="text-sm font-bold mt-1 text-slate-900 dark:text-white">{s.title}</div>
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
