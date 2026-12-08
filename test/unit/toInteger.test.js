import { expect } from 'chai'
import toInteger from '../../src/toInteger.js'

// Suite added in phase 2. Role in the store: quantity and page-number parsing
// toInteger depends on toFinite (library, not .internal) and toNumber, so it is also a low-level integration test
describe('[Phase 2 added] toInteger - quantity and page parsing', () => {
  it('UT-TOINTEGER-01 matches the header examples', () => {
    expect(toInteger(3.2)).to.equal(3)
    expect(toInteger(Number.MIN_VALUE)).to.equal(0)
    expect(toInteger(Infinity)).to.equal(1.7976931348623157e+308)
    expect(toInteger('3.2')).to.equal(3)
  })
  it('UT-TOINTEGER-02 truncates toward zero for negatives', () => {
    expect(toInteger(-2.7)).to.equal(-2)
    expect(toInteger(-0.5)).to.equal(-0)
  })
  it('UT-TOINTEGER-03 leaves integers unchanged', () => {
    expect(toInteger(5)).to.equal(5)
    expect(toInteger(-5)).to.equal(-5)
    expect(toInteger(0)).to.equal(0)
  })
  it('UT-TOINTEGER-04 parses numeric strings and trims whitespace', () => {
    expect(toInteger('2')).to.equal(2)
    expect(toInteger(' 7 ')).to.equal(7)
    expect(toInteger('1e3')).to.equal(1000)
  })
  it('UT-TOINTEGER-05 returns 0 for blank, null, undefined, NaN and non-numeric input', () => {
    expect(toInteger('')).to.equal(0)
    expect(toInteger(null)).to.equal(0)
    expect(toInteger(undefined)).to.equal(0)
    expect(toInteger(NaN)).to.equal(0)
    expect(toInteger('abc')).to.equal(0)
  })
  it('UT-TOINTEGER-06 returns 0 for a decimal-comma quantity such as 1,5', () => {
    expect(toInteger('1,5')).to.equal(0)
  })
  it('UT-TOINTEGER-07 converts booleans and caps -Infinity', () => {
    expect(toInteger(true)).to.equal(1)
    expect(toInteger(false)).to.equal(0)
    expect(toInteger(-Infinity)).to.equal(-1.7976931348623157e+308)
  })
  it('UT-TOINTEGER-08 turns a typed fractional quantity into whole items', () => {
    expect(toInteger('2.9')).to.equal(2)
  })
})
