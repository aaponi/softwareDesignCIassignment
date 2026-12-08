import { expect } from 'chai'
import chunk from '../../src/chunk.js'


// Role in the store: pagination of search results


// ten cases of the submitted test plan
describe('[Phase 1 plan] chunk - pagination', () => {
  it('UT-CHUNK-01 even split', () => {
    expect(chunk([1, 2, 3, 4], 2)).to.deep.equal([[1, 2], [3, 4]])
  })
  it('UT-CHUNK-02 remainder in a shorter final chunk', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).to.deep.equal([[1, 2], [3, 4], [5]])
  })
  it('UT-CHUNK-03 size equals length', () => {
    expect(chunk([1, 2, 3], 3)).to.deep.equal([[1, 2, 3]])
  })
  it('UT-CHUNK-04 size larger than length', () => {
    expect(chunk([1, 2, 3], 10)).to.deep.equal([[1, 2, 3]])
  })
  it('UT-CHUNK-05 smallest valid size', () => {
    expect(chunk([1, 2, 3], 1)).to.deep.equal([[1], [2], [3]])
  })
  it('UT-CHUNK-06 default size is 1', () => {
    expect(chunk([1, 2, 3])).to.deep.equal([[1], [2], [3]])
  })
  it('UT-CHUNK-07 empty array', () => {
    expect(chunk([], 2)).to.deep.equal([])
  })
  it('UT-CHUNK-08 zero size', () => {
    expect(chunk([1, 2, 3], 0)).to.deep.equal([])
  })
  it('UT-CHUNK-09 negative size', () => {
    expect(chunk([1, 2, 3], -1)).to.deep.equal([])
  })
  it('UT-CHUNK-10 falsy elements are kept', () => {
    expect(chunk([1, null, undefined, 3], 2)).to.deep.equal([[1, null], [undefined, 3]])
  })
})
