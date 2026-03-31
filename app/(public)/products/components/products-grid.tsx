'use client'

import { ProductCard } from '@/components/products/product-card'
import type { Product, Category } from '@/lib/types'

interface ProductsGridProps {
  products: (Product & { category: Category })[]
}

export function ProductsGrid({ products }: ProductsGridProps) {
  if (products.length === 0) {
    return (
      <div className="mt-8 rounded-lg border border-dashed p-12 text-center">
        <p className="text-muted-foreground">
          No products found. Try adjusting your filters.
        </p>
      </div>
    )
  }

  return (
    <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  )
}
