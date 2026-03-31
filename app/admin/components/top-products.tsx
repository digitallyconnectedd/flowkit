import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { Product } from '@/lib/types'

export async function TopProducts() {
  const supabase = await createClient()

  // Get top products by order count
  const { data: orderItems } = await supabase
    .from('order_items')
    .select('product_id')

  // Count occurrences
  const productCounts = (orderItems || []).reduce((acc, item) => {
    acc[item.product_id] = (acc[item.product_id] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  // Get top 5 product IDs
  const topProductIds = Object.entries(productCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([id]) => id)

  // Fetch product details
  const { data: products } = topProductIds.length > 0
    ? await supabase
        .from('products')
        .select('*')
        .in('id', topProductIds)
    : { data: [] }

  // Sort by sales
  const sortedProducts = (products as Product[] || []).sort((a, b) => {
    return (productCounts[b.id] || 0) - (productCounts[a.id] || 0)
  })

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Top Products</CardTitle>
        <Link href="/admin/products">
          <Button variant="ghost" size="sm" className="gap-1">
            View All
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        {sortedProducts.length === 0 ? (
          <p className="text-sm text-muted-foreground">No sales yet.</p>
        ) : (
          <div className="space-y-4">
            {sortedProducts.map((product, index) => (
              <div
                key={product.id}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs font-medium">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{product.name}</p>
                    <p className="text-xs text-muted-foreground">
                      ${(product.price_in_cents / 100).toFixed(2)}
                    </p>
                  </div>
                </div>
                <span className="text-sm text-muted-foreground">
                  {productCounts[product.id]} sale{productCounts[product.id] !== 1 ? 's' : ''}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
