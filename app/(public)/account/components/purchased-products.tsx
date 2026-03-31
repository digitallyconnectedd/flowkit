'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Download, ExternalLink, Package } from 'lucide-react'
import { format } from 'date-fns'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { Order, OrderItem, Product } from '@/lib/types'

interface PurchasedProductsProps {
  orders: (Order & { items: (OrderItem & { product: Product })[] })[]
}

export function PurchasedProducts({ orders }: PurchasedProductsProps) {
  // Flatten all products from all orders
  const allProducts = orders.flatMap(order => 
    order.items.map(item => ({
      ...item.product,
      purchasedAt: order.created_at,
      priceAtPurchase: item.price_in_cents,
    }))
  )

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Your Products</h2>
          <p className="text-muted-foreground">
            Download your purchased productivity tools
          </p>
        </div>
        <Badge variant="secondary" className="gap-1">
          <Package className="h-3 w-3" />
          {allProducts.length} product{allProducts.length !== 1 ? 's' : ''}
        </Badge>
      </div>

      {allProducts.length === 0 ? (
        <div className="mt-6 rounded-lg border border-dashed p-8 text-center">
          <Package className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 font-medium">No purchases yet</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Browse our products and find the perfect productivity tools.
          </p>
          <Link href="/products">
            <Button className="mt-4">Browse Products</Button>
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {allProducts.map((product, index) => (
            <motion.div
              key={`${product.id}-${index}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="flex items-center gap-4 rounded-lg border bg-card p-4"
            >
              {/* Image */}
              <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                {product.image_url ? (
                  <Image
                    src={product.image_url}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <span className="text-lg font-semibold text-muted-foreground/50">
                      {product.name.charAt(0)}
                    </span>
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <h3 className="font-medium truncate">{product.name}</h3>
                <p className="text-sm text-muted-foreground">
                  Purchased {format(new Date(product.purchasedAt), 'MMM d, yyyy')}
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <Link href={`/products/${product.slug}`}>
                  <Button variant="ghost" size="sm" className="gap-1">
                    <ExternalLink className="h-4 w-4" />
                    <span className="hidden sm:inline">View</span>
                  </Button>
                </Link>
                {product.file_url && (
                  <a href={product.file_url} download>
                    <Button size="sm" className="gap-1">
                      <Download className="h-4 w-4" />
                      <span className="hidden sm:inline">Download</span>
                    </Button>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.section>
  )
}
