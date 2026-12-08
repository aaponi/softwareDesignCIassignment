import { expect } from 'chai'
import isEmpty from '../../src/isEmpty.js'

// Suite added in phase 2. Role in the store: blank optional fields, empty cart, empty search result
describe('[Phase 2 added] isEmpty - blank fields and empty collections', () => {
  it('UT-ISEMPTY-01 matches the header examples', () => {
    expect(isEmpty(null)).to.equal(true)
    expect(isEmpty(true)).to.equal(true)
    expect(isEmpty(1)).to.equal(true)
    expect(isEmpty([1, 2, 3])).to.equal(false)
    expect(isEmpty('abc')).to.equal(false)
    expect(isEmpty({ a: 1 })).to.equal(false)
  })
  it('UT-ISEMPTY-02 treats undefined, an empty string and an empty array as empty', () => {
    expect(isEmpty(undefined)).to.equal(true)
    expect(isEmpty('')).to.equal(true)
    expect(isEmpty([])).to.equal(true)
  })
  it('UT-ISEMPTY-03 a whitespace-only string is NOT empty', () => {
    expect(isEmpty('  ')).to.equal(false)
  })
  it('UT-ISEMPTY-04 numbers, booleans and NaN are always empty, so isEmpty must not validate prices or quantities', () => {
    expect(isEmpty(0)).to.equal(true)
    expect(isEmpty(19.99)).to.equal(true)
    expect(isEmpty(false)).to.equal(true)
    expect(isEmpty(NaN)).to.equal(true)
  })
  it('UT-ISEMPTY-05 handles plain objects: empty vs own enumerable keys', () => {
    expect(isEmpty({})).to.equal(true)
    expect(isEmpty({ a: undefined })).to.equal(false)
    expect(isEmpty(Object.create({ inherited: 1 }))).to.equal(true)
  })
  it('UT-ISEMPTY-06 a product with blank optional fields is not empty', () => {
    expect(isEmpty({ name: 'Ruisleipä', price: 3.5, producer: 'X', category: '', contents: undefined })).to.equal(false)
  })
  it('UT-ISEMPTY-07 handles Map and Set by size', () => {
    expect(isEmpty(new Map())).to.equal(true)
    expect(isEmpty(new Map([['a', 1]]))).to.equal(false)
    expect(isEmpty(new Set())).to.equal(true)
    expect(isEmpty(new Set([1]))).to.equal(false)
  })
  it('UT-ISEMPTY-08 handles typed arrays and the arguments object by length', () => {
    expect(isEmpty(new Uint8Array(0))).to.equal(true)
    expect(isEmpty(new Uint8Array(2))).to.equal(false)
    const args = (function () { return arguments })()
    expect(isEmpty(args)).to.equal(true)
    const args2 = (function () { return arguments })(1)
    expect(isEmpty(args2)).to.equal(false)
  })
  it('UT-ISEMPTY-09 an array-like object with length 0 is not empty because it has an own key', () => {
    expect(isEmpty({ length: 0 })).to.equal(false)
  })
  it('UT-ISEMPTY-10 handles Buffers by length', () => {
    expect(isEmpty(Buffer.alloc(0))).to.equal(true)
    expect(isEmpty(Buffer.alloc(3))).to.equal(false)
  })
})
