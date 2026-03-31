'use client'

import { motion } from 'framer-motion'
import { ProductCard } from '@/components/products/product-card'
import type { Product, Category } from '@/lib/types'

interface RelatedProductsProps {
  products: (Product & { category: Category })[]
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="mt-20"
    >
      <h2 className="text-2xl font-bold tracking-tight">Related Products</h2>
      <p className="mt-2 text-muted-foreground">
        You might also like these productivity tools.
      </p>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </motion.section>
  )
}
