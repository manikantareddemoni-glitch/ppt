import { useState } from 'react'
import { motion } from 'framer-motion'
import { Award, CheckCircle2, Sparkles, Users, XCircle } from 'lucide-react'
import { analyzeFiniteRing, gcd, toSub } from '../math/fieldEngine'

const GROUP_MEMBERS = [
  'LOKESH',
  'SHISHIRA',
  'CHATHWIK SRI SAI',
  'MANIKANTA',
  'ANILKUMAR',
]

function SlideHeader({ tag, title, subtitle, slideNum }) {
  return (
    <div className="flex items-start justify-between gap-6 pb-3.5 border-b border-[#e6e2f0] shrink-0">
      <div>
        <div className="flex items-center gap-2.5 mb-1">
          <span className="ppt-pill px-2.5 py-0.5 rounded font-mono text-[11px] font-bold uppercase tracking-wider">
            {tag}
          </span>
          {subtitle && <span className="text-xs font-medium text-[#534f6b]">{subtitle}</span>}
        </div>
        <h2 className="text-[28px] font-extrabold tracking-tight text-[#1a1829] leading-tight">
          {title}
        </h2>
      </div>
      <div className="flex items-center gap-2 shrink-0 pt-1">
        <span className="font-mono text-xs font-bold text-[#6d28d9] bg-violet-50 border border-violet-200 px-2.5 py-1 rounded-md">
          SLIDE {String(slideNum).padStart(2, '0')} / 10
        </span>
      </div>
    </div>
  )
}

/* SLIDE 1: WELCOME COVER SLIDE WITH LG GROUP MEMBERS */
export function Slide01Welcome({ onNext }) {
  return (
    <div className="h-full w-full relative overflow-hidden bg-gradient-to-br from-[#17132b] via-[#1f193d] to-[#2d1b4e] text-white p-12 flex flex-col justify-between">
      {/* Subtle geometric background accents */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="absolute -right-28 -top-28 w-[460px] h-[460px] rounded-full border border-amber-400/15 pointer-events-none"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
        className="absolute -right-16 -top-16 w-[340px] h-[340px] rounded-full border border-violet-300/15 border-dashed pointer-events-none"
      />

      {/* Top Tag */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-amber-300 font-mono text-xs font-bold tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          WELCOME TO OUR MATHEMATICS PRESENTATION
        </div>
        <div className="font-mono text-xs text-violet-200/80">
          MODULE 1 • LINEAR ALGEBRA &amp; FINITE FIELDS
        </div>
      </div>

      {/* Main Title Center */}
      <div className="relative z-10 grid grid-cols-12 gap-8 items-center my-auto">
        <div className="col-span-8 space-y-4">
          <div className="text-amber-400 font-mono text-sm font-bold tracking-widest uppercase">
            PROJECT PRESENTATION
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight leading-[1.12]">
            FIELDLAB:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-rose-300">
              Mathematics Behind Security &amp; Intelligence
            </span>
          </h1>
          <p className="text-base text-violet-100/85 leading-relaxed max-w-2xl">
            Visualizing how <b>Finite Fields (ℤₚ)</b>, <b>Modular Cryptography</b>, and{' '}
            <b>Vector Spaces &amp; Dot Products (ℝⁿ)</b> power modern encryption and Artificial Intelligence.
          </p>
        </div>

        {/* Animated Emblem */}
        <div className="col-span-4 flex items-center justify-center">
          <div className="rounded-2xl bg-white/5 border border-white/15 p-5 backdrop-blur-xs">
            <svg viewBox="0 0 220 200" className="w-56 h-48">
              <motion.circle
                cx={110}
                cy={100}
                r={74}
                fill="none"
                stroke="rgba(251,191,36,0.35)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                style={{ originX: '110px', originY: '100px' }}
              />
              {[0, 1, 2, 3, 4].map((v) => {
                const a = (v / 5) * Math.PI * 2 - Math.PI / 2
                const x = 110 + 54 * Math.cos(a)
                const y = 100 + 54 * Math.sin(a)
                return (
                  <g key={v}>
                    <motion.circle
                      cx={x}
                      cy={y}
                      r={13}
                      fill={v === 0 ? '#F59E0B' : '#7C3AED'}
                      stroke="#FFFFFF"
                      strokeWidth="1.6"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: v * 0.08, type: 'spring' }}
                    />
                    <text x={x} y={y + 4} textAnchor="middle" className="font-mono text-[11px] font-bold fill-white">
                      {v}
                    </text>
                  </g>
                )
              })}
              <text x={110} y={104} textAnchor="middle" className="font-mono text-xs font-extrabold fill-amber-300">
                ℤ₅ • ℝⁿ
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* LG Group Members Strip */}
      <div className="relative z-10 rounded-2xl bg-white/8 border border-white/15 px-6 py-4 flex items-center justify-between gap-6">
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center text-amber-300">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-300">
              PRESENTED BY
            </div>
            <div className="text-sm font-extrabold text-white">LG GROUP MEMBERS</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 flex-1 justify-end">
          {GROUP_MEMBERS.map((member, i) => (
            <motion.div
              key={member}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 + i * 0.06 }}
              className="px-3.5 py-2 rounded-xl bg-white/12 border border-white/20 text-xs font-extrabold tracking-wide text-white"
            >
              {member}
            </motion.div>
          ))}
        </div>

        <button
          type="button"
          onClick={onNext}
          className="shrink-0 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#17132b] text-xs font-extrabold cursor-pointer transition-colors"
        >
          Start Deck →
        </button>
      </div>
    </div>
  )
}

