import { describe, it, expect } from 'vitest'
import { evaluateLowStock } from './evaluateLowStock'

describe('BR-01: evaluateLowStock', () => {
  it('flags out-of-stock, low-stock (including boundary), and excludes healthy stock', () => {
    const products = [
      { id: 1, name: 'USB Cable', stock: 25, minThreshold: 5 },
      { id: 2, name: 'Barcode Paper', stock: 4, minThreshold: 5 },
      { id: 3, name: 'Thermal Printer', stock: 0, minThreshold: 2 },
      { id: 4, name: 'Receipt Roll', stock: 5, minThreshold: 5 },
    ]

    const result = evaluateLowStock(products)

    expect(result.outOfStock).toEqual(['Thermal Printer'])
    expect(result.lowStock).toEqual([
      { name: 'Barcode Paper', stock: 4 },
      { name: 'Receipt Roll', stock: 5 },
    ])
    expect(result.totalFlagged).toBe(3)
  })

  it('returns empty lists for an empty inventory (Path 1)', () => {
    const result = evaluateLowStock([])

    expect(result.outOfStock).toEqual([])
    expect(result.lowStock).toEqual([])
    expect(result.totalFlagged).toBe(0)
  })
})
