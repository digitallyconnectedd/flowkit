'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Check, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useCartStore } from '@/lib/store/cart'
import type { Product, Category } from '@/lib/types'

interface ProductCardProps {
  product: Product & { category?: Category }
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem, isInCart } = useCartStore()
  const inCart = isInCart(product.id)
  const [justAdded, setJustAdded] = useState(false)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!inCart) {
      addItem({
        id: product.id,
        name: product.name,
        slug: product.slug,
        price_in_cents: product.price_in_cents,
        image_url: product.image_url,
      })
      setJustAdded(true)
      setTimeout(() => setJustAdded(false), 1500)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link href={`/products/${product.slug}`}>
        <div className="group relative overflow-hidden rounded-xl border bg-card transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2">
          {/* Cover Image */}
          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
            {product.image_url ? (
              <Image
                src={product.image_url}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
                <span className="text-4xl font-semibold text-primary/20">
                  {product.name.charAt(0)}
                </span>
              </div>
            )}

            {/* Category Badge */}
            {product.category && (
              <Badge variant="secondary" className="absolute left-3 top-3 bg-background/80 backdrop-blur-sm text-xs">
                {product.category.name}
              </Badge>
            )}

            {product.featured && (
              <Badge className="absolute right-3 top-3 bg-primary text-primary-foreground">
                Featured
              </Badge>
            )}

            {/* Quick-view overlay on hover */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/20">
              <motion.div
                initial={false}
                animate={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <Button size="sm" variant="secondary" className="gap-2 shadow-lg backdrop-blur-sm pointer-events-none">
                  <Eye className="h-4 w-4" />
                  Quick View
                </Button>
              </motion.div>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <h3 className="font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {product.description}
            </p>

            {/* Price & Add to Cart */}
            <div className="mt-4 flex items-center justify-between">
              <span className="text-lg font-bold">${(product.price_in_cents / 100).toFixed(2)}</span>

              <AnimatePresence mode="wait">
                {justAdded ? (
                  <motion.div
                    key="added"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  >
                    <Button size="sm" variant="secondary" className="gap-2 pointer-events-none">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                      >
                        <Check className="h-4 w-4 text-success" />
                      </motion.div>
                      Added!
                    </Button>
                  </motion.div>
                ) : inCart ? (
                  <motion.div
                    key="in-cart"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                  >
                    <Button size="sm" variant="secondary" className="gap-2">
                      <Check className="h-4 w-4" />
                      In Cart
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="add"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button size="sm" onClick={handleAddToCart} className="gap-2">
                      <ShoppingCart className="h-4 w-4" />
                      Add to Cart
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