/* SLIDE 2: PROJECT OVERVIEW & 3 MATHEMATICAL PILLARS */
export function Slide02ProjectOverview() {
  const pillars = [
    {
      num: '01',
      title: 'Finite Field Theory (ℤₚ)',
      eq: 'a · a⁻¹ ≡ 1 (mod p)',
      points: [
        'Scalar Field foundations: continuous ℝ vs. modular ℤₚ',
        'Verification of all 7 Mathematical Field Axioms',
        'Zero-divisor detection & Cayley Latin-Square tables',
      ],
      color: 'text-[#6d28d9]',
      badgeBg: 'bg-violet-50 border-violet-200 text-[#6d28d9]',
    },
    {
      num: '02',
      title: 'Modular Cryptography',
      eq: 'E(x) = (ax + b) mod m',
      points: [
        'Extended Euclidean Algorithm & Bézout’s Identity',
        'Affine Cipher bijections with lossless inverse decryption',
        'Euler totient keyspace φ(m)·m & bridge to AES GF(2⁸)',
      ],
      color: 'text-[#ea580c]',
      badgeBg: 'bg-orange-50 border-orange-200 text-[#c2410c]',
    },
    {
      num: '03',
      title: 'Vector Algebra & AI Math',
      eq: 'cos θ = (A · B) / (‖A‖‖B‖)',
      points: [
        'Scalars vs. 2D/3D Vectors & negative scalar direction flips',
        'Euclidean L₂ Norm & Zero-Vector safe unit normalization',
        'Orthogonality (90°) & Cosine Similarity for AI embeddings',
      ],
      color: 'text-[#059669]',
      badgeBg: 'bg-emerald-50 border-emerald-200 text-[#047857]',
    },
  ]

  return (
    <div className="h-full w-full bg-[#faf9f6] p-10 flex flex-col justify-between gap-5">
      <SlideHeader
        tag="PROJECT INTRODUCTION"
        title="What FieldLab Solves & Mathematical Pillars"
        subtitle="Transforming abstract algebra & geometry into visual, step-by-step proofs"
        slideNum={2}
      />

      <div className="ppt-card rounded-2xl px-6 py-4 flex items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="text-xs font-bold uppercase tracking-wider text-[#ea580c]">PROJECT OBJECTIVE</div>
          <p className="text-sm text-[#1a1829] leading-relaxed">
            Pure mathematics often feels abstract on paper. <b>FieldLab</b> bridges theory and intuition by animating
            how primality creates invertible fields, how modular inverses unlock secret messages, and how dot products
            measure similarity in geometry and AI.
          </p>
        </div>
        <div className="shrink-0 flex items-center gap-2 font-mono text-xs font-bold bg-[#faf9f6] border border-[#e6e2f0] px-4 py-2.5 rounded-xl">
          <Award className="w-4 h-4 text-[#6d28d9]" />
          8 Core Concepts Visualized
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5 flex-1">
        {pillars.map((p, idx) => (
          <motion.div
            key={p.num}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            className="ppt-card rounded-2xl p-5 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className={`px-2.5 py-0.5 rounded-md border font-mono text-xs font-bold ${p.badgeBg}`}>
                  PILLAR {p.num}
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-[#1a1829]">{p.title}</h3>
              <div className={`font-mono text-xs font-bold bg-[#faf9f6] border border-[#e6e2f0] px-3 py-1.5 rounded-lg ${p.color}`}>
                {p.eq}
              </div>
              <ul className="space-y-2 pt-1 text-xs text-[#534f6b] leading-relaxed">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#6d28d9] shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-3 border-t border-[#e6e2f0] font-mono text-[11px] font-bold text-[#534f6b]">
              Interactive Visual Verification Included
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/* SLIDE 3: SCALAR FIELDS (R vs Z_p) */
export function Slide03ScalarFields() {
  const [scaleK, setScaleK] = useState(1.5)
  const [n, setN] = useState(5)
  const [jump, setJump] = useState(3)

  const baseV = 2
  const scaled = Number((scaleK * baseV).toFixed(2))
  const mapX = (val) => 22 + ((val + 3) / 8) * 316

  const startVal = 1 % n
  const endVal = (startVal + jump) % n
  const cx = 105
  const cy = 82
  const r = 56
  const coords = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2
    return { val: i, x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }
  })

  return (
    <div className="h-full w-full bg-[#faf9f6] p-10 flex flex-col justify-between gap-5">
      <SlideHeader
        tag="CONCEPT 01 • SCALAR FIELDS"
        title="Why Vector Spaces & Security Rely on Fields (ℝ vs. ℤₚ)"
        subtitle="Comparing infinite continuous scaling against exact modular wrap-around"
        slideNum={3}
      />

      <div className="grid grid-cols-2 gap-6 flex-1">
        {/* Continuous Field R */}
        <div className="ppt-card rounded-2xl p-6 flex flex-col justify-between gap-3">
          <div>
            <span className="ppt-pill px-2.5 py-0.5 rounded text-[11px] font-bold">CONTINUOUS FIELD: ℝ</span>
            <h3 className="text-xl font-extrabold mt-2 text-[#1a1829]">Real Number Scaling (k · v)</h3>
            <p className="text-sm text-[#534f6b] mt-1 leading-relaxed">
              Vectors scale smoothly by multipliers <i>k ∈ ℝ</i>, but digital storage suffers floating-point rounding.
            </p>
          </div>

          <svg viewBox="0 0 360 88" className="w-full rounded-xl bg-[#faf9f6] border border-[#e6e2f0]">
            <line x1={18} y1={52} x2={342} y2={52} stroke="#CBD5E1" strokeWidth="1.5" />
            {[-3, -2, -1, 0, 1, 2, 3, 4, 5].map((t) => (
              <g key={t}>
                <line x1={mapX(t)} y1={46} x2={mapX(t)} y2={58} stroke="#94A3B8" strokeWidth="1.3" />
                <text x={mapX(t)} y={74} textAnchor="middle" className="font-mono text-[10px] fill-slate-500">
                  {t}
                </text>
              </g>
            ))}
            <line x1={mapX(0)} y1={38} x2={mapX(baseV)} y2={38} stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="4 3" />
            <motion.line
              animate={{ x1: mapX(0), x2: mapX(scaled) }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              y1={52}
              y2={52}
              stroke="#6d28d9"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <motion.circle
              animate={{ cx: mapX(scaled) }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              cy={52}
              r={6.5}
              fill="#ea580c"
              stroke="#FFFFFF"
              strokeWidth="1.8"
            />
            <motion.text
              animate={{ x: mapX(scaled) }}
              y={22}
              textAnchor="middle"
              className="font-mono text-[11px] font-bold fill-[#6d28d9]"
            >
              {scaleK} × 2 = {scaled}
            </motion.text>
          </svg>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#534f6b]">Test k:</span>
            {[-1, 0.5, 1, 1.5, 2].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setScaleK(k)}
                className={`px-3 py-1 rounded-lg font-mono text-xs font-bold cursor-pointer ${
                  scaleK === k ? 'bg-[#6d28d9] text-white' : 'bg-[#faf9f6] border border-[#e6e2f0] text-[#1a1829]'
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        </div>

        {/* Finite Field Z_n */}
        <div className="ppt-card rounded-2xl p-6 flex flex-col justify-between gap-3">
          <div>
            <span className="ppt-pill-warm px-2.5 py-0.5 rounded text-[11px] font-bold">
              FINITE FIELD: ℤ{toSub(n)} = &#123;0 … {n - 1}&#125;
            </span>
            <h3 className="text-xl font-extrabold mt-2 text-[#1a1829]">Exact Modular Clock Wrap-Around</h3>
            <p className="text-sm text-[#534f6b] mt-1 leading-relaxed">
              Integers stay bounded modulo <i>n</i> with zero rounding error—critical for lossless encryption.
            </p>
          </div>

          <div className="flex items-center gap-5 rounded-xl bg-[#faf9f6] border border-[#e6e2f0] p-3">
            <svg width="210" height="164" viewBox="0 0 210 164" className="shrink-0">
              <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(109,40,217,0.22)" strokeWidth="1.6" strokeDasharray="4 4" />
              <motion.path
                key={`${n}-${jump}`}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35 }}
                d={`M ${coords[startVal].x} ${coords[startVal].y} Q ${cx} ${cy} ${coords[endVal].x} ${coords[endVal].y}`}
                fill="none"
                stroke="#059669"
                strokeWidth="2.8"
              />
              {coords.map((pt) => (
                <g key={pt.val}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={pt.val === endVal ? 12 : pt.val === startVal ? 11 : 8.5}
                    fill={pt.val === endVal ? '#059669' : pt.val === startVal ? '#6d28d9' : '#FFFFFF'}
                    stroke={pt.val === endVal ? '#059669' : '#6d28d9'}
                    strokeWidth="1.8"
                  />
                  <text
                    x={pt.x}
                    y={pt.y + 4}
                    textAnchor="middle"
                    className="font-mono text-[10px] font-bold"
                    fill={pt.val === endVal || pt.val === startVal ? '#FFFFFF' : '#1a1829'}
                  >
                    {pt.val}
                  </text>
                </g>
              ))}
            </svg>
            <div className="space-y-2.5 text-xs">
              <div className="font-mono font-extrabold text-[#059669] text-base">
                ({startVal} + {jump}) mod {n} = {endVal}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[5, 6, 7, 11].map((mv) => (
                  <button
                    key={mv}
                    type="button"
                    onClick={() => setN(mv)}
                    className={`px-2.5 py-1 rounded font-mono text-xs font-bold cursor-pointer ${
                      n === mv ? 'bg-[#6d28d9] text-white' : 'bg-white border border-[#e6e2f0]'
                    }`}
                  >
                    ℤ{toSub(mv)}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[1, 2, 3, 5, 7].map((j) => (
                  <button
                    key={j}
                    type="button"
                    onClick={() => setJump(j)}
                    className={`px-2.5 py-1 rounded font-mono text-xs font-bold cursor-pointer ${
                      jump === j ? 'bg-[#ea580c] text-white' : 'bg-white border border-[#e6e2f0]'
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

/* SLIDE 4: THE 7 FIELD AXIOMS & ZERO DIVISORS */
export function Slide04FieldAxioms() {
  const [n, setN] = useState(5)
  const [selectedEl, setSelectedEl] = useState(null)
  const ring = analyzeFiniteRing(n)

  const size = 250
  const cx = size / 2
  const cy = size / 2
  const r = 90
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
    <div className="h-full w-full bg-[#faf9f6] p-10 flex flex-col justify-between gap-4">
      <div className="flex items-end justify-between gap-4 pb-3 border-b border-[#e6e2f0]">
        <div>
          <span className="ppt-pill px-2.5 py-0.5 rounded font-mono text-[11px] font-bold">
            CONCEPT 02 • THE 7 FIELD AXIOMS &amp; PRIMALITY RULE
          </span>
          <h2 className="text-[28px] font-extrabold text-[#1a1829] mt-1">
            Theorem: ℤₙ Forms a Field Iff <i>n</i> Is Prime
          </h2>
        </div>
        <div className="flex gap-1.5">
          {[
            { val: 5, label: 'ℤ₅ (Prime)' },
            { val: 6, label: 'ℤ₆ (Composite)' },
            { val: 7, label: 'ℤ₇ (Prime)' },
            { val: 8, label: 'ℤ₈ (Composite)' },
          ].map((p) => (
            <button
              key={p.val}
              type="button"
              onClick={() => {
                setN(p.val)
                setSelectedEl(null)
              }}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold cursor-pointer ${
                n === p.val ? 'bg-[#6d28d9] text-white' : 'ppt-card text-[#1a1829]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-5 flex-1 items-stretch">
        <div className="col-span-7 ppt-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#e6e2f0]">
            <div>
              <div className="text-xl font-extrabold flex items-center gap-2 text-[#1a1829]">
                ℤ{toSub(n)} → {ring.isField ? 'MATHEMATICAL FIELD' : 'NOT A FIELD'}
                {ring.isField ? (
                  <CheckCircle2 className="w-5 h-5 text-[#059669]" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-600" />
                )}
              </div>
              <div className="text-xs text-[#534f6b] mt-0.5">
                {ring.isField
                  ? `All non-zero elements in ℤ${toSub(n)} have unique inverses.`
                  : `Zero divisors { ${ring.nonInvertible.join(', ')} } fail division in ℤ${toSub(n)}.`}
              </div>
            </div>

            <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
              <svg width="56" height="56" viewBox="0 0 56 56" className="-rotate-90">
                <circle cx="28" cy="28" r="24" fill="none" stroke="#E5E7EB" strokeWidth="5.5" />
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
                />
              </svg>
              <span className="absolute font-mono text-[11px] font-bold">{ring.passedCount}/7</span>
            </div>
          </div>

          <div className="divide-y divide-[#e6e2f0] my-auto">
            {ring.axioms.map((ax, i) => (
              <div key={ax.name} className="py-2 flex items-center justify-between text-sm">
                <span className="font-semibold text-[#1a1829]">
                  {i + 1}. {ax.name}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded font-mono text-[11px] font-bold ${
                    ax.passed ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                  }`}
                >
                  {ax.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-5 ppt-card rounded-2xl p-5 flex flex-col items-center justify-between">
          <div className="text-center">
            <div className="text-xs font-bold uppercase tracking-wider text-[#6d28d9]">
              INTERACTIVE INVERSE RING
            </div>
            <div className="text-xs text-[#534f6b]">Click a node to inspect its inverse equation</div>
          </div>

          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="#CBD5E1" strokeDasharray="4 4" />
            {pairs.map(([a, b]) => {
              const p1 = coords[a]
              const p2 = coords[b]
              if (a === b) return <circle key={a} cx={p1.x} cy={p1.y} r={17} fill="none" stroke="#059669" strokeWidth="2.2" />
              return (
                <path
                  key={`${a}-${b}`}
                  d={`M ${p1.x} ${p1.y} Q ${cx} ${cy} ${p2.x} ${p2.y}`}
                  fill="none"
                  stroke="#059669"
                  strokeWidth="2.2"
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
                strokeWidth="2"
                strokeDasharray="4 4"
              />
            ))}
            {coords.map((pt) => {
              const isZero = pt.val === 0
              const missing = nonInvSet.has(pt.val)
              const sel = selectedEl === pt.val
              return (
                <g key={pt.val} onClick={() => setSelectedEl(pt.val)} className="cursor-pointer">
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={13}
                    fill={isZero ? '#EDE9FE' : missing ? '#DC2626' : '#6d28d9'}
                    stroke={sel ? '#ea580c' : '#FFFFFF'}
                    strokeWidth={sel ? 3 : 2}
                  />
                  <text
                    x={pt.x}
                    y={pt.y + 4}
                    textAnchor="middle"
                    className="font-mono text-[11px] font-bold pointer-events-none"
                    fill={isZero ? '#1a1829' : '#FFFFFF'}
                  >
                    {pt.val}
                  </text>
                </g>
              )
            })}
          </svg>

          <div className="w-full rounded-xl bg-[#faf9f6] border border-[#e6e2f0] px-3 py-2 text-center font-mono text-xs">
            {selectedRec ? (
              selectedRec.element === 0 ? (
                '0 = additive identity'
              ) : selectedRec.hasInverse ? (
                <span className="text-[#059669] font-bold">
                  {selectedRec.element} × {selectedRec.inverse} = {selectedRec.element * selectedRec.inverse} ≡ 1 (mod {n})
                </span>
              ) : (
                <span className="text-red-600 font-bold">
                  gcd({selectedRec.element}, {n}) = {selectedRec.gcdVal} → Zero divisor!
                </span>
              )
            ) : (
              <span className="text-[#534f6b]">Green arcs = inverses • Red lines = zero divisors</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* SLIDE 5: BIJECTIONS & CAYLEY TABLES */
export function Slide05BijectionCayley() {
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
    <div className="h-full w-full bg-[#faf9f6] p-10 flex flex-col justify-between gap-4">
      <div className="flex items-end justify-between gap-4 pb-3 border-b border-[#e6e2f0]">
        <div>
          <span className="ppt-pill px-2.5 py-0.5 rounded font-mono text-[11px] font-bold">
            CONCEPT 03 • BIJECTIONS &amp; CAYLEY MULTIPLICATION MATRICES
          </span>
          <h2 className="text-[28px] font-extrabold text-[#1a1829] mt-1">
            Latin-Square Permutations vs. Residue Collisions
          </h2>
        </div>
        <div className="flex gap-1.5">
          {[5, 6, 7].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => {
                setN(val)
                setMult(val === 6 ? 2 : 3)
              }}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold cursor-pointer ${
                n === val ? 'bg-[#6d28d9] text-white' : 'ppt-card text-[#1a1829]'
              }`}
            >
              ℤ{toSub(val)} ({val === 6 ? 'Composite' : 'Prime'})
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-5 flex-1 items-stretch">
        <div className="col-span-6 ppt-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-mono text-xs font-bold text-[#6d28d9]">
                MULTIPLICATION MAP: x → ({safeMult} · x) mod {n}
              </div>
              <div className="text-xs text-[#534f6b] mt-0.5">
                {isBijection ? 'Every output appears once (reversible!)' : 'Collisions block inverse decryption!'}
              </div>
            </div>
            <span
              className={`px-2.5 py-1 rounded font-mono text-[11px] font-bold ${
                isBijection ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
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
                className={`px-2.5 py-1 rounded font-mono text-xs font-bold cursor-pointer border ${
                  safeMult === a
                    ? 'bg-[#6d28d9] text-white border-[#6d28d9]'
                    : gcd(a, n) === 1
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-red-50 text-red-700 border-red-200'
                }`}
              >
                a={a}
              </button>
            ))}
          </div>

          <svg viewBox={`0 0 ${w} 164`} className="w-full rounded-xl bg-[#faf9f6] border border-[#e6e2f0]">
            {elements.map((x) => {
              const y = outputs[x]
              const col = hits[y] > 1
              return (
                <motion.path
                  key={`${n}-${safeMult}-${x}`}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.35, delay: x * 0.03 }}
                  d={`M ${posX(x)} 36 C ${posX(x)} 82, ${posX(y)} 82, ${posX(y)} 124`}
                  fill="none"
                  stroke={col ? '#DC2626' : '#6d28d9'}
                  strokeWidth={2.2}
                />
              )
            })}
            {elements.map((v) => {
              const h = hits[v] || 0
              return (
                <g key={v}>
                  <circle cx={posX(v)} cy={32} r={12} fill="#FFFFFF" stroke="#6d28d9" strokeWidth="1.8" />
                  <text x={posX(v)} y={36} textAnchor="middle" className="font-mono text-[10.5px] font-bold fill-[#1a1829]">
                    {v}
                  </text>
                  <circle cx={posX(v)} cy={128} r={12} fill={h === 0 ? '#E2E8F0' : h > 1 ? '#DC2626' : '#059669'} />
                  <text x={posX(v)} y={132} textAnchor="middle" className="font-mono text-[10.5px] font-bold" fill={h === 0 ? '#64748B' : '#FFFFFF'}>
                    {v}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        <div className="col-span-6 ppt-card rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="font-mono text-xs font-bold text-[#ea580c]">
              CAYLEY MULTIPLICATION TABLE (× mod {n})
            </div>
            <p className="text-xs text-[#534f6b] mt-0.5">
              Green <b className="font-mono">1</b> cells highlight inverse pairs. Red off-axis <b className="font-mono">0</b> cells prove zero divisors.
            </p>
          </div>

          <div className="rounded-xl border border-[#e6e2f0] overflow-hidden my-auto">
            <table className="w-full border-collapse font-mono text-xs text-center">
              <thead>
                <tr className="bg-[#f3f0fa] text-[#1a1829]">
                  <th className="py-2.5 px-2 text-[#6d28d9] font-extrabold">×</th>
                  {elements.map((j) => (
                    <th key={j} className="py-2.5 px-2 font-bold">{j}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6e2f0]">
                {ring.mulMatrix.map((row, i) => (
                  <tr key={i}>
                    <th className="py-2 px-2 bg-[#f3f0fa] text-[#1a1829] font-bold">{i}</th>
                    {row.map((val, j) => {
                      const isOne = val === 1
                      const isZeroOff = val === 0 && i !== 0 && j !== 0
                      return (
                        <td
                          key={j}
                          className={`py-2 px-2 ${
                            isOne
                              ? 'bg-emerald-100 text-emerald-800 font-extrabold'
                              : isZeroOff
                                ? 'bg-red-100 text-red-700 font-extrabold'
                                : 'text-[#534f6b]'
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
