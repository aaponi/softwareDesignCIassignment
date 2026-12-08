import { expect } from 'chai'
import ceil from '../../src/ceil.js'

// AI-generated suite for ceil
// Generated with Claude (Anthropic) from the source of ceil.js, then reviewed by Aapo.
// Style: table-driven examples, property-based tests with a seeded PRNG and metamorphic tests.

// Small deterministic pseudo-random generator so that the property tests are reproducible.
function makeRng (seed) {
  let s = seed >>> 0
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0
    return s / 2 ** 32
  }
}

describe('[AI-generated] ceil', () => {
  describe('table-driven examples', () => {
    const cases = [
      [4.006, undefined, 5],
      [6.004, 2, 6.01],
      [6040, -2, 6100],
      [0.5, 0, 1],
      [-1.5, 0, -1],
      [1.005, 2, 1.01],
      [2.0000001, 2, 2.01],
      [99.999, 2, 100],
      [0.000001, 3, 0.001],
      [123.456, 1, 123.5],
      [123.456, 0, 124],
      [123.456, -1, 130],
      [123.456, -3, 1000],
      [10, 2, 10],
      [0, 5, 0],
      [-0.999, 2, -0.99],
      ['4.006', 0, 5],
      ['12.3', 1, 12.3]
    ]
    cases.forEach(([value, precision, expected]) => {
      it(`AI-CEIL-T ceil(${JSON.stringify(value)}, ${precision}) is ${expected}`, () => {
        expect(ceil(value, precision)).to.equal(expected)
      })
    })
  })

  describe('property-based (300 seeded random cases)', () => {
    const rng = makeRng(8112026)
    const runs = Array.from({ length: 300 }, () => ({
      value: Math.round((rng() * 2000 - 1000) * 10000) / 10000, // up to 4 decimals, -1000..1000
      precision: Math.floor(rng() * 5) // 0..4
    }))
    const eps = 1e-9

    it('AI-CEIL-P the result is never smaller than the input', () => {
      runs.forEach(({ value, precision }) => {
        expect(ceil(value, precision), `x=${value} p=${precision}`).to.be.at.least(value - eps)
      })
    })
    it('AI-CEIL-P the result is less than one unit of the last kept digit above the input', () => {
      runs.forEach(({ value, precision }) => {
        expect(ceil(value, precision) - value, `x=${value} p=${precision}`).to.be.below(10 ** -precision + eps)
      })
    })
    it('AI-CEIL-P is idempotent: rounding an already rounded value changes nothing', () => {
      runs.forEach(({ value, precision }) => {
        const once = ceil(value, precision)
        expect(ceil(once, precision), `x=${value} p=${precision}`).to.equal(once)
      })
    })
    it('AI-CEIL-P is monotonic: x <= y implies ceil(x) <= ceil(y)', () => {
      runs.slice(1).forEach(({ value, precision }, i) => {
        const other = runs[i].value
        const [lo, hi] = value <= other ? [value, other] : [other, value]
        expect(ceil(lo, precision), `lo=${lo} hi=${hi} p=${precision}`).to.be.at.most(ceil(hi, precision))
      })
    })
    it('AI-CEIL-P a value with at most p decimals is returned unchanged', () => {
      runs.forEach(({ value, precision }) => {
        const exact = Number(value.toFixed(precision))
        expect(ceil(exact, precision), `x=${exact} p=${precision}`).to.equal(exact)
      })
    })
  })

  describe('metamorphic properties', () => {
    it('AI-CEIL-M adding a whole number before rounding equals adding it after', () => {
      for (const [x, p, n] of [[1.234, 2, 5], [0.001, 2, 10], [7.8, 1, -3]]) {
        expect(ceil(x + n, p)).to.be.closeTo(ceil(x, p) + n, 1e-9)
      }
    })
    it('AI-CEIL-M a higher precision never gives a larger result than a lower one', () => {
      for (const x of [1.2345, 9.8765, 0.0001, 100.01]) {
        expect(ceil(x, 3)).to.be.at.most(ceil(x, 2))
        expect(ceil(x, 2)).to.be.at.most(ceil(x, 1))
        expect(ceil(x, 1)).to.be.at.most(ceil(x, 0))
      }
    })
  })

  describe('edge cases', () => {
    it('AI-CEIL-E returns NaN for non-numeric input with a precision', () => {
      expect(ceil('abc', 2)).to.be.NaN
      expect(ceil(undefined, 2)).to.be.NaN
    })
    it('AI-CEIL-E handles numbers in exponent notation', () => {
      expect(ceil(1.5e-7, 2)).to.equal(0.01)
      expect(ceil(1e21, 2)).to.equal(1e21)
    })
    it('AI-CEIL-E caps an extreme precision', () => {
      expect(ceil(1.5, 1000)).to.equal(1.5)
      expect(ceil(1.5, -1000)).to.equal(1e292)
    })
    it('AI-CEIL-E ceil(0.1 + 0.2, 2) overshoots to 0.31 because the sum is 0.30000000000000004', () => {
      expect(ceil(0.1 + 0.2, 2)).to.equal(0.31)
    })
  })
})
