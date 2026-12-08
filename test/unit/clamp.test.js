import { expect } from 'chai'
import clamp from '../../src/clamp.js'

// Suite added in phase 2. Role in the store: page number and quantity bounds
describe('[Phase 2 added] clamp - page and quantity bounds', () => {
  it('UT-CLAMP-01 clamps a value below the lower bound', () => {
    expect(clamp(-10, -5, 5)).to.equal(-5)
  })
  it('UT-CLAMP-02 clamps a value above the upper bound', () => {
    expect(clamp(10, -5, 5)).to.equal(5)
  })
  it('UT-CLAMP-03 leaves an in-range value unchanged', () => {
    expect(clamp(3, 1, 5)).to.equal(3)
    expect(clamp(0, -5, 5)).to.equal(0)
  })
  it('UT-CLAMP-04 bounds are inclusive', () => {
    expect(clamp(1, 1, 5)).to.equal(1)
    expect(clamp(5, 1, 5)).to.equal(5)
  })
  it('UT-CLAMP-05 returns NaN for a NaN number', () => {
    expect(clamp(NaN, 1, 5)).to.be.NaN
  })
  it('UT-CLAMP-06 coerces numeric strings (form input)', () => {
    expect(clamp('3', '1', '5')).to.equal(3)
  })
  it('UT-CLAMP-07 a NaN bound becomes 0 and the lower bound then wins', () => {
    expect(clamp(3, 1, NaN)).to.equal(1)
  })
  it('UT-CLAMP-12 a NaN lower bound becomes 0', () => {
    expect(clamp(-3, NaN, 5)).to.equal(0)
  })
  it('UT-CLAMP-08 handles equal bounds', () => {
    expect(clamp(7, 4, 4)).to.equal(4)
    expect(clamp(1, 4, 4)).to.equal(4)
  })
  it('UT-CLAMP-09 handles decimals and Infinity', () => {
    expect(clamp(2.5, 1, 5)).to.equal(2.5)
    expect(clamp(1e9, 0, Infinity)).to.equal(1e9)
    expect(clamp(-Infinity, 0, 10)).to.equal(0)
  })
  it('UT-CLAMP-10 keeps a page number between 1 and the last page', () => {
    expect(clamp(0, 1, 3)).to.equal(1)
    expect(clamp(2, 1, 3)).to.equal(2)
    expect(clamp(99, 1, 3)).to.equal(3)
  })
  it('UT-CLAMP-11 keeps a quantity between 1 and the maximum', () => {
    expect(clamp(-4, 1, 10)).to.equal(1)
    expect(clamp(4, 1, 10)).to.equal(4)
    expect(clamp(50, 1, 10)).to.equal(10)
  })
})
