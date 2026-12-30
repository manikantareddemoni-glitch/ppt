import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Globe, Lock, ShieldCheck, Unlock } from 'lucide-react'
import { ALPHABET_26, ALPHABET_29, runAffineTrace } from '../math/fieldEngine'

/* SLIDE 6: Affine Cipher Cryptography & GF(2^8) */
export function Slide06AffineCipher() {
  const [mode26, setMode26] = useState(false)
  const [a, setA] = useState(5)
  const [b, setB] = useState(8)
  const [word, setWord] = useState('MATH')

  const alphabet = mode26 ? ALPHABET_26 : ALPHABET_29
  const res = runAffineTrace(word, a, b, alphabet)
  const validKeys = mode26 ? [1, 3, 5, 7, 9, 11, 2] : [1, 3, 5, 7, 11, 15]

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="math-pill inline-block px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold mb-1">
            CONCEPT 05 • AFFINE CIPHER CRYPTOGRAPHY &amp; GF(2⁸)
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
            Modular Bijections Securing Secret Messages
          </h2>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode26(false)}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold cursor-pointer ${
              !mode26 ? 'bg-sky-600 text-white' : 'slide-card text-slate-700 dark:text-slate-200'
            }`}
          >
            ℤ₂₉ Prime (29 symbols)
          </button>
          <button
            type="button"
            onClick={() => setMode26(true)}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold cursor-pointer ${
              mode26 ? 'bg-sky-600 text-white' : 'slide-card text-slate-700 dark:text-slate-200'
            }`}
          >
            ℤ₂₆ Ring (26 symbols)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1">
        <div className="lg:col-span-5 slide-card rounded-2xl p-5 flex flex-col justify-between gap-3">
          <div className="space-y-2.5">
            <div className="rounded-xl bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-100 dark:border-[#1b324e] p-3 font-mono text-xs space-y-1">
              <div className="text-sky-600 dark:text-sky-400 font-bold">ENCRYPTION &amp; DECRYPTION</div>
              <div>Encrypt: E(x) = (a·x + b) mod m</div>
              <div>Decrypt: D(y) = a⁻¹·(y − b) mod m</div>
              <div className="text-emerald-600 dark:text-emerald-400 font-bold pt-1">
                Keyspace = φ(m) · m = {mode26 ? '12 × 26 = 312' : '28 × 29 = 812'} keys
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-[11px] font-bold uppercase text-slate-500">Test Word &amp; Multiplier a</div>
              <div className="flex flex-wrap gap-1.5">
                {['MATH', 'FIELD', 'CRYPTO'].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWord(w)}
                    className={`px-2.5 py-1 rounded font-mono text-xs font-bold cursor-pointer ${
                      word === w ? 'bg-sky-600 text-white' : 'bg-sky-50 dark:bg-[#08121e] border border-sky-200 dark:border-[#1b324e]'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {validKeys.map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setA(k)}
                    className={`px-2.5 py-1 rounded font-mono text-xs font-bold cursor-pointer ${
                      a === k ? 'bg-emerald-600 text-white' : 'bg-sky-50 dark:bg-[#08121e] border border-sky-200 dark:border-[#1b324e]'
                    }`}
                  >
                    a={k}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl p-3 border border-sky-200 dark:border-[#1b324e] bg-sky-50/70 dark:bg-sky-950/30 text-xs">
            <b>Bridge to AES-128:</b> Modern AES swaps ℤₚ for <b>GF(2⁸)</b> (256-byte finite field) inside SubBytes &amp;
            MixColumns—using exact modular inverses without rounding!
          </div>
        </div>

        <div className="lg:col-span-7 slide-card rounded-2xl p-5 flex flex-col justify-between gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs font-bold">
              {res.valid ? <Lock className="w-4 h-4 text-emerald-600" /> : <Unlock className="w-4 h-4 text-red-600" />}
              m = {res.m}, b = {b}, gcd({a}, {res.m}) = {res.gcdVal}
              {res.inverse !== null ? ` • a⁻¹ = ${res.inverse}` : ' • NOT INVERTIBLE'}
            </div>
            <span className="font-mono text-sm font-extrabold text-sky-600 dark:text-sky-400">
              {word} → {res.ciphertext}
            </span>
          </div>

          <div className="space-y-2">
            {res.rows.map((row, idx) => (
              <motion.div
                key={`${word}-${a}-${mode26}-${idx}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06 }}
                className="grid grid-cols-12 items-center gap-2 rounded-xl bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-100 dark:border-[#1b324e] px-3 py-2 font-mono text-xs"
              >
                <span className="col-span-2 font-extrabold text-sky-600 dark:text-sky-400">
                  &apos;{row.ch}&apos; ({row.x})
                </span>
                <span className="col-span-6 text-slate-600 dark:text-slate-300">
                  ({a}×{row.x} + {b}) mod {res.m} = <b>{row.y}</b>
                </span>
                <span className="col-span-2 font-extrabold text-emerald-600 dark:text-emerald-400">
                  → &apos;{row.cipherChar}&apos;
                </span>
                <span className="col-span-2 text-right font-bold text-slate-500">
                  D: &apos;{row.recoveredChar}&apos;
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* SLIDE 7: Scalars vs Vectors in R^2 and R^3 */
export function Slide07VectorsParallelogram() {
  const [k, setK] = useState(1.5)
  const A = [3, 2]
  const B = [1, 2.5]
  const sum = [A[0] + B[0], A[1] + B[1]]
  const scaled = [Number((k * A[0]).toFixed(2)), Number((k * A[1]).toFixed(2))]

  const ox = 150
  const oy = 145
  const s = 26
  const pt = ([x, y]) => [ox + x * s, oy - y * s]
  const [ax, ay] = pt(A)
  const [bx, by] = pt(B)
  const [sx, sy] = pt(sum)
  const [kx, ky] = pt(scaled)

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="math-pill inline-block px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold mb-1">
            CONCEPT 06 • SCALARS VS. VECTORS (ℝ² / ℝ³)
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
            Magnitude, Direction, Vector Addition &amp; Negative Scaling
          </h2>
        </div>
        <div className="flex items-center gap-1.5">
          {[-1.5, -0.5, 0.5, 1, 1.5].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setK(val)}
              className={`px-2.5 py-1.5 rounded-lg font-mono text-xs font-bold cursor-pointer ${
                k === val ? 'bg-sky-600 text-white' : 'slide-card text-slate-700 dark:text-slate-200'
              }`}
            >
              k = {val}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
        <div className="lg:col-span-5 slide-card rounded-2xl p-5 flex flex-col justify-between gap-3">
          <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <div className="rounded-xl bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-100 dark:border-[#1b324e] p-3.5 space-y-1.5">
              <div className="text-xs font-bold text-sky-600 dark:text-sky-400">SCALAR vs VECTOR</div>
              <p className="text-xs leading-relaxed">
                A <b>Scalar</b> (<i>k</i>) carries magnitude only; multiplying <i>k · A</i> scales length by |<i>k</i>| and
                <b> flips direction 180°</b> whenever <i>k &lt; 0</i>.
              </p>
            </div>
            <div className="rounded-xl bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-100 dark:border-[#1b324e] p-3.5 space-y-1 font-mono text-xs">
              <div className="text-emerald-600 font-bold">A = [{A[0]}, {A[1]}]</div>
              <div className="text-sky-600 font-bold">B = [{B[0]}, {B[1]}]</div>
              <div className="text-amber-600 font-bold">A + B = [{sum[0]}, {sum[1]}]</div>
              <div className="text-purple-600 dark:text-purple-400 font-bold">
                {k} · A = [{scaled[0]}, {scaled[1]}]
              </div>
            </div>
          </div>
          <div className="text-xs text-slate-500">
            Notice in the live geometry canvas: selecting negative <b>k</b> reverses vector <b>k · A</b> into the
            opposite quadrant cleanly.
          </div>
        </div>

        <div className="lg:col-span-7 slide-card rounded-2xl p-4 flex items-center justify-center">
          <svg viewBox="0 0 340 230" className="w-full h-full max-h-[270px] rounded-xl bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-100 dark:border-[#1b324e]">
            {/* Grid */}
            <line x1={20} y1={oy} x2={320} y2={oy} stroke="rgba(148,163,184,0.35)" strokeWidth="1.2" />
            <line x1={ox} y1={18} x2={ox} y2={215} stroke="rgba(148,163,184,0.35)" strokeWidth="1.2" />

            {/* Parallelogram guide */}
            <line x1={ax} y1={ay} x2={sx} y2={sy} stroke="rgba(245,158,11,0.45)" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1={bx} y1={by} x2={sx} y2={sy} stroke="rgba(245,158,11,0.45)" strokeWidth="1.5" strokeDasharray="4 4" />

            {/* A + B */}
            <line x1={ox} y1={oy} x2={sx} y2={sy} stroke="#D97706" strokeWidth="2.4" strokeDasharray="5 3" />
            <circle cx={sx} cy={sy} r={4.5} fill="#D97706" />
            <text x={sx + 8} y={sy} className="font-mono text-[10px] font-bold fill-amber-600">A+B</text>

            {/* Vector B */}
            <line x1={ox} y1={oy} x2={bx} y2={by} stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round" />
            <circle cx={bx} cy={by} r={4.5} fill="#0EA5E9" />
            <text x={bx - 16} y={by - 4} className="font-mono text-[10px] font-bold fill-sky-600">B</text>

            {/* Vector A */}
            <line x1={ox} y1={oy} x2={ax} y2={ay} stroke="#059669" strokeWidth="3" strokeLinecap="round" />
            <circle cx={ax} cy={ay} r={4.5} fill="#059669" />
            <text x={ax + 6} y={ay - 4} className="font-mono text-[10px] font-bold fill-emerald-600">A</text>

            {/* Scaled kA */}
            <motion.line
              animate={{ x1: ox, y1: oy, x2: kx, y2: ky }}
              transition={{ type: 'spring', stiffness: 250, damping: 22 }}
              stroke="#7C3AED"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <motion.circle
              animate={{ cx: kx, cy: ky }}
              transition={{ type: 'spring', stiffness: 250, damping: 22 }}
              r={5}
              fill="#7C3AED"
            />
            <motion.text
              animate={{ x: kx + 8, y: ky + 12 }}
              className="font-mono text-[10px] font-bold fill-purple-600 dark:fill-purple-400"
            >
              {k}A
            </motion.text>
          </svg>
        </div>
      </div>
    </div>
  )
}

