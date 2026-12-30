import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, KeyRound, ShieldAlert, Sparkles, XCircle } from 'lucide-react'
import { analyzeFiniteRing, extendedGcdTrace, gcd, toSub } from '../math/fieldEngine'

/* SLIDE 1: Project Title & Mathematical Overview */
export function Slide01Overview({ onJump }) {
  const pillars = [
    {
      num: 'I',
      title: 'Finite Fields GF(p) = ℤₚ',
      formula: 'a · a⁻¹ ≡ 1 (mod p)',
      desc: '7 Field Axioms, primality vs. composite rings, zero-divisor detection, and Cayley Latin squares.',
      slideIndex: 2,
    },
    {
      num: 'II',
      title: 'Modular Cryptography',
      formula: 'E(x) = (ax + b) mod m',
      desc: 'Extended Euclidean inverses, Bézout’s identity, Affine bijections, totient keyspaces & GF(2⁸).',
      slideIndex: 5,
    },
    {
      num: 'III',
      title: 'Vector Spaces & AI Geometry',
      formula: 'cos θ = (A · B) / (‖A‖‖B‖)',
      desc: 'Scalars vs. vectors, Euclidean norms, zero-vector safe normalization, and cosine similarity.',
      slideIndex: 7,
    },
  ]

  return (
    <div className="h-full flex flex-col justify-between gap-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="math-pill inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            FIELDLAB • FOUNDATIONS OF LINEAR ALGEBRA &amp; CRYPTOGRAPHY
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-slate-950 dark:text-white">
            Mathematics Behind{' '}
            <span className="text-sky-600 dark:text-sky-400">Security &amp; Intelligence</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            <b>FieldLab</b> is an interactive mathematical exploration project turning abstract algebra,
            number-theoretic encryption, and <i>n</i>-dimensional vector geometry into live visual proofs—covering
            how exact modular arithmetic secures data and how inner products power modern AI.
          </p>
          <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs font-semibold">
            <span className="px-3 py-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300">
              Slides 2–6: Fields &amp; Cryptography (Presenter 1)
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300">
              Slides 7–10: Vectors, Norms &amp; AI Cosine (Presenter 2)
            </span>
          </div>
        </div>

        {/* Animated Constellation Diagram */}
        <div className="lg:col-span-5 slide-card rounded-2xl p-4 flex flex-col items-center justify-center">
          <svg viewBox="0 0 320 220" className="w-full h-auto max-w-[330px]">
            {/* Rotating finite-field ring */}
            <motion.circle
              cx={95}
              cy={110}
              r={68}
              fill="none"
              stroke="rgba(14,165,233,0.28)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              style={{ originX: '95px', originY: '110px' }}
            />
            {[0, 1, 2, 3, 4].map((v) => {
              const ang = (v / 5) * Math.PI * 2 - Math.PI / 2
              const x = 95 + 52 * Math.cos(ang)
              const y = 110 + 52 * Math.sin(ang)
              return (
                <g key={v}>
                  <motion.circle
                    cx={x}
                    cy={y}
                    r={11}
                    fill={v === 0 ? '#E0F2FE' : '#0EA5E9'}
                    stroke="#0284C7"
                    strokeWidth="1.6"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: v * 0.08, type: 'spring' }}
                  />
                  <text
                    x={x}
                    y={y + 3.5}
                    textAnchor="middle"
                    className="font-mono text-[10px] font-bold"
                    fill={v === 0 ? '#0C2340' : '#FFFFFF'}
                  >
                    {v}
                  </text>
                </g>
              )
            })}
            <text x={95} y={114} textAnchor="middle" className="font-mono text-[11px] font-bold fill-sky-600 dark:fill-sky-400">
              ℤ₅ Field
            </text>

            {/* Vector Axes */}
            <line x1={192} y1={170} x2={302} y2={170} stroke="#94A3B8" strokeWidth="1.5" />
            <line x1={192} y1={170} x2={192} y2={42} stroke="#94A3B8" strokeWidth="1.5" />
            <motion.line
              x1={192}
              y1={170}
              x2={284}
              y2={68}
              stroke="#059669"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, delay: 0.25 }}
            />
            <motion.line
              x1={192}
              y1={170}
              x2={292}
              y2={132}
              stroke="#0EA5E9"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            />
            <circle cx={284} cy={68} r={4.5} fill="#059669" />
            <circle cx={292} cy={132} r={4.5} fill="#0EA5E9" />
            <text x={268} y={58} className="font-mono text-[10px] font-bold fill-emerald-600">A</text>
            <text x={294} y={124} className="font-mono text-[10px] font-bold fill-sky-600">B</text>
            <text x={246} y={196} textAnchor="middle" className="font-mono text-[10px] font-semibold fill-slate-500">
              ℝⁿ Vector Space
            </text>
          </svg>
        </div>
      </div>

      {/* 3 Mathematical Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {pillars.map((p, idx) => (
          <motion.button
            key={p.num}
            type="button"
            onClick={() => onJump(p.slideIndex)}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + idx * 0.08 }}
            whileHover={{ y: -4 }}
            className="slide-card rounded-2xl p-4 text-left space-y-2 cursor-pointer transition-shadow hover:border-sky-400"
          >
            <div className="flex items-center justify-between">
              <span className="math-pill px-2 py-0.5 rounded-md font-mono text-[11px] font-bold">
                PILLAR {p.num}
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-sky-500" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">{p.title}</h3>
            <div className="font-mono text-xs font-bold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-[#08121e] px-2.5 py-1 rounded-md inline-block">
              {p.formula}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{p.desc}</p>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

/* SLIDE 2: Scalar Fields — Continuous R vs Finite Z_p */
export function Slide02ScalarFields() {
  const [scaleK, setScaleK] = useState(1.5)
  const [n, setN] = useState(5)
  const [jump, setJump] = useState(3)

  const baseV = 2
  const scaled = Number((scaleK * baseV).toFixed(2))
  const mapX = (val) => 22 + ((val + 3) / 8) * 296

  const startVal = 1 % n
  const endVal = (startVal + jump) % n
  const cx = 100
  const cy = 72
  const r = 52
  const coords = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2
    return { val: i, x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }
  })

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      <div>
        <div className="math-pill inline-block px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold mb-1.5">
          CONCEPT 01 • SCALAR FIELDS (ℝ vs ℤₚ)
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
          Why Vector Spaces &amp; Cryptography Need Fields
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          A mathematical <b>Field</b> supports exact addition, subtraction, multiplication, and non-zero division.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 flex-1">
        {/* Continuous Field R */}
        <div className="slide-card rounded-2xl p-5 flex flex-col justify-between gap-3">
          <div>
            <span className="math-pill px-2.5 py-0.5 rounded text-[11px] font-bold">CONTINUOUS FIELD: ℝ</span>
            <h3 className="text-lg font-bold mt-2 text-slate-900 dark:text-white">Real Number Scaling (k · v)</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              In geometry, scalars from <b>ℝ</b> stretch or flip vectors smoothly—ideal for space, but infinite
              decimals introduce floating-point rounding.
            </p>
          </div>

          <svg viewBox="0 0 340 78" className="w-full rounded-xl bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-100 dark:border-[#1b324e]">
            <line x1={18} y1={46} x2={322} y2={46} stroke="#94A3B8" strokeWidth="1.5" />
            {[-3, -2, -1, 0, 1, 2, 3, 4, 5].map((t) => (
              <g key={t}>
                <line x1={mapX(t)} y1={41} x2={mapX(t)} y2={51} stroke="#94A3B8" strokeWidth="1.2" />
                <text x={mapX(t)} y={65} textAnchor="middle" className="font-mono text-[9px] fill-slate-500">
                  {t}
                </text>
              </g>
            ))}
            <line x1={mapX(0)} y1={34} x2={mapX(baseV)} y2={34} stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="3 3" />
            <motion.line
              animate={{ x1: mapX(0), x2: mapX(scaled) }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              y1={46}
              y2={46}
              stroke="#0EA5E9"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <motion.circle
              animate={{ cx: mapX(scaled) }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              cy={46}
              r={6}
              fill="#0284C7"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <motion.text
              animate={{ x: mapX(scaled) }}
              y={19}
              textAnchor="middle"
              className="font-mono text-[10px] font-bold fill-sky-600 dark:fill-sky-400"
            >
              {scaleK} × 2 = {scaled}
            </motion.text>
          </svg>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-500 mr-1">Choose scalar k:</span>
            {[-1, 0.5, 1, 1.5, 2].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setScaleK(k)}
                className={`px-2.5 py-1 rounded-md font-mono text-xs font-bold cursor-pointer ${
                  scaleK === k
                    ? 'bg-sky-600 text-white'
                    : 'bg-sky-50 dark:bg-[#08121e] text-slate-700 dark:text-slate-300 border border-sky-200 dark:border-[#1b324e]'
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        </div>

        {/* Finite Field Z_n */}
        <div className="slide-card rounded-2xl p-5 flex flex-col justify-between gap-3">
          <div>
            <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800">
              FINITE FIELD: ℤ{toSub(n)} = &#123;0 … {n - 1}&#125;
            </span>
            <h3 className="text-lg font-bold mt-2 text-slate-900 dark:text-white">Exact Modular Clock Wrap-Around</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              Every sum and product wraps cleanly modulo <i>n</i> with zero rounding error—essential for lossless
              cryptography.
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-xl bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-100 dark:border-[#1b324e] p-3">
            <svg width="200" height="144" viewBox="0 0 200 144" className="shrink-0">
              <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(14,165,233,0.3)" strokeWidth="1.5" strokeDasharray="4 4" />
              <motion.path
                key={`${n}-${jump}`}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35 }}
                d={`M ${coords[startVal].x} ${coords[startVal].y} Q ${cx} ${cy} ${coords[endVal].x} ${coords[endVal].y}`}
                fill="none"
                stroke="#059669"
                strokeWidth="2.5"
              />
              {coords.map((pt) => (
                <g key={pt.val}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={pt.val === endVal ? 11 : pt.val === startVal ? 10 : 8}
                    fill={pt.val === endVal ? '#059669' : pt.val === startVal ? '#0EA5E9' : '#FFFFFF'}
                    stroke={pt.val === endVal ? '#059669' : '#0284C7'}
                    strokeWidth="1.6"
                  />
                  <text
                    x={pt.x}
                    y={pt.y + 3.5}
                    textAnchor="middle"
                    className="font-mono text-[9.5px] font-bold"
                    fill={pt.val === endVal || pt.val === startVal ? '#FFFFFF' : '#0C2340'}
                  >
                    {pt.val}
                  </text>
                </g>
              ))}
            </svg>
            <div className="space-y-2 text-xs">
              <div className="font-mono font-bold text-emerald-600 dark:text-emerald-400 text-sm">
                ({startVal} + {jump}) mod {n} = {endVal}
              </div>
              <div className="text-slate-600 dark:text-slate-300">Modulus n = {n}:</div>
              <div className="flex flex-wrap gap-1">
                {[5, 6, 7, 11].map((modVal) => (
                  <button
                    key={modVal}
                    type="button"
                    onClick={() => setN(modVal)}
                    className={`px-2 py-0.5 rounded font-mono text-[11px] font-bold cursor-pointer ${
                      n === modVal ? 'bg-sky-600 text-white' : 'bg-white dark:bg-[#0e1c2f] border border-sky-200 dark:border-[#1b324e]'
                    }`}
                  >
                    ℤ{toSub(modVal)}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1 pt-1">
                {[1, 2, 3, 5, 7].map((j) => (
                  <button
                    key={j}
                    type="button"
                    onClick={() => setJump(j)}
                    className={`px-2 py-0.5 rounded font-mono text-[11px] font-bold cursor-pointer ${
                      jump === j ? 'bg-emerald-600 text-white' : 'bg-white dark:bg-[#0e1c2f] border border-sky-200 dark:border-[#1b324e]'
                    }`}
                  >
                    +{j}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* SLIDE 3: The 7 Field Axioms & Zero Divisors */
export function Slide03FieldAxioms() {
  const [n, setN] = useState(5)
  const [selectedEl, setSelectedEl] = useState(null)
  const ring = analyzeFiniteRing(n)

  const size = 230
  const cx = size / 2
  const cy = size / 2
  const r = 82
  const coords = ring.elements.map((val, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2
    return { val, x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }
  })

  const nonInvSet = new Set(ring.nonInvertible)
  const pairs = []
  const seen = new Set()
  ring.records.forEach((rec) => {
    if (rec.hasInverse && rec.inverse !== null) {
      const key = rec.element <= rec.inverse ? `${rec.element}-${rec.inverse}` : `${rec.inverse}-${rec.element}`
      if (!seen.has(key)) {
        seen.add(key)
        pairs.push([rec.element, rec.inverse])
      }
    }
  })

  const circ = 2 * Math.PI * 24
  const dashOffset = circ * (1 - ring.passedCount / 7)
  const selectedRec = selectedEl !== null && selectedEl < n ? ring.records[selectedEl] : null

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="math-pill inline-block px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold mb-1">
            CONCEPT 02 • THE 7 FIELD AXIOMS &amp; PRIMALITY THEOREM
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
            ℤₙ Is a Field Iff <i>n</i> Is Prime
          </h2>
        </div>
        <div className="flex items-center gap-1.5">
          {[
            { val: 5, label: 'ℤ₅ (Prime Field)' },
            { val: 6, label: 'ℤ₆ (Composite Ring)' },
            { val: 7, label: 'ℤ₇ (Prime Field)' },
            { val: 8, label: 'ℤ₈ (Composite Ring)' },
          ].map((preset) => (
            <button
              key={preset.val}
              type="button"
              onClick={() => {
                setN(preset.val)
                setSelectedEl(null)
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                n === preset.val
                  ? 'bg-sky-600 text-white'
                  : 'slide-card text-slate-700 dark:text-slate-200 hover:border-sky-400'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch flex-1">
        {/* Left: 7 Axioms + Donut */}
        <div className="lg:col-span-7 slide-card rounded-2xl p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-4 pb-2 border-b border-sky-100 dark:border-[#1b324e]">
            <div>
              <div className="text-xl font-extrabold text-slate-950 dark:text-white flex items-center gap-2">
                ℤ{toSub(n)} → {ring.isField ? 'MATHEMATICAL FIELD' : 'NOT A FIELD'}
                {ring.isField ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-600" />
                )}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                {ring.isField
                  ? `Every non-zero element in ℤ${toSub(n)} is coprime to ${n} and invertible.`
                  : `Zero divisors { ${ring.nonInvertible.join(', ')} } share factors > 1 with ${n} and fail inversion.`}
              </div>
            </div>
            <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
              <svg width="56" height="56" viewBox="0 0 56 56" className="-rotate-90">
                <circle cx="28" cy="28" r="24" fill="none" stroke="rgba(148,163,184,0.25)" strokeWidth="5.5" />
                <motion.circle
                  cx="28"
                  cy="28"
                  r="24"
                  fill="none"
                  stroke={ring.isField ? '#059669' : '#DC2626'}
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeDasharray={circ}
                  animate={{ strokeDashoffset: dashOffset }}
                  transition={{ duration: 0.4 }}
                />
              </svg>
              <span className="absolute font-mono text-[11px] font-bold">{ring.passedCount}/7</span>
            </div>
          </div>

          <div className="divide-y divide-sky-100 dark:divide-[#1b324e]">
            {ring.axioms.map((ax, i) => (
              <div key={ax.name} className="py-1.5 flex items-center justify-between text-xs sm:text-sm">
                <span className="font-medium text-slate-800 dark:text-slate-100">
                  {i + 1}. {ax.name}
                </span>
                <span
                  className={`px-2 py-0.5 rounded font-mono text-[11px] font-bold ${
                    ax.passed
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300'
                  }`}
                >
                  {ax.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Clickable Inverse Graph */}
        <div className="lg:col-span-5 slide-card rounded-2xl p-4 flex flex-col items-center justify-between">
          <div className="text-center">
            <div className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              INTERACTIVE INVERSE PAIRING RING
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Click any node to verify a · a⁻¹ ≡ 1 (mod {n})
            </div>
          </div>

          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(148,163,184,0.28)" strokeDasharray="4 4" />
            {pairs.map(([a, b]) => {
              const p1 = coords[a]
              const p2 = coords[b]
              if (a === b) {
                return <circle key={a} cx={p1.x} cy={p1.y} r={16} fill="none" stroke="#059669" strokeWidth="2" />
              }
              return (
                <path
                  key={`${a}-${b}`}
                  d={`M ${p1.x} ${p1.y} Q ${cx} ${cy} ${p2.x} ${p2.y}`}
                  fill="none"
                  stroke="#059669"
                  strokeWidth="2"
                />
              )
            })}
            {ring.nonInvertible.map((a) => (
              <line
                key={`zd-${a}`}
                x1={coords[a].x}
                y1={coords[a].y}
                x2={coords[0].x}
                y2={coords[0].y}
                stroke="#DC2626"
                strokeWidth="1.8"
                strokeDasharray="4 4"
              />
            ))}
            {coords.map((pt) => {
              const isZero = pt.val === 0
              const missing = nonInvSet.has(pt.val)
              const selected = selectedEl === pt.val
              return (
                <g key={pt.val} onClick={() => setSelectedEl(pt.val)} className="cursor-pointer">
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={12}
                    fill={isZero ? '#E0F2FE' : missing ? '#DC2626' : '#0EA5E9'}
                    stroke={selected ? '#F59E0B' : '#FFFFFF'}
                    strokeWidth={selected ? 2.8 : 1.8}
                  />
                  <text
                    x={pt.x}
                    y={pt.y + 4}
                    textAnchor="middle"
                    className="font-mono text-[10.5px] font-bold pointer-events-none"
                    fill={isZero ? '#0C2340' : '#FFFFFF'}
                  >
                    {pt.val}
                  </text>
                </g>
              )
            })}
          </svg>

          <div className="w-full rounded-lg bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-100 dark:border-[#1b324e] px-3 py-2 text-center font-mono text-xs">
            {selectedRec ? (
              selectedRec.element === 0 ? (
                '0 is the additive identity.'
              ) : selectedRec.hasInverse ? (
                <span className="text-emerald-700 dark:text-emerald-300 font-bold">
                  {selectedRec.element} × {selectedRec.inverse} = {selectedRec.element * selectedRec.inverse} ≡ 1 (mod {n})
                </span>
              ) : (
                <span className="text-red-600 dark:text-red-400 font-bold">
                  gcd({selectedRec.element}, {n}) = {selectedRec.gcdVal} → Zero divisor!
                </span>
              )
            ) : (
              <span className="text-slate-500">Green = Inverse pair • Red dashed = Zero divisor</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* SLIDE 4: Bijections & Cayley Matrix Latin-Square Patterns */
export function Slide04BijectionCayley() {
  const [n, setN] = useState(6)
  const [mult, setMult] = useState(2)
  const safeMult = Math.min(mult, n - 1)
  const ring = analyzeFiniteRing(n)
  const elements = ring.elements
  const outputs = elements.map((x) => (safeMult * x) % n)
  const hits = {}
  outputs.forEach((y) => {
    hits[y] = (hits[y] || 0) + 1
  })
  const isBijection = gcd(safeMult, n) === 1

  const w = 440
  const padX = 28
  const stepX = (w - padX * 2) / (n - 1)
  const posX = (idx) => padX + idx * stepX

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="math-pill inline-block px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold mb-1">
            CONCEPT 03 • BIJECTIONS &amp; CAYLEY MULTIPLICATION TABLES
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
            Why Composites Collide While Primes Permute Cleanly
          </h2>
        </div>
        <div className="flex items-center gap-1.5">
          {[5, 6, 7].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => {
                setN(val)
                setMult(val === 6 ? 2 : 3)
              }}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold cursor-pointer ${
                n === val ? 'bg-sky-600 text-white' : 'slide-card text-slate-700 dark:text-slate-200'
              }`}
            >
              ℤ{toSub(val)} ({val === 6 ? 'Composite' : 'Prime'})
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
        {/* Bipartite Bijection vs Collision */}
        <div className="lg:col-span-6 slide-card rounded-2xl p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-sky-600 dark:text-sky-400">
                MAP: x → ({safeMult} · x) mod {n}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300">
                {isBijection ? '1-to-1 permutation (reversible!)' : 'Collisions destroy information!'}
              </div>
            </div>
            <span
              className={`px-2 py-0.5 rounded font-mono text-[11px] font-bold ${
                isBijection
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300'
              }`}
            >
              {isBijection ? 'BIJECTION' : 'COLLISION'}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {elements.slice(1).map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setMult(a)}
                className={`px-2 py-0.5 rounded font-mono text-xs font-bold cursor-pointer border ${
                  safeMult === a
                    ? 'bg-sky-600 text-white border-sky-600'
                    : gcd(a, n) === 1
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-300'
                      : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-300'
                }`}
              >
                a={a}
              </button>
            ))}
          </div>

          <svg viewBox={`0 0 ${w} 150`} className="w-full rounded-xl bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-100 dark:border-[#1b324e]">
            {elements.map((x) => {
              const y = outputs[x]
              const col = hits[y] > 1
              return (
                <motion.path
                  key={`${n}-${safeMult}-${x}`}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.35, delay: x * 0.03 }}
                  d={`M ${posX(x)} 34 C ${posX(x)} 76, ${posX(y)} 76, ${posX(y)} 114`}
                  fill="none"
                  stroke={col ? '#DC2626' : '#0EA5E9'}
                  strokeWidth={2}
                />
              )
            })}
            {elements.map((v) => {
              const h = hits[v] || 0
              return (
                <g key={v}>
                  <circle cx={posX(v)} cy={30} r={11} fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="1.6" />
                  <text x={posX(v)} y={34} textAnchor="middle" className="font-mono text-[10px] font-bold fill-slate-900">
                    {v}
                  </text>
                  <circle cx={posX(v)} cy={118} r={11} fill={h === 0 ? '#E2E8F0' : h > 1 ? '#DC2626' : '#059669'} />
                  <text
                    x={posX(v)}
                    y={122}
                    textAnchor="middle"
                    className="font-mono text-[10px] font-bold"
                    fill={h === 0 ? '#64748B' : '#FFFFFF'}
                  >
                    {v}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        {/* Cayley Multiplication Matrix */}
        <div className="lg:col-span-6 slide-card rounded-2xl p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="text-xs font-bold text-sky-600 dark:text-sky-400">
              CAYLEY MULTIPLICATION TABLE (× mod {n})
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              Green <b className="font-mono">1</b> cells verify inverses. Red off-axis <b className="font-mono">0</b> cells prove zero divisors.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-sky-200 dark:border-[#1b324e]">
            <table className="w-full border-collapse font-mono text-xs text-center">
              <thead>
                <tr className="bg-sky-50 dark:bg-[#08121e] text-slate-700 dark:text-slate-200">
                  <th className="py-2 px-2 text-sky-600 font-bold">×</th>
                  {elements.map((j) => (
                    <th key={j} className="py-2 px-2">{j}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-sky-100 dark:divide-[#1b324e]">
                {ring.mulMatrix.map((row, i) => (
                  <tr key={i}>
                    <th className="py-2 px-2 bg-sky-50 dark:bg-[#08121e] text-slate-700 dark:text-slate-200">{i}</th>
                    {row.map((val, j) => {
                      const isOne = val === 1
                      const isZeroOff = val === 0 && i !== 0 && j !== 0
                      return (
                        <td
                          key={j}
                          className={`py-2 px-2 ${
                            isOne
                              ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 font-bold'
                              : isZeroOff
                                ? 'bg-red-100 dark:bg-red-950/70 text-red-700 dark:text-red-300 font-bold'
                                : 'text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {val}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

/* SLIDE 5: Extended Euclidean Algorithm & Bezout's Identity */
export function Slide05ExtendedEuclid() {
  const presets = [
    { a: 5, m: 29, label: 'a = 5, m = 29 (Valid Inverse)' },
    { a: 3, m: 26, label: 'a = 3, m = 26 (Valid Even When m=26!)' },
    { a: 6, m: 26, label: 'a = 6, m = 26 (Fails: gcd = 2)' },
    { a: 7, m: 11, label: 'a = 7, m = 11 (Valid Inverse)' },
  ]
  const [idx, setIdx] = useState(0)
  const { a, m } = presets[idx]
  const trace = extendedGcdTrace(a, m)

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="math-pill inline-block px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold mb-1">
            CONCEPT 04 • EXTENDED EUCLIDEAN ALGORITHM &amp; BÉZOUT&apos;S IDENTITY
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
            Computing Modular Inverses: <i>a·s + m·t = gcd(a, m)</i>
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {presets.map((p, i) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setIdx(i)}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold cursor-pointer ${
                idx === i ? 'bg-sky-600 text-white' : 'slide-card text-slate-700 dark:text-slate-200'
              }`}
            >
              ({p.a}, {p.m})
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
        <div className="lg:col-span-7 slide-card rounded-2xl p-5 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            DIVISION CASCADE FOR a = {a}, m = {m}
          </div>
          <div className="space-y-2">
            {trace.steps.map((st, sIdx) => (
              <motion.div
                key={`${a}-${m}-${sIdx}`}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: sIdx * 0.08 }}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-100 dark:border-[#1b324e] px-3.5 py-2 font-mono text-xs sm:text-sm"
              >
                <span className="font-bold text-slate-500">Step {sIdx + 1}:</span>
                <span className="text-slate-900 dark:text-slate-100">
                  {st.dividend} = <b>{st.quotient}</b> × {st.divisor} + <b className="text-sky-600 dark:text-sky-400">{st.remainder}</b>
                </span>
                <span className="text-[11px] text-slate-500">
                  s={st.sAfter}, t={st.tAfter}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 slide-card rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-sky-50 dark:bg-[#08121e] text-sky-700 dark:text-sky-300">
              {trace.gcd === 1 ? <KeyRound className="w-4 h-4 text-emerald-600" /> : <ShieldAlert className="w-4 h-4 text-red-600" />}
              gcd({a}, {m}) = {trace.gcd}
            </div>
            <h3 className="text-xl font-extrabold text-slate-950 dark:text-white">
              {trace.gcd === 1 ? `Inverse Found: a⁻¹ = ${trace.inverse}` : 'No Modular Inverse Exists'}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {trace.gcd === 1
                ? `Because gcd(${a}, ${m}) = 1, Bézout's identity yields a·s + m·t = 1, so ${a}⁻¹ ≡ ${trace.inverse} (mod ${m}).`
                : `Because gcd(${a}, ${m}) = ${trace.gcd} ≠ 1, no integer s can satisfy ${a}·s ≡ 1 (mod ${m}). Key a = ${a} is blocked for cryptography!`}
            </p>
          </div>

          <div className="rounded-xl p-4 bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-200 dark:border-[#1b324e] font-mono text-xs sm:text-sm space-y-1.5">
            <div className="text-slate-500 uppercase text-[10px] font-bold">BÉZOUT VERIFICATION</div>
            <div className="font-bold text-slate-900 dark:text-white">
              ({a})({trace.coeffA}) + ({m})({trace.coeffM}) = {a * trace.coeffA + m * trace.coeffM}
            </div>
            {trace.inverse !== null && (
              <div className="text-emerald-600 dark:text-emerald-400 font-bold">
                Check: {a} × {trace.inverse} = {a * trace.inverse} ≡ {(a * trace.inverse) % m} (mod {m})
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
