import { expect } from 'chai'
import * as td from 'testdouble'
import reduce from '../../src/reduce.js'

// Suite added in phase 2. Role in the store: cart total, counts per category
// testdouble spies are used to check the iteratee contract in isolation
describe('[Phase 2 added] reduce - totals and aggregation', () => {
  const sum = (acc, n) => acc + n

  it('UT-REDUCE-01 sums an array with an initial value (header example)', () => {
    expect(reduce([1, 2], sum, 0)).to.equal(3)
  })
  it('UT-REDUCE-02 groups an object by value (header example)', () => {
    const result = reduce({ a: 1, b: 2, c: 1 }, (acc, value, key) => {
      (acc[value] || (acc[value] = [])).push(key)
      return acc
    }, {})
    expect(result).to.deep.equal({ 1: ['a', 'c'], 2: ['b'] })
  })
  it('UT-REDUCE-03 uses the first element as the initial value when no accumulator is given', () => {
    expect(reduce([1, 2, 3], sum)).to.equal(6)
  })
  it('UT-REDUCE-04 (spy) calls the iteratee with (accumulator, value, index, collection) once per element', () => {
    const iteratee = td.func('iteratee')
    td.when(iteratee(td.matchers.anything(), td.matchers.anything(), td.matchers.anything(), td.matchers.anything())).thenReturn(0)
    const input = [10, 20, 30]
    reduce(input, iteratee, 0)
    const calls = td.explain(iteratee).calls.map((c) => c.args)
    expect(calls).to.deep.equal([[0, 10, 0, input], [0, 20, 1, input], [0, 30, 2, input]])
  })
  it('UT-REDUCE-05 (spy) with no accumulator, the iteratee starts at the second element', () => {
    const iteratee = td.func('iteratee')
    td.when(iteratee(td.matchers.anything(), td.matchers.anything(), td.matchers.anything(), td.matchers.anything())).thenReturn(0)
    reduce([10, 20, 30], iteratee)
    const calls = td.explain(iteratee).calls
    expect(calls).to.have.length(2)
    expect(calls[0].args.slice(0, 3)).to.deep.equal([10, 20, 1])
  })
  it('UT-REDUCE-06 (spy) passes the key as third argument for objects', () => {
    const iteratee = td.func('iteratee')
    td.when(iteratee(td.matchers.anything(), td.matchers.anything(), td.matchers.anything(), td.matchers.anything())).thenReturn(0)
    reduce({ x: 1, y: 2 }, iteratee, 0)
    const keys = td.explain(iteratee).calls.map((c) => c.args[2])
    expect(keys).to.deep.equal(['x', 'y'])
  })
  it('UT-REDUCE-07 returns the accumulator for an empty array and the iteratee is not called', () => {
    const iteratee = td.func('iteratee')
    expect(reduce([], iteratee, 42)).to.equal(42)
    expect(td.explain(iteratee).callCount).to.equal(0)
  })
  it('UT-REDUCE-08 returns undefined for an empty array without an accumulator', () => {
    expect(reduce([], sum)).to.equal(undefined)
  })
  it('UT-REDUCE-09 returns the accumulator for null and undefined collections', () => {
    expect(reduce(null, sum, 0)).to.equal(0)
    expect(reduce(undefined, sum, 7)).to.equal(7)
  })
})
