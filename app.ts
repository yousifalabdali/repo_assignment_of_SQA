export interface Product {
  id: number;
  name: string;
  stock: number;
  minThreshold: number;
}

export interface LowStockReport {
  outOfStock: string[];
  lowStock: { name: string; stock: number }[];
  totalFlagged: number;
}

export function evaluateLowStock(products: Product[]): LowStockReport {
  const outOfStock: string[] = [];                        // N1
  const lowStock: { name: string; stock: number }[] = []; // N1

  for (let i = 0; i < products.length; i++) {             // N2 (Loop condition)
    const item = products[i];                             // N3

    if (item.stock <= 0) {                                // N4 (Condition 1)
      outOfStock.push(item.name);                         // N5
    } else if (item.stock <= item.minThreshold) {         // N6 (Condition 2)
      lowStock.push({ name: item.name, stock: item.stock }); // N7
    }
    // Loop update: i++                                   // N8
  }

  return {                                                // N9 (Exit)
    outOfStock,
    lowStock,
    totalFlagged: outOfStock.length + lowStock.length,
  };
}
