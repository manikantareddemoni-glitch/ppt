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
      <span className="font-mono text-xs font-bold text-[#6d28d9] bg-violet-50 border border-violet-200 px-2.5 py-1 rounded-md shrink-0 mt-1">
        SLIDE {String(slideNum).padStart(2, '0')} / 10
      </span>
    </div>
  )
}

/* SLIDE 1: WELCOME COVER SLIDE */
export function Slide01Welcome({ onNext }) {
  return (
    <div className="h-full w-full relative overflow-hidden bg-gradient-to-br from-[#17132b] via-[#1f193d] to-[#2d1b4e] text-white p-12 flex flex-col justify-between">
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

      <div className="relative z-10 flex items-center justify-between">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-amber-300 font-mono text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          WELCOME TO OUR PROJECT PRESENTATION
        </div>
        <div className="font-mono text-xs text-violet-200/80">
          MODULE 1 • EASY VISUAL MATH LAB
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-12 gap-8 items-center my-auto">
        <div className="col-span-8 space-y-4">
          <div className="text-amber-400 font-mono text-sm font-bold tracking-widest uppercase">
            FIELDLAB PROJECT
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight leading-[1.15]">
            Easy Visual Math for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-rose-300">
              Security &amp; AI
            </span>
          </h1>
          <p className="text-lg text-violet-100/85 leading-relaxed max-w-2xl">
            We turn tricky math formulas into simple pictures and live animations—showing how secret codes work and how
            arrows power smart AI.
          </p>
        </div>

        <div className="col-span-4 flex items-center justify-center">
          <div className="rounded-2xl bg-white/5 border border-white/15 p-5">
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
              transition={{ delay: 0.1 + i * 0.06 }}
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
          Start →
        </button>
      </div>
    </div>
  )
}

