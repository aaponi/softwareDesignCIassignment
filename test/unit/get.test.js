import { expect } from 'chai'
import get from '../../src/get.js'

// Suite added in phase 2. Role in the store: safe access to nested product and cart data
// get.js delegates to .internal/baseGet.js, which is assumed to work
describe('[Phase 2 added] get - nested product data', () => {
  const object = { a: [{ b: { c: 3 } }] }

  it('UT-GET-01 reads a nested value with a string path', () => {
    expect(get(object, 'a[0].b.c')).to.equal(3)
  })
  it('UT-GET-02 reads a nested value with an array path', () => {
    expect(get(object, ['a', '0', 'b', 'c'])).to.equal(3)
  })
  it('UT-GET-03 returns the default for a missing path', () => {
    expect(get(object, 'a.b.c', 'default')).to.equal('default')
  })
  it('UT-GET-04 returns undefined for a missing path without a default', () => {
    expect(get(object, 'x.y')).to.equal(undefined)
  })
  it('UT-GET-05 returns the default when the object is null or undefined', () => {
    expect(get(null, 'a', 'd')).to.equal('d')
    expect(get(undefined, 'a', 'd')).to.equal('d')
  })
  it('UT-GET-06 returns null, 0, false and an empty string as they are (only undefined uses the default)', () => {
    const o = { n: null, z: 0, f: false, s: '' }
    expect(get(o, 'n', 'd')).to.equal(null)
    expect(get(o, 'z', 'd')).to.equal(0)
    expect(get(o, 'f', 'd')).to.equal(false)
    expect(get(o, 's', 'd')).to.equal('')
  })
  it('UT-GET-07 returns the default when the resolved value is explicitly undefined', () => {
    expect(get({ a: undefined }, 'a', 'd')).to.equal('d')
  })
  it('UT-GET-08 treats a key that contains a dot as a direct key when it exists', () => {
    expect(get({ 'a.b': 1 }, 'a.b')).to.equal(1)
  })
  it('UT-GET-09 reads the producer name of a product, with a default for blank data', () => {
    const product = { name: 'Ruisleipä', producer: { name: 'Leipomo' } }
    expect(get(product, 'producer.name', 'unknown')).to.equal('Leipomo')
    expect(get({ name: 'x' }, 'producer.name', 'unknown')).to.equal('unknown')
    expect(get({ name: 'x', category: undefined }, 'category', 'unknown')).to.equal('unknown')
  })
  it('UT-GET-10 reads characters of a string and indexes of an array', () => {
    expect(get('abc', '1')).to.equal('b')
    expect(get([10, 20], '[1]')).to.equal(20)
  })
  it('UT-GET-11 returns the default for an empty path array', () => {
    expect(get(object, [], 'd')).to.equal('d')
  })
})
