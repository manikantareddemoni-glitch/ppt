import { useState } from 'react'
import { motion } from 'framer-motion'
import { KeyRound, Lock, RotateCcw, ShieldAlert, ShieldCheck, Sparkles, Unlock, Users } from 'lucide-react'
import { ALPHABET_26, ALPHABET_29, extendedGcdTrace, runAffineTrace } from '../math/fieldEngine'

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

/* SLIDE 6: EXTENDED EUCLIDEAN ALGORITHM & BEZOUT'S IDENTITY */
export function Slide06ExtendedEuclid() {
  const presets = [
    { a: 5, m: 29, label: '(5, 29) Valid' },
    { a: 3, m: 26, label: '(3, 26) Valid' },
    { a: 6, m: 26, label: '(6, 26) Fails' },
    { a: 7, m: 11, label: '(7, 11) Valid' },
  ]
  const [idx, setIdx] = useState(0)
  const { a, m } = presets[idx]
  const trace = extendedGcdTrace(a, m)

  return (
    <div className="h-full w-full bg-[#faf9f6] p-10 flex flex-col justify-between gap-4">
      <div className="flex items-end justify-between gap-4 pb-3 border-b border-[#e6e2f0]">
        <div>
          <span className="ppt-pill px-2.5 py-0.5 rounded font-mono text-[11px] font-bold">
            CONCEPT 04 • EXTENDED EUCLIDEAN ALGORITHM &amp; BÉZOUT&apos;S IDENTITY
          </span>
          <h2 className="text-[28px] font-extrabold text-[#1a1829] mt-1">
            Solving Modular Inverses: <i>a·s + m·t = gcd(a, m)</i>
          </h2>
        </div>
        <div className="flex gap-1.5">
          {presets.map((p, i) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setIdx(i)}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold cursor-pointer ${
                idx === i ? 'bg-[#6d28d9] text-white' : 'ppt-card text-[#1a1829]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-5 flex-1">
        <div className="col-span-7 ppt-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="text-xs font-bold uppercase tracking-wider text-[#6d28d9]">
            EUCLIDEAN DIVISION CASCADE FOR a = {a}, m = {m}
          </div>
          <div className="space-y-2.5 my-auto">
            {trace.steps.map((st, sIdx) => (
              <motion.div
                key={`${a}-${m}-${sIdx}`}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: sIdx * 0.08 }}
                className="flex items-center justify-between rounded-xl bg-[#faf9f6] border border-[#e6e2f0] px-4 py-2.5 font-mono text-sm"
              >
                <span className="font-bold text-[#534f6b]">Step {sIdx + 1}:</span>
                <span className="text-[#1a1829]">
                  {st.dividend} = <b>{st.quotient}</b> × {st.divisor} + <b className="text-[#ea580c]">{st.remainder}</b>
                </span>
                <span className="text-xs text-[#534f6b]">s={st.sAfter}, t={st.tAfter}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="col-span-5 ppt-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold px-3 py-1.5 rounded-lg bg-[#faf9f6] border border-[#e6e2f0]">
              {trace.gcd === 1 ? <KeyRound className="w-4 h-4 text-[#059669]" /> : <ShieldAlert className="w-4 h-4 text-red-600" />}
              gcd({a}, {m}) = {trace.gcd}
            </div>
            <h3 className="text-2xl font-extrabold text-[#1a1829]">
              {trace.gcd === 1 ? `Inverse Found: a⁻¹ = ${trace.inverse}` : 'Inverse Does Not Exist'}
            </h3>
            <p className="text-sm text-[#534f6b] leading-relaxed">
              {trace.gcd === 1
                ? `Because gcd(${a}, ${m}) = 1, Bézout’s coefficients solve ${a}·(${trace.coeffA}) + ${m}·(${trace.coeffM}) = 1, proving ${a}⁻¹ ≡ ${trace.inverse} (mod ${m}).`
                : `Because gcd(${a}, ${m}) = ${trace.gcd} > 1, multiplication mod ${m} collides and cannot be reversed.`}
            </p>
          </div>

          <div className="rounded-xl p-4 bg-[#faf9f6] border border-[#e6e2f0] font-mono text-xs space-y-1.5">
            <div className="text-[#6d28d9] font-bold">BÉZOUT PROOF CHECK</div>
            <div className="text-sm font-bold text-[#1a1829]">
              ({a})({trace.coeffA}) + ({m})({trace.coeffM}) = {a * trace.coeffA + m * trace.coeffM}
            </div>
            {trace.inverse !== null && (
              <div className="text-[#059669] font-bold">
                Verify: {a} × {trace.inverse} = {a * trace.inverse} ≡ {(a * trace.inverse) % m} (mod {m})
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* SLIDE 7: AFFINE CIPHER & GF(2^8) */
export function Slide07AffineCipher() {
  const [mode26, setMode26] = useState(false)
  const [a, setA] = useState(5)
  const [b] = useState(8)
  const [word, setWord] = useState('MATH')

  const alphabet = mode26 ? ALPHABET_26 : ALPHABET_29
  const res = runAffineTrace(word, a, b, alphabet)

  return (
    <div className="h-full w-full bg-[#faf9f6] p-10 flex flex-col justify-between gap-4">
      <div className="flex items-end justify-between gap-4 pb-3 border-b border-[#e6e2f0]">
        <div>
          <span className="ppt-pill px-2.5 py-0.5 rounded font-mono text-[11px] font-bold">
            CONCEPT 05 • AFFINE CIPHER CRYPTOGRAPHY &amp; GF(2⁸)
          </span>
          <h2 className="text-[28px] font-extrabold text-[#1a1829] mt-1">
            Modular Bijections Encrypting &amp; Decrypting Text
          </h2>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode26(false)}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold cursor-pointer ${
              !mode26 ? 'bg-[#6d28d9] text-white' : 'ppt-card text-[#1a1829]'
            }`}
          >
            ℤ₂₉ Prime (29)
          </button>
          <button
            type="button"
            onClick={() => setMode26(true)}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold cursor-pointer ${
              mode26 ? 'bg-[#6d28d9] text-white' : 'ppt-card text-[#1a1829]'
            }`}
          >
            ℤ₂₆ Ring (26)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-5 flex-1">
        <div className="col-span-5 ppt-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="rounded-xl bg-[#faf9f6] border border-[#e6e2f0] p-3.5 font-mono text-xs space-y-1.5">
              <div className="text-[#6d28d9] font-bold">CIPHER LAWS</div>
              <div>Encrypt: E(x) = (a·x + b) mod m</div>
              <div>Decrypt: D(y) = a⁻¹·(y − b) mod m</div>
              <div className="text-[#059669] font-bold pt-1">
                Keyspace φ(m)·m = {mode26 ? '12 × 26 = 312' : '28 × 29 = 812'} keys
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-bold text-[#534f6b]">Test Word &amp; Key Multiplier a:</div>
              <div className="flex gap-1.5">
                {['MATH', 'FIELD', 'CRYPTO'].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWord(w)}
                    className={`px-2.5 py-1 rounded font-mono text-xs font-bold cursor-pointer ${
                      word === w ? 'bg-[#6d28d9] text-white' : 'bg-[#faf9f6] border border-[#e6e2f0]'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[1, 3, 5, 7, 11, 2].map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setA(k)}
                    className={`px-2.5 py-1 rounded font-mono text-xs font-bold cursor-pointer ${
                      a === k ? 'bg-[#ea580c] text-white' : 'bg-[#faf9f6] border border-[#e6e2f0]'
                    }`}
                  >
                    a={k}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl p-3.5 bg-violet-50 border border-violet-200 text-xs text-[#1a1829]">
            <b>Bridge to AES-128:</b> AES extends finite-field modular inverses into <b>GF(2⁸)</b> byte polynomials
            for SubBytes &amp; MixColumns diffusion.
          </div>
        </div>

        <div className="col-span-7 ppt-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-xs font-bold">
            <span className="inline-flex items-center gap-1.5">
              {res.valid ? <Lock className="w-4 h-4 text-[#059669]" /> : <Unlock className="w-4 h-4 text-red-600" />}
              gcd({a}, {res.m}) = {res.gcdVal} • {res.inverse !== null ? `a⁻¹ = ${res.inverse}` : 'BLOCKED KEY'}
            </span>
            <span className="text-sm text-[#6d28d9]">
              {word} → {res.ciphertext}
            </span>
          </div>

          <div className="space-y-2 my-auto">
            {res.rows.map((row, idx) => (
              <motion.div
                key={`${word}-${a}-${mode26}-${idx}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="grid grid-cols-12 items-center rounded-xl bg-[#faf9f6] border border-[#e6e2f0] px-3.5 py-2 font-mono text-xs"
              >
                <span className="col-span-2 font-extrabold text-[#6d28d9]">&apos;{row.ch}&apos; ({row.x})</span>
                <span className="col-span-6 text-[#534f6b]">
                  ({a}×{row.x} + {b}) mod {res.m} = <b className="text-[#1a1829]">{row.y}</b>
                </span>
                <span className="col-span-2 font-extrabold text-[#ea580c]">→ &apos;{row.cipherChar}&apos;</span>
                <span className="col-span-2 text-right font-bold text-[#059669]">D: &apos;{row.recoveredChar}&apos;</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* SLIDE 8: VECTORS, EUCLIDEAN NORM & UNIT CIRCLE SAFETY */
export function Slide08VectorsAndNorm() {
  const [k, setK] = useState(1.5)
  const presets = [
    { label: '[3, 4]', v: [3, 4] },
    { label: '[6, 8]', v: [6, 8] },
    { label: '[-4, 3]', v: [-4, 3] },
    { label: '[0, 0] Zero Guard', v: [0, 0] },
  ]
  const [vIdx, setVIdx] = useState(0)
  const v = presets[vIdx].v
  const mag = Math.hypot(v[0], v[1])
  const isZero = mag === 0
  const u = isZero ? [0, 0] : [Number((v[0] / mag).toFixed(3)), Number((v[1] / mag).toFixed(3))]

  const ox = 150
  const oy = 115
  const s = 14
  const rUnit = 42
  const vx = ox + v[0] * s
  const vy = oy - v[1] * s
  const kx = ox + v[0] * k * (s * 0.7)
  const ky = oy - v[1] * k * (s * 0.7)
  const ux = ox + u[0] * rUnit
  const uy = oy - u[1] * rUnit

  return (
    <div className="h-full w-full bg-[#faf9f6] p-10 flex flex-col justify-between gap-4">
      <SlideHeader
        tag="CONCEPT 06 • VECTORS, EUCLIDEAN NORM & ZERO-VECTOR GUARD"
        title="Magnitude, Negative Scalar Flips & Unit Normalization"
        subtitle="Computing ‖v‖ = √(v₁² + v₂²) and unit direction û = v / ‖v‖ safely"
        slideNum={8}
      />

      <div className="grid grid-cols-12 gap-5 flex-1">
        <div className="col-span-6 ppt-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="rounded-xl bg-[#faf9f6] border border-[#e6e2f0] p-4 font-mono text-xs space-y-1.5">
              <div>Vector: v = [{v[0]}, {v[1]}] • Scalar k = {k}</div>
              <div>Euclidean Norm: ‖v‖ = √({v[0]}² + {v[1]}²) = <b>{mag.toFixed(2)}</b></div>
              <div>
                Unit Vector: û = v / ‖v‖ ={' '}
                <b className={isZero ? 'text-red-600' : 'text-[#059669]'}>
                  {isZero ? 'UNDEFINED (Guarded!)' : `[${u[0]}, ${u[1]}]`}
                </b>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-bold text-[#534f6b]">Test Vector &amp; Scalar Multiplier k:</div>
              <div className="flex flex-wrap gap-1.5">
                {presets.map((p, i) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setVIdx(i)}
                    className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold cursor-pointer ${
                      vIdx === i ? 'bg-[#6d28d9] text-white' : 'bg-[#faf9f6] border border-[#e6e2f0]'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[-1, 0.5, 1, 1.5].map((kv) => (
                  <button
                    key={kv}
                    type="button"
                    onClick={() => setK(kv)}
                    className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold cursor-pointer ${
                      k === kv ? 'bg-[#ea580c] text-white' : 'bg-[#faf9f6] border border-[#e6e2f0]'
                    }`}
                  >
                    k={kv}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            className={`rounded-xl p-3 border text-xs font-semibold flex items-center gap-2 ${
              isZero ? 'bg-red-50 border-red-200 text-red-700' : 'bg-emerald-50 border-emerald-200 text-emerald-700'
            }`}
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            {isZero
              ? 'Zero-Vector Guard: ‖0‖ = 0 trapped explicitly before division!'
              : 'Negative k flips direction 180°; û projects cleanly onto Unit Circle r = 1.'}
          </div>
        </div>

        <div className="col-span-6 ppt-card rounded-2xl p-5 flex items-center justify-center">
          <svg viewBox="0 0 300 230" className="w-full h-full max-h-[290px] rounded-xl bg-[#faf9f6] border border-[#e6e2f0]">
            <line x1={20} y1={oy} x2={280} y2={oy} stroke="#CBD5E1" />
            <line x1={ox} y1={15} x2={ox} y2={215} stroke="#CBD5E1" />
            <circle cx={ox} cy={oy} r={rUnit} fill="rgba(5,150,105,0.07)" stroke="#059669" strokeWidth="1.8" strokeDasharray="4 4" />
            <text x={ox + rUnit + 4} y={oy - 4} className="font-mono text-[9.5px] font-bold fill-[#059669]">r = 1</text>

            {!isZero ? (
              <>
                <motion.line animate={{ x2: kx, y2: ky }} x1={ox} y1={oy} stroke="#ea580c" strokeWidth="2.5" strokeDasharray="5 3" />
                <motion.line animate={{ x2: vx, y2: vy }} x1={ox} y1={oy} stroke="#6d28d9" strokeWidth="3" strokeLinecap="round" />
                <motion.circle animate={{ cx: vx, cy: vy }} r={5} fill="#6d28d9" />
                <motion.line animate={{ x2: ux, y2: uy }} x1={ox} y1={oy} stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />
                <motion.circle animate={{ cx: ux, cy: uy }} r={5.5} fill="#059669" stroke="#FFFFFF" strokeWidth="1.5" />
                <motion.text animate={{ x: vx + 6, y: vy - 4 }} className="font-mono text-[10px] font-bold fill-[#6d28d9]">
                  v=[{v[0]},{v[1]}]
                </motion.text>
                <motion.text animate={{ x: kx + 6, y: ky + 12 }} className="font-mono text-[10px] font-bold fill-[#ea580c]">
                  k·v
                </motion.text>
              </>
            ) : (
              <motion.circle cx={ox} cy={oy} r={10} fill="#DC2626" animate={{ scale: [1, 1.25, 1] }} transition={{ repeat: Infinity, duration: 1.4 }} />
            )}
          </svg>
        </div>
      </div>
    </div>
  )
}

/* SLIDE 9: DOT PRODUCT, COSINE SIMILARITY & REAL-WORLD IMPACT */
export function Slide09DotCosineImpact() {
  const [angleDeg, setAngleDeg] = useState(45)
  const rad = (angleDeg * Math.PI) / 180
  const cosVal = Math.cos(rad)
  const cx = 135
  const cy = 128
  const len = 76
  const ax = cx + len
  const ay = cy
  const bx = cx + len * Math.cos(rad)
  const by = cy - len * Math.sin(rad)

  return (
    <div className="h-full w-full bg-[#faf9f6] p-10 flex flex-col justify-between gap-4">
      <SlideHeader
        tag="CONCEPT 07 • DOT PRODUCT, COSINE SIMILARITY & REAL-WORLD APPLICATIONS"
        title="How Inner Products Measure AI Meaning & Geometry"
        subtitle="A · B = ‖A‖‖B‖ cos θ powering orthogonality, 3D graphics, cryptography & LLMs"
        slideNum={9}
      />

      <div className="grid grid-cols-12 gap-5 flex-1">
        <div className="col-span-6 ppt-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="rounded-xl bg-[#faf9f6] border border-[#e6e2f0] p-3.5 font-mono text-xs space-y-1">
            <div>Dot Product: A · B = ∑ aᵢbᵢ = ‖A‖‖B‖ cos θ</div>
            <div className="text-[#6d28d9] font-bold">Cosine Similarity: cos θ = (A · B) / (‖A‖‖B‖) ∈ [-1, +1]</div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between font-mono text-xs font-bold">
              <span>Angle θ = {angleDeg}°</span>
              <span className="text-[#ea580c]">cos({angleDeg}°) = {cosVal.toFixed(3)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={180}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="w-full accent-[#6d28d9] cursor-pointer"
            />
            <div className="flex gap-1.5">
              {[0, 45, 90, 135, 180].map((ang) => (
                <button
                  key={ang}
                  type="button"
                  onClick={() => setAngleDeg(ang)}
                  className={`px-2.5 py-1 rounded font-mono text-xs font-bold cursor-pointer ${
                    angleDeg === ang ? 'bg-[#6d28d9] text-white' : 'bg-[#faf9f6] border border-[#e6e2f0]'
                  }`}
                >
                  {ang}°
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-[11px] font-semibold">
            <div className="p-2.5 rounded-xl bg-violet-50 border border-violet-200 text-[#5b21b6]">
              <b>Security:</b> AES GF(2⁸), RSA &amp; ECC keys
            </div>
            <div className="p-2.5 rounded-xl bg-orange-50 border border-orange-200 text-[#c2410c]">
              <b>3D Graphics:</b> Surface light angle N · L
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[#047857]">
              <b>AI / LLMs:</b> Semantic embedding match
            </div>
          </div>
        </div>

        <div className="col-span-6 ppt-card rounded-2xl p-5 flex items-center justify-center">
          <svg viewBox="0 0 280 215" className="w-full h-full max-h-[280px] rounded-xl bg-[#faf9f6] border border-[#e6e2f0]">
            <line x1={25} y1={cy} x2={255} y2={cy} stroke="#CBD5E1" />
            <line x1={cx} y1={20} x2={cx} y2={195} stroke="#CBD5E1" />
            <line x1={bx} y1={by} x2={bx} y2={cy} stroke="#ea580c" strokeWidth="1.8" strokeDasharray="4 4" />
            <line x1={cx} y1={cy} x2={ax} y2={ay} stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx={ax} cy={ay} r={5} fill="#059669" />
            <text x={ax + 8} y={ay + 4} className="font-mono text-[10px] font-bold fill-[#059669]">A</text>
            <line x1={cx} y1={cy} x2={bx} y2={by} stroke="#6d28d9" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx={bx} cy={by} r={5} fill="#6d28d9" />
            <text x={bx - 8} y={by - 10} className="font-mono text-[10px] font-bold fill-[#6d28d9]">B</text>
            <text x={cx} y={180} textAnchor="middle" className="font-mono text-[11px] font-bold fill-[#ea580c]">
              {angleDeg === 90 ? '90° Orthogonal (Dot = 0)' : `Projection cos θ = ${cosVal.toFixed(2)}`}
            </text>
          </svg>
        </div>
      </div>
    </div>
  )
}

/* SLIDE 10: THANK YOU & Q&A CLOSING SLIDE */
export function Slide10ThankYou({ onRestart }) {
  return (
    <div className="h-full w-full relative overflow-hidden bg-gradient-to-br from-[#17132b] via-[#1f193d] to-[#2d1b4e] text-white p-12 flex flex-col justify-between">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="absolute -left-24 -bottom-24 w-[420px] h-[420px] rounded-full border border-amber-400/15 pointer-events-none"
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 font-mono text-xs font-bold text-amber-300">
          <Sparkles className="w-3.5 h-3.5" />
          SLIDE 10 / 10 • PRESENTATION COMPLETE
        </span>
        <span className="font-mono text-xs text-violet-200/80">QUESTIONS &amp; LIVE VIVA DISCUSSION</span>
      </div>

      <div className="relative z-10 text-center max-w-3xl mx-auto space-y-5 my-auto">
        <motion.h1
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35 }}
          className="text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-rose-300"
        >
          THANK YOU!
        </motion.h1>
        <p className="text-lg text-violet-100/90 leading-relaxed">
          Thank you for exploring <b>FieldLab</b>—from Finite Field Axioms &amp; Extended Euclidean Inverses to Affine
          Cryptography, Zero-Safe Unit Vectors, and AI Cosine Similarity.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-2 font-mono text-xs">
          <span className="px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-amber-200">
            ℤₚ Field iff p Prime
          </span>
          <span className="px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-emerald-300">
            Key Valid iff gcd(a, m) = 1
          </span>
          <span className="px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-violet-200">
            cos θ = (A · B) / (‖A‖‖B‖)
          </span>
        </div>
      </div>

      <div className="relative z-10 rounded-2xl bg-white/8 border border-white/15 px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-xs font-bold text-amber-300 shrink-0">
          <Users className="w-4 h-4" />
          <span>LG GROUP:</span>
        </div>
        <div className="flex flex-wrap items-center gap-2 flex-1 justify-center">
          {GROUP_MEMBERS.map((m) => (
            <span key={m} className="px-3 py-1 rounded-lg bg-white/10 border border-white/15 text-xs font-bold text-white">
              {m}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#17132b] text-xs font-extrabold cursor-pointer transition-colors shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Back to Slide 1
        </button>
      </div>
    </div>
  )
}