/* SLIDE 2: WHAT OUR PROJECT DOES (ULTRA-SIMPLE VISUAL OVERVIEW) */
export function Slide02ProjectOverview() {
  const pillars = [
    {
      num: 'PART 01',
      title: 'Clock Math',
      tagline: 'Numbers wrap around like a clock.',
      points: ['Prime numbers divide cleanly', 'No decimals, no rounding errors'],
      badgeBg: 'bg-violet-50 border-violet-200 text-[#6d28d9]',
      visual: (
        <svg viewBox="0 0 180 86" className="w-full h-24 rounded-xl bg-[#faf9f6] border border-[#e6e2f0]">
          <circle cx={90} cy={43} r={30} fill="none" stroke="rgba(109,40,217,0.22)" strokeWidth="2" strokeDasharray="4 3" />
          {[0, 1, 2, 3, 4].map((v) => {
            const a = (v / 5) * Math.PI * 2 - Math.PI / 2
            const x = 90 + 30 * Math.cos(a)
            const y = 43 + 30 * Math.sin(a)
            return (
              <g key={v}>
                <circle cx={x} cy={y} r={8} fill={v === 2 ? '#059669' : '#6d28d9'} />
                <text x={x} y={y + 3} textAnchor="middle" className="font-mono text-[9px] font-bold fill-white">
                  {v}
                </text>
              </g>
            )
          })}
          <motion.path
            d="M 90 13 Q 120 43 108 67"
            fill="none"
            stroke="#ea580c"
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1 }}
          />
        </svg>
      ),
    },
    {
      num: 'PART 02',
      title: 'Secret Codes',
      tagline: 'Lock a word and unlock it back.',
      points: ['Scramble letters with a secret key', 'Used inside real bank security'],
      badgeBg: 'bg-orange-50 border-orange-200 text-[#c2410c]',
      visual: (
        <svg viewBox="0 0 180 86" className="w-full h-24 rounded-xl bg-[#faf9f6] border border-[#e6e2f0]">
          <rect x={16} y={24} width={44} height={38} rx={8} fill="#FFFFFF" stroke="#6d28d9" strokeWidth="2" />
          <text x={38} y={47} textAnchor="middle" className="font-mono text-xs font-extrabold fill-[#1a1829]">HI</text>
          <motion.line
            x1={66}
            y1={43}
            x2={112}
            y2={43}
            stroke="#ea580c"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, repeat: Infinity, repeatDelay: 1 }}
          />
          <text x={89} y={34} textAnchor="middle" className="font-mono text-[9px] font-bold fill-[#ea580c]">KEY</text>
          <rect x={118} y={24} width={46} height={38} rx={8} fill="#ea580c" />
          <text x={141} y={47} textAnchor="middle" className="font-mono text-xs font-extrabold fill-white">X7</text>
        </svg>
      ),
    },
    {
      num: 'PART 03',
      title: 'Arrows & AI',
      tagline: 'Compare things using arrow angles.',
      points: ['Every arrow has size and direction', 'Closer angle means better AI match'],
      badgeBg: 'bg-emerald-50 border-emerald-200 text-[#047857]',
      visual: (
        <svg viewBox="0 0 180 86" className="w-full h-24 rounded-xl bg-[#faf9f6] border border-[#e6e2f0]">
          <line x1={38} y1={68} x2={145} y2={68} stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1={38} y1={68} x2={38} y2={16} stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1={38} y1={68} x2={132} y2={68} stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />
          <motion.line
            x1={38}
            y1={68}
            x2={118}
            y2={24}
            stroke="#6d28d9"
            strokeWidth="3.5"
            strokeLinecap="round"
            animate={{ y2: [24, 34, 24] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
          <text x={126} y={28} className="font-mono text-[9.5px] font-bold fill-[#6d28d9]">A</text>
          <text x={138} y={66} className="font-mono text-[9.5px] font-bold fill-[#059669]">B</text>
        </svg>
      ),
    },
  ]

  return (
    <div className="h-full w-full bg-[#faf9f6] p-10 flex flex-col justify-between gap-6">
      <SlideHeader
        tag="ABOUT OUR PROJECT"
        title="What FieldLab Shows in 3 Easy Parts"
        subtitle="Simple math explained with moving pictures"
        slideNum={2}
      />

      <div className="ppt-card rounded-2xl px-6 py-4 flex items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="text-xs font-bold uppercase tracking-wider text-[#ea580c]">SIMPLE GOAL</div>
          <p className="text-lg font-bold text-[#1a1829]">
            We use moving pictures to show how numbers lock data and how arrows help AI think.
          </p>
        </div>
        <div className="shrink-0 flex items-center gap-2 font-mono text-xs font-bold bg-[#faf9f6] border border-[#e6e2f0] px-4 py-2.5 rounded-xl">
          <Award className="w-4 h-4 text-[#6d28d9]" />
          3 Main Ideas
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 flex-1">
        {pillars.map((p, idx) => (
          <motion.div
            key={p.num}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            className="ppt-card rounded-2xl p-6 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <span className={`inline-block px-2.5 py-0.5 rounded-md border font-mono text-xs font-bold ${p.badgeBg}`}>
                {p.num}
              </span>
              <h3 className="text-2xl font-extrabold text-[#1a1829]">{p.title}</h3>
              <p className="text-sm font-semibold text-[#534f6b]">{p.tagline}</p>
            </div>

            {p.visual}

            <ul className="space-y-2 text-sm font-medium text-[#1a1829]">
              {p.points.map((pt) => (
                <li key={pt} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#6d28d9] shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/* SLIDE 3: NORMAL NUMBERS vs CLOCK NUMBERS */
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
        tag="MATH IDEA 01 • TWO NUMBER WORLDS"
        title="Normal Numbers (ℝ) vs. Clock Numbers (ℤₚ)"
        subtitle="Why computers prefer clock numbers for security"
        slideNum={3}
      />

      <div className="grid grid-cols-2 gap-6 flex-1">
        <div className="ppt-card rounded-2xl p-6 flex flex-col justify-between gap-3">
          <div>
            <span className="ppt-pill px-2.5 py-0.5 rounded text-[11px] font-bold">1. NORMAL NUMBERS (ℝ)</span>
            <h3 className="text-xl font-extrabold mt-2 text-[#1a1829]">Stretch or Shrink Smoothly (k × v)</h3>
            <p className="text-sm text-[#534f6b] mt-1 leading-relaxed">
              Great for shapes and sizes, because decimals work. Bad for secret codes, because decimals cause tiny
              rounding errors.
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
            <span className="text-xs font-bold text-[#534f6b]">Pick k:</span>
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

        <div className="ppt-card rounded-2xl p-6 flex flex-col justify-between gap-3">
          <div>
            <span className="ppt-pill-warm px-2.5 py-0.5 rounded text-[11px] font-bold">
              2. CLOCK NUMBERS (ℤ{toSub(n)}: 0 to {n - 1})
            </span>
            <h3 className="text-xl font-extrabold mt-2 text-[#1a1829]">Numbers Wrap Around Like a Clock</h3>
            <p className="text-sm text-[#534f6b] mt-1 leading-relaxed">
              Every answer stays inside <b>0 to {n - 1}</b> with zero decimals. Exact math every single time!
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
              <div className="text-[#534f6b] font-semibold">Clock Size (n):</div>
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
                    {mv}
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

/* SLIDE 4: THE 7 SIMPLE FIELD RULES */
const SIMPLE_RULES = [
  'Adding two numbers stays inside the clock',
  '0 + any number = same number (0 identity)',
  'Order does not matter (a + b = b + a)',
  'Multiplying stays inside the clock',
  '1 × any number = same number (1 identity)',
  'Brackets open cleanly: a × (b + c)',
  'Every non-zero number has a reverse pair (for division)',
]

export function Slide04FieldAxioms() {
  const [n, setN] = useState(5)
  const [selectedEl, setSelectedEl] = useState(null)
  const ring = analyzeFiniteRing(n)

  const size = 246
  const cx = size / 2
  const cy = size / 2
  const r = 88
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
            MATH IDEA 02 • THE 7 RULES OF A FIELD
          </span>
          <h2 className="text-[28px] font-extrabold text-[#1a1829] mt-1">
            All 7 Rules Pass ONLY When <i>n</i> Is a Prime Number
          </h2>
        </div>
        <div className="flex gap-1.5">
          {[
            { val: 5, label: '5 (Prime)' },
            { val: 6, label: '6 (Not Prime)' },
            { val: 7, label: '7 (Prime)' },
            { val: 8, label: '8 (Not Prime)' },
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
                Clock ℤ{toSub(n)} → {ring.isField ? 'VALID FIELD (7/7)' : 'FAILS RULE #7 (6/7)'}
                {ring.isField ? (
                  <CheckCircle2 className="w-5 h-5 text-[#059669]" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-600" />
                )}
              </div>
              <div className="text-xs text-[#534f6b] mt-0.5">
                {ring.isField
                  ? `Every non-zero number in ℤ${toSub(n)} can divide cleanly!`
                  : `Numbers { ${ring.nonInvertible.join(', ')} } share factors with ${n} and cannot divide!`}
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
            {SIMPLE_RULES.map((ruleText, i) => {
              const passed = ring.axioms[i].passed
              return (
                <div key={ruleText} className="py-2 flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#1a1829]">
                    {i + 1}. {ruleText}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded font-mono text-[11px] font-bold ${
                      passed ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {passed ? 'PASS' : 'FAIL'}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="col-span-5 ppt-card rounded-2xl p-5 flex flex-col items-center justify-between">
          <div className="text-center">
            <div className="text-xs font-bold uppercase tracking-wider text-[#6d28d9]">
              REVERSE PAIRS MAP
            </div>
            <div className="text-xs text-[#534f6b]">Click any circle to see its reverse partner</div>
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
                '0 stays 0 when added.'
              ) : selectedRec.hasInverse ? (
                <span className="text-[#059669] font-bold">
                  {selectedRec.element} × {selectedRec.inverse} = {selectedRec.element * selectedRec.inverse} ≡ 1 (mod {n})
                </span>
              ) : (
                <span className="text-red-600 font-bold">
                  {selectedRec.element} has NO reverse pair!
                </span>
              )
            ) : (
              <span className="text-[#534f6b]">Green = Good pair • Red = Cannot divide</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* SLIDE 5: CLEAN SHUFFLING vs REPEATED ANSWERS */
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
  const isClean = gcd(safeMult, n) === 1

  const w = 440
  const padX = 28
  const stepX = (w - padX * 2) / (n - 1)
  const posX = (idx) => padX + idx * stepX

  return (
    <div className="h-full w-full bg-[#faf9f6] p-10 flex flex-col justify-between gap-4">
      <div className="flex items-end justify-between gap-4 pb-3 border-b border-[#e6e2f0]">
        <div>
          <span className="ppt-pill px-2.5 py-0.5 rounded font-mono text-[11px] font-bold">
            MATH IDEA 03 • 1-TO-1 SHUFFLING &amp; MULTIPLICATION TABLES
          </span>
          <h2 className="text-[28px] font-extrabold text-[#1a1829] mt-1">
            Why Prime Numbers Never Repeat Answers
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
              n={val} ({val === 6 ? 'Not Prime' : 'Prime'})
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-5 flex-1 items-stretch">
        <div className="col-span-6 ppt-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-mono text-xs font-bold text-[#6d28d9]">
                TEST RULE: x → ({safeMult} × x) mod {n}
              </div>
              <div className="text-xs text-[#534f6b] mt-0.5">
                {isClean ? 'Every input gets its own unique output!' : 'Repeated outputs! Information gets lost.'}
              </div>
            </div>
            <span
              className={`px-2.5 py-1 rounded font-mono text-[11px] font-bold ${
                isClean ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
              }`}
            >
              {isClean ? 'UNIQUE (GOOD)' : 'REPEATED (BAD)'}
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
              MULTIPLICATION TABLE (× mod {n})
            </div>
            <p className="text-xs text-[#534f6b] mt-0.5">
              Green <b className="font-mono">1</b> = Reverse pair found. Red <b className="font-mono">0</b> = Broken!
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
