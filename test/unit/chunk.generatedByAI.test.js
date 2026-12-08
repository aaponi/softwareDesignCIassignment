import { expect } from 'chai'
import chunk from '../../src/chunk.js'

// AI-generated suite for chunk
// Generated with Claude (Anthropic) from the source of chunk.js, then reviewed by Aapo. 
// Style differs on purpose from the phase 1 suite: table-driven, property-based (seeded PRNG) and metamorphic tests.

// Small deterministic pseudo-random generator so that the property tests are reproducible.
function makeRng (seed) {
  let s = seed >>> 0
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0
    return s / 2 ** 32
  }
}

describe('[AI-generated] chunk', () => {
  describe('table-driven examples', () => {
    const cases = [
      { name: 'header example 1', array: ['a', 'b', 'c', 'd'], size: 2, expected: [['a', 'b'], ['c', 'd']] },
      { name: 'header example 2', array: ['a', 'b', 'c', 'd'], size: 3, expected: [['a', 'b', 'c'], ['d']] },
      { name: 'size 1', array: [1, 2, 3], size: 1, expected: [[1], [2], [3]] },
      { name: 'seven elements, size 3', array: [1, 2, 3, 4, 5, 6, 7], size: 3, expected: [[1, 2, 3], [4, 5, 6], [7]] },
      { name: 'six elements, size 2', array: [1, 2, 3, 4, 5, 6], size: 2, expected: [[1, 2], [3, 4], [5, 6]] },
      { name: 'one element, big size', array: [1], size: 5, expected: [[1]] },
      { name: 'empty array', array: [], size: 3, expected: [] },
      { name: 'size 0', array: [1, 2, 3], size: 0, expected: [] },
      { name: 'negative size', array: [1, 2, 3], size: -2, expected: [] },
      { name: 'fractional size 2.5 behaves as 2', array: [1, 2, 3], size: 2.5, expected: [[1, 2], [3]] },
      { name: 'numeric string size', array: [1, 2, 3, 4], size: '2', expected: [[1, 2], [3, 4]] },
      { name: 'null size gives []', array: [1, 2, 3], size: null, expected: [] },
      { name: 'null array gives []', array: null, size: 2, expected: [] },
      { name: 'undefined array gives []', array: undefined, size: 2, expected: [] }
    ]
    cases.forEach(({ name, array, size, expected }) => {
      it(`AI-CHUNK-T ${name}`, () => {
        expect(chunk(array, size)).to.deep.equal(expected)
      })
    })
    it('AI-CHUNK-T default size is 1', () => {
      expect(chunk([1, 2])).to.deep.equal([[1], [2]])
    })
  })

  describe('property-based (200 seeded random cases)', () => {
    const rng = makeRng(20261108)
    const runs = Array.from({ length: 200 }, () => {
      const length = Math.floor(rng() * 61)
      const size = Math.floor(rng() * 75) - 2 // -2 .. 72
      return { array: Array.from({ length }, (_, i) => i), size }
    })

    it('AI-CHUNK-P returns [] exactly when the array is empty or size < 1', () => {
      runs.forEach(({ array, size }) => {
        const result = chunk(array, size)
        if (array.length === 0 || size < 1) expect(result, `n=${array.length} size=${size}`).to.deep.equal([])
        else expect(result.length, `n=${array.length} size=${size}`).to.be.greaterThan(0)
      })
    })
    it('AI-CHUNK-P produces ceil(n / size) chunks', () => {
      runs.filter(({ array, size }) => array.length > 0 && size >= 1).forEach(({ array, size }) => {
        expect(chunk(array, size), `n=${array.length} size=${size}`).to.have.length(Math.ceil(array.length / size))
      })
    })
    it('AI-CHUNK-P every chunk except the last has exactly size elements; the last has 1..size', () => {
      runs.filter(({ array, size }) => array.length > 0 && size >= 1).forEach(({ array, size }) => {
        const result = chunk(array, size)
        result.slice(0, -1).forEach((c) => expect(c, `n=${array.length} size=${size}`).to.have.length(size))
        const last = result[result.length - 1]
        expect(last.length, `n=${array.length} size=${size}`).to.be.within(1, size)
      })
    })
    it('AI-CHUNK-P flattening the chunks gives back the input in order (nothing lost or duplicated)', () => {
      runs.filter(({ array, size }) => array.length > 0 && size >= 1).forEach(({ array, size }) => {
        expect(chunk(array, size).flat(), `n=${array.length} size=${size}`).to.deep.equal(array)
      })
    })
    it('AI-CHUNK-P the result is a dense array (no holes)', () => {
      runs.filter(({ array, size }) => array.length > 0 && size >= 1).forEach(({ array, size }) => {
        const result = chunk(array, size)
        expect(Object.keys(result), `n=${array.length} size=${size}`).to.have.length(result.length)
      })
    })
    it('AI-CHUNK-P never mutates its input', () => {
      runs.forEach(({ array, size }) => {
        const copy = [...array]
        chunk(array, size)
        expect(array).to.deep.equal(copy)
      })
    })
  })

  describe('metamorphic properties', () => {
    it('AI-CHUNK-M chunking the flattened result again gives the same result (idempotence)', () => {
      const once = chunk([1, 2, 3, 4, 5, 6, 7], 3)
      expect(chunk(once.flat(), 3)).to.deep.equal(once)
    })
    it('AI-CHUNK-M different sizes give the same flattened sequence', () => {
      const input = [5, 4, 3, 2, 1, 0]
      for (let size = 1; size <= 8; size += 1) expect(chunk(input, size).flat()).to.deep.equal(input)
    })
    it('AI-CHUNK-M a page size of at least n always gives a single page equal to the input', () => {
      const input = [1, 2, 3]
      expect(chunk(input, 3)).to.deep.equal([input])
      expect(chunk(input, 100)).to.deep.equal([input])
    })
  })

  describe('element and input handling', () => {
    it('AI-CHUNK-E keeps object references and falsy values', () => {
      const a = { id: 1 }
      const result = chunk([a, 0, null, undefined, ''], 2)
      expect(result[0][0]).to.equal(a)
      expect(result.flat()).to.deep.equal([a, 0, null, undefined, ''])
    })
    it('AI-CHUNK-E turns the holes of a sparse input array into undefined values (dense output)', () => {
      // eslint-disable-next-line no-sparse-arrays
      const result = chunk([1, , 3], 2)
      expect(result).to.have.length(2)
      expect(Object.keys(result[0])).to.have.length(2)
    })
    it('AI-CHUNK-E returns new inner arrays, not slices that alias the input', () => {
      const input = [1, 2, 3, 4]
      const result = chunk(input, 2)
      result[0][0] = 99
      expect(input).to.deep.equal([1, 2, 3, 4])
    })
  })
})