/* SLIDE 8: Euclidean Norm, Unit Vectors & Zero-Vector Safety */
export function Slide08NormUnitVectors() {
  const presets = [
    { label: '[3, 4]', v: [3, 4] },
    { label: '[6, 8]', v: [6, 8] },
    { label: '[-4, 3]', v: [-4, 3] },
    { label: '[0, 0] Zero Guard', v: [0, 0] },
  ]
  const [idx, setIdx] = useState(0)
  const v = presets[idx].v
  const mag = Math.hypot(v[0], v[1])
  const isZero = mag === 0
  const u = isZero ? [0, 0] : [Number((v[0] / mag).toFixed(3)), Number((v[1] / mag).toFixed(3))]

  const cx = 140
  const cy = 115
  const rUnit = 42
  const scaleRaw = 14
  const vx = cx + v[0] * scaleRaw
  const vy = cy - v[1] * scaleRaw
  const ux = cx + u[0] * rUnit
  const uy = cy - u[1] * rUnit

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="math-pill inline-block px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold mb-1">
            CONCEPT 07 • EUCLIDEAN NORM &amp; ZERO-SAFE UNIT NORMALIZATION
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
            Extracting Pure Direction: <i>û = v / ‖v‖</i>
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
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1">
        <div className="lg:col-span-6 slide-card rounded-2xl p-5 flex flex-col justify-between gap-3">
          <div className="space-y-3">
            <div className="rounded-xl bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-100 dark:border-[#1b324e] p-4 font-mono text-xs space-y-2">
              <div>Euclidean Magnitude: ‖v‖ = √(v₁² + v₂² + …) = <b>{mag.toFixed(2)}</b></div>
              <div>
                Unit Vector: û = v / ‖v‖ ={' '}
                <b className={isZero ? 'text-red-600' : 'text-emerald-600'}>
                  {isZero ? 'UNDEFINED (Trapped Safely!)' : `[${u[0]}, ${u[1]}]`}
                </b>
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Dividing any non-zero vector by its Euclidean norm projects it onto the <b>Unit Circle (‖û‖ = 1)</b>,
              stripping scale while preserving direction. Our solver explicitly guards <b>‖0‖ = 0</b> before division.
            </p>
          </div>

          <div
            className={`rounded-xl p-3 border text-xs font-semibold flex items-center gap-2 ${
              isZero
                ? 'bg-red-50 border-red-200 text-red-700 dark:bg-red-950/50 dark:border-red-800 dark:text-red-300'
                : 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-300'
            }`}
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            {isZero
              ? 'Zero-Vector Guard Triggered: No division by zero (‖0‖ = 0, direction undefined).'
              : `Check: √(${u[0]}² + ${u[1]}²) = 1.000 — Valid Unit Vector on r = 1 circle.`}
          </div>
        </div>

        <div className="lg:col-span-6 slide-card rounded-2xl p-4 flex items-center justify-center">
          <svg viewBox="0 0 280 230" className="w-full h-full max-h-[260px] rounded-xl bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-100 dark:border-[#1b324e]">
            <line x1={20} y1={cy} x2={260} y2={cy} stroke="rgba(148,163,184,0.35)" />
            <line x1={cx} y1={15} x2={cx} y2={215} stroke="rgba(148,163,184,0.35)" />
            {/* Unit Circle */}
            <circle cx={cx} cy={cy} r={rUnit} fill="rgba(5,150,105,0.06)" stroke="#059669" strokeWidth="1.8" strokeDasharray="4 4" />
            <text x={cx + rUnit + 4} y={cy - 4} className="font-mono text-[9px] font-bold fill-emerald-600">
              Unit r=1
            </text>

            {!isZero ? (
              <>
                <motion.line
                  animate={{ x2: vx, y2: vy }}
                  x1={cx}
                  y1={cy}
                  stroke="#0EA5E9"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <motion.circle animate={{ cx: vx, cy: vy }} r={5} fill="#0EA5E9" />
                <motion.line
                  animate={{ x2: ux, y2: uy }}
                  x1={cx}
                  y1={cy}
                  stroke="#059669"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <motion.circle animate={{ cx: ux, cy: uy }} r={5.5} fill="#059669" stroke="#FFFFFF" strokeWidth="1.5" />
                <motion.text animate={{ x: vx + 6, y: vy - 4 }} className="font-mono text-[10px] font-bold fill-sky-600">
                  v=[{v[0]},{v[1]}]
                </motion.text>
              </>
            ) : (
              <motion.circle
                cx={cx}
                cy={cy}
                r={10}
                fill="#DC2626"
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              />
            )}
          </svg>
        </div>
      </div>
    </div>
  )
}

