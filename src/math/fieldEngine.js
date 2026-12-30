export const SUBSCRIPTS = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' }
export const toSub = (n) => String(n).replace(/[0-9]/g, (d) => SUBSCRIPTS[d] || d)

export const ALPHABET_29 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ .?'
export const ALPHABET_26 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export function isPrime(n) {
  if (n < 2) return false
  if (n === 2 || n === 3) return true
  if (n % 2 === 0 || n % 3 === 0) return false
  for (let d = 5; d * d <= n; d += 6) {
    if (n % d === 0 || n % (d + 2) === 0) return false
  }
  return true
}

export function gcd(a, b) {
  let x = Math.abs(Math.trunc(a))
  let y = Math.abs(Math.trunc(b))
  while (y !== 0) {
    const t = y
    y = x % y
    x = t
  }
  return x
}

export function extendedGcdTrace(a, m) {
  let oldR = Math.trunc(m)
  let r = ((Math.trunc(a) % m) + m) % m
  let oldS = 0
  let s = 1
  let oldT = 1
  let t = 0
  const steps = []

  while (r !== 0) {
    const q = Math.floor(oldR / r)
    const nextR = oldR - q * r
    const nextS = oldS - q * s
    const nextT = oldT - q * t
    steps.push({
      dividend: oldR,
      divisor: r,
      quotient: q,
      remainder: nextR,
      sAfter: nextS,
      tAfter: nextT,
    })
    oldR = r
    r = nextR
    oldS = s
    s = nextS
    oldT = t
    t = nextT
  }

  return {
    gcd: oldR,
    coeffA: oldS,
    coeffM: oldT,
    inverse: oldR === 1 ? ((oldS % m) + m) % m : null,
    steps,
  }
}

export function analyzeFiniteRing(n) {
  const elements = Array.from({ length: n }, (_, i) => i)
  const prime = isPrime(n)
  const records = elements.map((el) => {
    if (el === 0) return { element: 0, gcdVal: n, hasInverse: false, inverse: null }
    const eg = extendedGcdTrace(el, n)
    return {
      element: el,
      gcdVal: eg.gcd,
      hasInverse: eg.gcd === 1,
      inverse: eg.inverse,
    }
  })
  const nonInvertible = records.filter((r) => r.element !== 0 && !r.hasInverse).map((r) => r.element)
  const mulMatrix = elements.map((i) => elements.map((j) => (i * j) % n))
  const axioms = [
    { name: 'Additive Closure & Associativity', passed: true, tag: 'PASS' },
    { name: 'Additive Identity (0) & Inverses', passed: true, tag: 'PASS' },
    { name: 'Commutativity (+ and ×)', passed: true, tag: 'PASS' },
    { name: 'Multiplicative Closure & Associativity', passed: true, tag: 'PASS' },
    { name: 'Multiplicative Identity (1)', passed: n > 1, tag: n > 1 ? 'PASS' : 'FAIL' },
    { name: 'Distributivity a·(b + c)', passed: true, tag: 'PASS' },
    {
      name: 'Multiplicative Inverses (∀ a ≠ 0)',
      passed: prime,
      tag: prime ? 'PASS (7/7)' : `FAIL (${nonInvertible.length} missing)`,
    },
  ]

  return {
    n,
    isField: prime,
    elements,
    records,
    nonInvertible,
    mulMatrix,
    axioms,
    passedCount: axioms.filter((ax) => ax.passed).length,
  }
}

export function runAffineTrace(text, a, b, alphabet) {
  const m = alphabet.length
  const eg = extendedGcdTrace(a, m)
  const clean = text
    .toUpperCase()
    .split('')
    .filter((ch) => alphabet.includes(ch))

  const rows = clean.map((ch) => {
    const x = alphabet.indexOf(ch)
    const y = (((a * x + b) % m) + m) % m
    const cipherChar = alphabet[y]
    const decryptedX = eg.inverse !== null ? (((eg.inverse * (y - b)) % m) + m) % m : null
    const recoveredChar = decryptedX !== null ? alphabet[decryptedX] : '?'
    return { ch, x, y, cipherChar, decryptedX, recoveredChar }
  })

  return {
    m,
    gcdVal: eg.gcd,
    inverse: eg.inverse,
    valid: eg.gcd === 1,
    ciphertext: rows.map((r) => r.cipherChar).join(''),
    recovered: rows.map((r) => r.recoveredChar).join(''),
    rows,
  }
}
