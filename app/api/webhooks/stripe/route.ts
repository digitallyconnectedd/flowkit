import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import Stripe from 'stripe'
import { getStripe } from '@/lib/stripe'
import { createClient } from '@/lib/supabase/server'
import { sendPurchaseConfirmation } from '@/lib/resend'
import type { Product } from '@/lib/types'

export async function POST(request: Request) {
  const body = await request.text()
  const headersList = await headers()
  const signature = headersList.get('stripe-signature')

  if (!signature) {
    return NextResponse.json(
      { error: 'Missing stripe-signature header' },
      { status: 400 }
    )
  }

  let event: Stripe.Event

  try {
    event = getStripe().webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json(
      { error: 'Webhook signature verification failed' },
      { status: 400 }
    )
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session

      if (session.payment_status === 'paid') {
        const supabase = await createClient()
        
        const productIds = session.metadata?.product_ids?.split(',') || []
        const userId = session.metadata?.user_id

        if (!userId || productIds.length === 0) {
          console.error('Missing metadata in checkout session')
          break
        }

        // Check if order already exists
        const { data: existingOrder } = await supabase
          .from('orders')
          .select('id')
          .eq('stripe_checkout_session_id', session.id)
          .single()

        if (existingOrder) {
          // Order already processed
          break
        }

        // Fetch products
        const { data: products } = await supabase
          .from('products')
          .select('*')
          .in('id', productIds)

        if (!products || products.length === 0) {
          console.error('Products not found')
          break
        }

        const typedProducts = products as Product[]
        const totalAmount = typedProducts.reduce((sum, p) => sum + p.price_in_cents, 0)

        // Create order
        const { data: order, error: orderError } = await supabase
          .from('orders')
          .insert({
            user_id: userId,
            email: session.customer_details?.email || session.customer_email || '',
            stripe_checkout_session_id: session.id,
            stripe_payment_intent_id: session.payment_intent as string,
            status: 'completed',
            total_in_cents: totalAmount,
          })
          .select()
          .single()

        if (orderError) {
          console.error('Failed to create order:', orderError)
          break
        }

        // Create order items
        const { error: itemsError } = await supabase
          .from('order_items')
          .insert(
            typedProducts.map((product) => ({
              order_id: order.id,
              product_id: product.id,
              price_in_cents: product.price_in_cents,
            }))
          )

        if (itemsError) {
          console.error('Failed to create order items:', itemsError)
        }

        // Send purchase confirmation email
        const customerEmail = session.customer_details?.email || session.customer_email
        if (customerEmail) {
          const siteUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://flowkit.app'
          await sendPurchaseConfirmation({
            to: customerEmail,
            customerName: session.customer_details?.name || 'there',
            productNames: typedProducts.map((p) => p.name),
            downloadLinks: typedProducts
              .filter((p) => p.file_url)
              .map((p) => ({
                name: p.name,
                url: p.file_url!,
              })),
          }).catch((err) => console.error('Failed to send confirmation email:', err))
        }
      }
      break
    }

    case 'payment_intent.payment_failed': {
      const paymentIntent = event.data.object as Stripe.PaymentIntent
      console.error('Payment failed:', paymentIntent.id)
      break
    }

    default:
      console.log(`Unhandled event type: ${event.type}`)
  }

  return NextResponse.json({ received: true })
}
