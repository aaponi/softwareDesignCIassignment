// generates store-like test data
export const makeProducts = (n, producerCount = 3) =>
  Array.from({ length: n }, (_, i) => ({
    id: i + 1,
    name: `Tuote ${i + 1} äöå`,
    price: 1 + (i % 7) * 0.5,
    producer: { name: `Tuottaja ${(i % producerCount) + 1}` },
    category: i % 2 === 0 ? 'leipä' : 'juusto',
    contents: i % 5 === 0 ? undefined : 'jauho, vesi'
  }))
