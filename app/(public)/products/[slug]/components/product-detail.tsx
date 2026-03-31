'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ShoppingCart, Check, ArrowLeft, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useCartStore } from '@/lib/store/cart'
import type { Product, Category } from '@/lib/types'

interface ProductDetailProps {
  product: Product & { category: Category }
}

export function ProductDetail({ product }: ProductDetailProps) {
  const { addItem, isInCart } = useCartStore()
  const inCart = isInCart(product.id)

  const handleAddToCart = () => {
    if (!inCart) {
      addItem({
        id: product.id,
        name: product.name,
        slug: product.slug,
        price_in_cents: product.price_in_cents,
        image_url: product.image_url,
      })
    }
  }

  return (
    <div>
      {/* Breadcrumb */}
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Products
      </Link>

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Product Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="relative aspect-square overflow-hidden rounded-2xl bg-muted"
        >
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
              <span className="text-8xl font-semibold text-primary/20">
                {product.name.charAt(0)}
              </span>
            </div>
          )}
          {product.featured && (
            <Badge className="absolute left-4 top-4 bg-primary text-primary-foreground gap-1">
              <Sparkles className="h-3 w-3" />
              Featured
            </Badge>
          )}
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* Category */}
          <Link href={`/products?category=${product.category.slug}`}>
            <Badge variant="outline" className="hover:bg-accent">
              {product.category.name}
            </Badge>
          </Link>

          {/* Title & Price */}
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-4 text-4xl font-bold text-primary">
            ${(product.price_in_cents / 100).toFixed(2)}
          </p>

          {/* Description */}
          <p className="mt-6 text-muted-foreground leading-relaxed">
            {product.description}
          </p>

          {/* Benefits */}
          <div className="mt-8">
            <h3 className="font-semibold">What&apos;s Included:</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Instant digital download</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Lifetime access to all updates</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Use for personal or commercial projects</span>
              </li>
            </ul>
          </div>

          <Separator className="my-8" />

          {/* Actions */}
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button
              size="lg"
              className="gap-2 flex-1"
              variant={inCart ? 'secondary' : 'default'}
              onClick={handleAddToCart}
            >
              {inCart ? (
                <>
                  <Check className="h-5 w-5" />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart className="h-5 w-5" />
                  Add to Cart
                </>
              )}
            </Button>
            {inCart && (
              <Link href="/cart">
                <Button size="lg" variant="outline" className="w-full">
                  View Cart
                </Button>
              </Link>
            )}
          </div>

          {/* Trust Badges */}
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" />
              Instant download
            </span>
            <span className="flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" />
              Lifetime access
            </span>
            <span className="flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" />
              Free updates
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
