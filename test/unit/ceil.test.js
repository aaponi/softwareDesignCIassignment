import { expect } from 'chai'
import ceil from '../../src/ceil.js'
import add from '../../src/add.js'

// Role in the store: price rounding
// ceil.js itself is one line (createRound('ceil')); .internal is assumed to work.

// eight cases of the submitted test plan
describe('[Phase 1 plan] ceil - price rounding', () => {
  it('UT-CEIL-01 default precision 0', () => {
    expect(ceil(4.006)).to.equal(5)
  })
  it('UT-CEIL-02 integer unchanged', () => {
    expect(ceil(4)).to.equal(4)
  })
  it('UT-CEIL-03 rounds up at precision 2', () => {
    expect(ceil(6.004, 2)).to.equal(6.01)
  })
  it('UT-CEIL-04 value already at the precision is unchanged', () => {
    expect(ceil(6.1, 2)).to.equal(6.1)
  })
  it('UT-CEIL-05 typical price unchanged', () => {
    expect(ceil(19.99, 2)).to.equal(19.99)
  })
  it('UT-CEIL-06 negative precision', () => {
    expect(ceil(6040, -2)).to.equal(6100)
  })
  it('UT-CEIL-07 very large precision is capped, no NaN', () => {
    expect(ceil(1.5, 300)).to.equal(1.5)
  })
  it('UT-CEIL-08 invalid input gives NaN, no exception', () => {
    expect(ceil('abc', 2)).to.be.NaN
    expect(ceil(undefined, 2)).to.be.NaN
  })
})
