export interface Product {
  id: number
  name: string
  stock: number
  minThreshold: number
}

export interface LowStockReport {
  outOfStock: string[]
  lowStock: { name: string; stock: number }[]
  totalFlagged: number
}

export function evaluateLowStock(products: Product[]): LowStockReport {
  const outOfStock: string[] = []
  const lowStock: { name: string; stock: number }[] = []

  for (let i = 0; i < products.length; i++) {
    const item = products[i]

    if (item.stock <= 0) {
      outOfStock.push(item.name)
    } else if (item.stock <= item.minThreshold) {
      lowStock.push({ name: item.name, stock: item.stock })
    }
  }

  return {
    
    outOfStock,
    lowStock,
    totalFlagged: outOfStock.length + lowStock.length,
  }
}