/* SLIDE 9: Dot Product, Orthogonality & AI Cosine Similarity */
export function Slide09DotCosineAI() {
  const [angleDeg, setAngleDeg] = useState(45)
  const rad = (angleDeg * Math.PI) / 180
  const cosVal = Math.cos(rad)
  const lenA = 75
  const lenB = 75
  const cx = 135
  const cy = 128

  const ax = cx + lenA
  const ay = cy
  const bx = cx + lenB * Math.cos(rad)
  const by = cy - lenB * Math.sin(rad)

  const statusText =
    angleDeg === 0
      ? 'Aligned (Identical AI Meaning)'
      : angleDeg === 90
        ? 'Orthogonal (90° Zero Correlation)'
        : angleDeg === 180
          ? 'Opposite Directions (-1)'
          : cosVal > 0
            ? 'Similar Direction (+)'
            : 'Divergent Direction (-)'

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      <div>
        <div className="math-pill inline-block px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold mb-1">
          CONCEPT 08 • DOT PRODUCT, ORTHOGONALITY &amp; AI COSINE SIMILARITY
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
          From Inner Products to LLM Embedding Similarity
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1">
        <div className="lg:col-span-6 slide-card rounded-2xl p-5 flex flex-col justify-between gap-3">
          <div className="rounded-xl bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-100 dark:border-[#1b324e] p-3.5 font-mono text-xs space-y-1.5">
            <div>A · B = ∑ aᵢbᵢ = ‖A‖ · ‖B‖ · cos(θ)</div>
            <div className="text-sky-600 dark:text-sky-400 font-bold">
              cos(θ) = (A · B) / (‖A‖ · ‖B‖) = û_A · û_B ∈ [-1, +1]
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between font-mono text-xs font-bold">
              <span>Angle θ = {angleDeg}°</span>
              <span className="text-sky-600 dark:text-sky-400">cos({angleDeg}°) = {cosVal.toFixed(3)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={180}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
            <div className="flex flex-wrap gap-1.5">
              {[0, 45, 90, 135, 180].map((ang) => (
                <button
                  key={ang}
                  type="button"
                  onClick={() => setAngleDeg(ang)}
                  className={`px-2.5 py-1 rounded font-mono text-xs font-bold cursor-pointer ${
                    angleDeg === ang ? 'bg-sky-600 text-white' : 'bg-sky-50 dark:bg-[#08121e] border border-sky-200 dark:border-[#1b324e]'
                  }`}
                >
                  {ang}°
                </button>
              ))}
            </div>
          </div>

          <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-xl p-3">
            Status: {statusText} — Search engines &amp; AI models compare unit-normalized embedding vectors using this exact inner product!
          </div>
        </div>

        <div className="lg:col-span-6 slide-card rounded-2xl p-4 flex items-center justify-center">
          <svg viewBox="0 0 280 210" className="w-full h-full max-h-[250px] rounded-xl bg-[#f2f9ff] dark:bg-[#08121e] border border-sky-100 dark:border-[#1b324e]">
            <line x1={25} y1={cy} x2={255} y2={cy} stroke="rgba(148,163,184,0.3)" />
            <line x1={cx} y1={20} x2={cx} y2={195} stroke="rgba(148,163,184,0.3)" />
            {/* Projection Drop Line */}
            <line x1={bx} y1={by} x2={bx} y2={cy} stroke="#F59E0B" strokeWidth="1.6" strokeDasharray="4 4" />
            {/* Vector A */}
            <line x1={cx} y1={cy} x2={ax} y2={ay} stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx={ax} cy={ay} r={5} fill="#059669" />
            <text x={ax + 8} y={ay + 4} className="font-mono text-[10px] font-bold fill-emerald-600">A</text>
            {/* Vector B */}
            <line x1={cx} y1={cy} x2={bx} y2={by} stroke="#0EA5E9" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx={bx} cy={by} r={5} fill="#0EA5E9" />
            <text x={bx - 8} y={by - 10} className="font-mono text-[10px] font-bold fill-sky-600">B</text>
            <text x={cx} y={178} textAnchor="middle" className="font-mono text-[11px] font-bold fill-amber-600">
              Projection cos θ = {cosVal.toFixed(2)}
            </text>
          </svg>
        </div>
      </div>
    </div>
  )
}

