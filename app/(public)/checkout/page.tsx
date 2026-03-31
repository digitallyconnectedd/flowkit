'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Loader2, ShoppingBag, Lock } from 'lucide-react'
import { useCartStore } from '@/lib/store/cart'
import { createCheckoutSession } from './actions'

export default function CheckoutPage() {
  const router = useRouter()
  const { items } = useCartStore()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (items.length === 0) {
      router.push('/cart')
      return
    }

    const initCheckout = async () => {
      try {
        const url = await createCheckoutSession(items.map(item => item.id))
        // Redirect to Stripe hosted checkout
        window.location.href = url
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to start checkout')
      }
    }

    initCheckout()
  }, [items, router])

  if (items.length === 0) {
    return null
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
            <ShoppingBag className="h-8 w-8 text-destructive" />
          </div>
          <h1 className="mt-6 text-xl font-semibold">Checkout Error</h1>
          <p className="mt-2 text-muted-foreground">{error}</p>
          <button
            onClick={() => router.push('/cart')}
            className="mt-4 text-primary hover:underline"
          >
            Return to cart
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center"
      >
        <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Redirecting to checkout...</p>
        <div className="mt-2 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Lock className="h-3 w-3" />
          Secure checkout powered by Stripe
        </div>
      </motion.div>
    </div>
  )
}
