import { Suspense } from 'react'
import { createClient } from '@/lib/supabase/server'
import { ProductsGrid } from './components/products-grid'
import { ProductsFilter } from './components/products-filter'
import { Skeleton } from '@/components/ui/skeleton'
import type { Product, Category } from '@/lib/types'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Products',
  description: 'Browse our collection of premium productivity tools, templates, and digital products.',
}

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string
    q?: string
    sort?: string
    min?: string
    max?: string
  }>
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams
  const supabase = await createClient()

  // Fetch categories
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .order('name')

  // Build products query
  let query = supabase
    .from('products')
    .select('*, category:categories(*)')
    .eq('is_published', true)

  // Filter by category
  if (params.category) {
    const { data: categoryData } = await supabase
      .from('categories')
      .select('id')
      .eq('slug', params.category)
      .single()
    
    if (categoryData) {
      query = query.eq('category_id', categoryData.id)
    }
  }

  // Full-text search
  if (params.q) {
    const searchTerms = params.q.trim().split(/\s+/).join(' & ')
    query = query.textSearch('fts', searchTerms, { config: 'english' })
  }

  // Price range filter
  if (params.min) {
    const minCents = Math.round(parseFloat(params.min) * 100)
    if (!isNaN(minCents)) query = query.gte('price_in_cents', minCents)
  }
  if (params.max) {
    const maxCents = Math.round(parseFloat(params.max) * 100)
    if (!isNaN(maxCents)) query = query.lte('price_in_cents', maxCents)
  }

  // Sort
  switch (params.sort) {
    case 'price-asc':
      query = query.order('price_in_cents', { ascending: true })
      break
    case 'price-desc':
      query = query.order('price_in_cents', { ascending: false })
      break
    case 'popular':
      query = query.order('download_count', { ascending: false })
      break
    case 'newest':
    default:
      query = query.order('created_at', { ascending: false })
      break
  }

  const { data: products } = await query

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Products</h1>
        <p className="mt-2 text-muted-foreground">
          {params.category 
            ? `Browsing ${(categories || []).find((c: Category) => c.slug === params.category)?.name || 'products'}`
            : 'Discover our collection of premium productivity tools'}
        </p>
      </div>

      {/* Filters */}
      <Suspense fallback={<Skeleton className="h-12 w-full" />}>
        <ProductsFilter 
          categories={(categories || []) as Category[]} 
          currentCategory={params.category}
          currentSort={params.sort}
          currentSearch={params.q}
        />
      </Suspense>

      {/* Products Grid */}
      <Suspense fallback={<ProductsGridSkeleton />}>
        <ProductsGrid products={(products || []) as (Product & { category: Category })[]} />
      </Suspense>
    </div>
  )
}

function ProductsGridSkeleton() {
  return (
    <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="rounded-xl border bg-card">
          <Skeleton className="aspect-[4/3] w-full rounded-t-xl" />
          <div className="p-4 space-y-3">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <div className="flex items-center justify-between pt-2">
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-9 w-20" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
