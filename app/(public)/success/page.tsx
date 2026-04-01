import { redirect } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle, Download, ArrowRight } from 'lucide-react'
import { getStripe } from '@/lib/stripe'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import type { Product } from '@/lib/types'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Purchase Complete',
  description: 'Your purchase was successful. Download your products now.',
}

interface SuccessPageProps {
  searchParams: Promise<{ session_id?: string }>
}

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const params = await searchParams
  const sessionId = params.session_id

  if (!sessionId) {
    redirect('/')
  }

  // Retrieve checkout session from Stripe
  let session
  try {
    session = await getStripe().checkout.sessions.retrieve(sessionId, {
      expand: ['line_items'],
    })
  } catch {
    redirect('/')
  }

  if (session.payment_status !== 'paid') {
    redirect('/checkout')
  }

  const supabase = await createClient()
  
  // Get the product IDs from session metadata
  const productIds = session.metadata?.product_ids?.split(',') || []
  const userId = session.metadata?.user_id

  // Check if order already exists
  const { data: existingOrder } = await supabase
    .from('orders')
    .select('id')
    .eq('stripe_checkout_session_id', sessionId)
    .single()

  // Create order if it doesn't exist
  if (!existingOrder && userId && productIds.length > 0) {
    // Fetch products
    const { data: products } = await supabase
      .from('products')
      .select('*')
      .in('id', productIds)

    if (products && products.length > 0) {
      const totalAmount = (products as Product[]).reduce((sum, p) => sum + p.price_in_cents, 0)

      // Create order
      const { data: order } = await supabase
        .from('orders')
        .insert({
          user_id: userId,
          email: session.customer_details?.email || session.customer_email || '',
          stripe_checkout_session_id: sessionId,
          stripe_payment_intent_id: session.payment_intent as string,
          status: 'completed',
          total_in_cents: totalAmount,
        })
        .select()
        .single()

      if (order) {
        // Create order items
        await supabase.from('order_items').insert(
          (products as Product[]).map((product) => ({
            order_id: order.id,
            product_id: product.id,
            price_in_cents: product.price_in_cents,
          }))
        )
      }
    }
  }

  // Fetch purchased products for display
  const { data: purchasedProducts } = await supabase
    .from('products')
    .select('*')
    .in('id', productIds)

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle className="h-10 w-10 text-primary" />
        </div>
        <h1 className="mt-6 text-3xl font-bold tracking-tight">
          Thank you for your purchase!
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Your order has been confirmed. Download your products below.
        </p>
      </div>

      {/* Purchased Products */}
      {purchasedProducts && purchasedProducts.length > 0 && (
        <div className="mt-12">
          <h2 className="text-lg font-semibold">Your Downloads</h2>
          <div className="mt-4 space-y-4">
            {(purchasedProducts as Product[]).map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between rounded-lg border bg-card p-4"
              >
                <div>
                  <h3 className="font-medium">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    ${(product.price_in_cents / 100).toFixed(2)}
                  </p>
                </div>
                {product.file_url ? (
                  <a href={product.file_url} download>
                    <Button className="gap-2">
                      <Download className="h-4 w-4" />
                      Download
                    </Button>
                  </a>
                ) : (
                  <Button disabled>Coming Soon</Button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Next Steps */}
      <div className="mt-12 rounded-lg border bg-muted/30 p-6">
        <h2 className="font-semibold">What&apos;s Next?</h2>
        <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
            Download your products using the buttons above
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
            Access your downloads anytime from your account
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
            Check your email for the receipt and download links
          </li>
        </ul>
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
        <Link href="/account">
          <Button variant="outline" className="w-full sm:w-auto">
            Go to Account
          </Button>
        </Link>
        <Link href="/products">
          <Button className="w-full sm:w-auto gap-2">
            Continue Shopping
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  )
}
