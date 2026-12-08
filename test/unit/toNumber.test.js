import { expect } from 'chai'
import toNumber from '../../src/toNumber.js'

// Suite added in phase 2. Role in the store: every typed price, quantity and page number is parsed with it
describe('[Phase 2 added] toNumber - parsing user input', () => {
  it('UT-TONUMBER-01 returns numbers unchanged, including Infinity, NaN and -0', () => {
    expect(toNumber(3.2)).to.equal(3.2)
    expect(toNumber(Infinity)).to.equal(Infinity)
    expect(toNumber(NaN)).to.be.NaN
    expect(Object.is(toNumber(-0), -0)).to.equal(true)
  })
  it('UT-TONUMBER-02 matches the header examples', () => {
    expect(toNumber(Number.MIN_VALUE)).to.equal(5e-324)
    expect(toNumber('3.2')).to.equal(3.2)
  })
  it('UT-TONUMBER-03 trims whitespace around a numeric string', () => {
    expect(toNumber('  12.5 ')).to.equal(12.5)
  })
  it('UT-TONUMBER-04 a blank string, a whitespace-only string and null all give 0 -> a blank price passes as 0', () => {
    expect(toNumber('')).to.equal(0)
    expect(toNumber('   ')).to.equal(0)
    expect(toNumber(null)).to.equal(0)
  })
  it('UT-TONUMBER-05 gives NaN for undefined', () => {
    expect(toNumber(undefined)).to.be.NaN
  })
  it('UT-TONUMBER-06 gives NaN for non-numeric text and currency symbols', () => {
    expect(toNumber('abc')).to.be.NaN
    expect(toNumber('€12')).to.be.NaN
    expect(toNumber('12 kg')).to.be.NaN
  })
  it('UT-TONUMBER-07 parses exponent notation, Infinity strings and signs', () => {
    expect(toNumber('1e3')).to.equal(1000)
    expect(toNumber('Infinity')).to.equal(Infinity)
    expect(toNumber('-Infinity')).to.equal(-Infinity)
    expect(toNumber('-4')).to.equal(-4)
  })
  it('UT-TONUMBER-08 parses binary and octal strings, and unsigned hexadecimal', () => {
    expect(toNumber('0b101')).to.equal(5)
    expect(toNumber('0o17')).to.equal(15)
    expect(toNumber('0x1f')).to.equal(31)
  })
  it('UT-TONUMBER-09 gives NaN for signed hexadecimal strings', () => {
    expect(toNumber('-0x1f')).to.be.NaN
    expect(toNumber('+0x1f')).to.be.NaN
  })
  it('UT-TONUMBER-10 converts booleans', () => {
    expect(toNumber(true)).to.equal(1)
    expect(toNumber(false)).to.equal(0)
  })
})
