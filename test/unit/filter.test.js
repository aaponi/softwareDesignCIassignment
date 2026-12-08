import { expect } from 'chai'
import * as td from 'testdouble'
import filter from '../../src/filter.js'
import { makeProducts } from '../helpers/products.js'

// Suite added in phase 2. Role in the store: search and filter results, removing a cart line
describe('[Phase 2 added] filter - search results and cart removal', () => {
  it('UT-FILTER-01 returns the elements the predicate accepts, in order (header example)', () => {
    const users = [{ user: 'barney', active: true }, { user: 'fred', active: false }]
    expect(filter(users, ({ active }) => active)).to.deep.equal([users[0]])
    expect(filter([1, 2, 3, 4], (n) => n % 2 === 0)).to.deep.equal([2, 4])
  })
  it('UT-FILTER-02 returns an empty array when nothing matches', () => {
    expect(filter([1, 2, 3], (n) => n > 5)).to.deep.equal([])
  })
  it('UT-FILTER-03a returns an empty array for an empty array input', () => {
    expect(filter([], () => true)).to.deep.equal([])
  })
  it('UT-FILTER-03b returns an empty array for null and undefined input', () => {
    expect(filter(null, () => true)).to.deep.equal([])
    expect(filter(undefined, () => true)).to.deep.equal([])
  })
  it('UT-FILTER-03c does not call the predicate for empty or missing input', () => {
    const predicate = td.func('predicate')
    filter([], predicate)
    filter(null, predicate)
    expect(td.explain(predicate).callCount).to.equal(0)
  })
  it('UT-FILTER-04 (spy) calls the predicate once per element, in order, with (value, index, array)', () => {
    const predicate = td.func('predicate')
    td.when(predicate(td.matchers.anything(), td.matchers.anything(), td.matchers.anything())).thenReturn(true)
    const input = ['a', 'b', 'c']
    filter(input, predicate)
    expect(td.explain(predicate).calls.map((c) => c.args)).to.deep.equal([['a', 0, input], ['b', 1, input], ['c', 2, input]])
  })
  it('UT-FILTER-05 returns a new array, keeps object references and does not mutate the input', () => {
    const products = makeProducts(6)
    const copy = structuredClone(products)
    const result = filter(products, (p) => p.category === 'leipä')
    expect(result).to.not.equal(products)
    expect(result[0]).to.equal(products[0])
    expect(products).to.deep.equal(copy)
  })
  it('UT-FILTER-06 treats truthy and falsy predicate results (not only booleans) as accept or reject', () => {
    expect(filter([0, 1, 2, 3], (n) => n)).to.deep.equal([1, 2, 3])
    expect(filter(['a', 'b'], (s) => (s === 'a' ? 'yes' : ''))).to.deep.equal(['a'])
  })
  it('UT-FILTER-07 filters products by producer', () => {
    const products = makeProducts(9)
    const result = filter(products, (p) => p.producer.name === 'Tuottaja 2')
    expect(result.map((p) => p.id)).to.deep.equal([2, 5, 8])
  })
  it('UT-FILTER-08 removing the last cart line leaves an empty cart', () => {
    const cart = [{ id: 1 }]
    expect(filter(cart, (line) => line.id !== 1)).to.have.length(0)
  })
  it('UT-FILTER-09 keeps falsy elements the predicate accepts', () => {
    expect(filter([0, null, undefined, 1], () => true)).to.deep.equal([0, null, undefined, 1])
  })
})
