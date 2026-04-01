'use server'

import { headers } from 'next/headers'
import { getStripe } from '@/lib/stripe'
import { createClient } from '@/lib/supabase/server'
import type { Product } from '@/lib/types'

export async function createCheckoutSession(productIds: string[]): Promise<string> {
  const headersList = await headers()
  const origin = headersList.get('origin') || 'http://localhost:3000'
  
  const supabase = await createClient()
  
  // Get current user
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    throw new Error('You must be logged in to checkout')
  }
  
  // Fetch products from database
  const { data: products, error } = await supabase
    .from('products')
    .select('*')
    .in('id', productIds)
    .eq('is_published', true)
  
  if (error || !products || products.length === 0) {
    throw new Error('Products not found')
  }
  
  const typedProducts = products as Product[]
  
  // Create Stripe checkout session
  const session = await getStripe().checkout.sessions.create({
    mode: 'payment',
    customer_email: user.email,
    line_items: typedProducts.map((product) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: product.name,
          description: product.description,
        },
        unit_amount: product.price_in_cents,
      },
      quantity: 1,
    })),
    metadata: {
      user_id: user.id,
      product_ids: productIds.join(','),
    },
    success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/cart`,
  })
  
  if (!session.url) {
    throw new Error('Failed to create checkout session')
  }
  
  return session.url
}