/* SLIDE 10: Real-World Impact & Mathematical Synthesis */
export function Slide10ImpactSummary({ onJump }) {
  const pipelines = [
    {
      math: 'Prime Finite Fields GF(p) & GF(2⁸)',
      icon: Lock,
      apps: ['AES-128 Encryption MixColumns', 'QR Code Error Correction', 'Elliptic Curve Cryptography'],
      target: 2,
    },
    {
      math: 'Extended Euclid & Coprime Inverses',
      icon: Globe,
      apps: ['RSA Public/Private Keys', 'Diffie-Hellman Key Exchange', 'Lossless Modular Decryption'],
      target: 4,
    },
    {
      math: 'Norms, Dot Products & Cosine Similarity',
      icon: ShieldCheck,
      apps: ['AI LLM Semantic Search', '3D Graphics Surface Shading', 'Robotics Force & Velocity Vectors'],
      target: 8,
    },
  ]

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      <div>
        <div className="math-pill inline-block px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold mb-1">
          SYNTHESIS • MATHEMATICAL IMPACT &amp; APPLICATIONS
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
          How Pure Algebra &amp; Geometry Power Modern Systems
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          Every concept proven interactively in FieldLab maps directly to critical algorithms in security and AI.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
        {pipelines.map((item, idx) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.math}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="slide-card rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-[#08121e] border border-sky-200 dark:border-[#1b324e] flex items-center justify-center text-sky-600 dark:text-sky-400">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold text-slate-950 dark:text-white">{item.math}</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  {item.apps.map((app) => (
                    <li key={app} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onJump(item.target)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 dark:text-sky-400 cursor-pointer hover:underline"
              >
                <span>Revisit concept slide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )
        })}
      </div>

      <div className="slide-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 bg-sky-50/70 dark:bg-sky-950/30">
        <div className="text-sm font-bold text-slate-900 dark:text-white">
          Thank You! • FieldLab — Finite Field Intelligence &amp; Linear Algebra Presentation (10 / 10 Slides Complete)
        </div>
        <button
          type="button"
          onClick={() => onJump(0)}
          className="px-4 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-bold cursor-pointer hover:bg-sky-700"
        >
          Restart Presentation
        </button>
      </div>
    </div>
  )
}
