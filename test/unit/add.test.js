import { expect } from 'chai'
import add from '../../src/add.js'

// Suite added in phase 2. Role in the store: cart arithmetic
describe('[Phase 2 added] add - cart arithmetic', () => {
  it('UT-ADD-01 adds two numbers', () => {
    expect(add(6, 4)).to.equal(10)
  })
  it('UT-ADD-02 adds negatives, zero and decimals', () => {
    expect(add(-1, 1)).to.equal(0)
    expect(add(0, 0)).to.equal(0)
    expect(add(1.5, 2.25)).to.equal(3.75)
    expect(add(-2.5, -0.5)).to.equal(-3)
  })
  it('UT-ADD-03 floating-point sums are not exact: 0.1 + 0.2', () => {
    expect(add(0.1, 0.2)).to.equal(0.30000000000000004)
  })
  it('UT-ADD-04 returns 0 when both arguments are undefined', () => {
    expect(add(undefined, undefined)).to.equal(0)
    expect(add()).to.equal(0)
  })
  it('UT-ADD-05 returns the defined argument when the other is undefined', () => {
    expect(add(6, undefined)).to.equal(6)
    expect(add(undefined, 4)).to.equal(4)
  })
  it('UT-ADD-06 two numeric strings are concatenated, not added', () => {
    expect(add('6', '4')).to.equal('64')
  })
  it('UT-ADD-07 a string and a number are concatenated', () => {
    expect(add('6', 4)).to.equal('64')
    expect(add(6, '4')).to.equal('64')
  })
  it('UT-ADD-08 null is treated as 0', () => {
    expect(add(null, 1)).to.equal(1)
    expect(add(1, null)).to.equal(1)
  })
  it('UT-ADD-09 returns NaN when an argument is not numeric', () => {
    expect(add(NaN, 1)).to.be.NaN
    expect(add({}, 1)).to.be.NaN
  })
  it('UT-ADD-10 handles very large numbers and Infinity', () => {
    expect(add(Number.MAX_SAFE_INTEGER, 1)).to.equal(9007199254740992)
    expect(add(Infinity, 1)).to.equal(Infinity)
    expect(add(Infinity, -Infinity)).to.be.NaN
  })
})
