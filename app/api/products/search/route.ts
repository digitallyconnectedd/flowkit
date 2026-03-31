import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl
    const query = searchParams.get('q')?.trim()
    const category = searchParams.get('category')
    const minPrice = searchParams.get('min')
    const maxPrice = searchParams.get('max')
    const sort = searchParams.get('sort') || 'newest'
    const limit = Math.min(Number(searchParams.get('limit')) || 20, 50)
    const offset = Number(searchParams.get('offset')) || 0

    const supabase = await createClient()

    let dbQuery = supabase
      .from('products')
      .select('*, category:categories(*)', { count: 'exact' })
      .eq('is_published', true)

    // Full-text search
    if (query) {
      dbQuery = dbQuery.textSearch('fts', query, { type: 'websearch' })
    }

    // Category filter
    if (category) {
      dbQuery = dbQuery.eq('categories.slug', category)
    }

    // Price range filters (values in dollars, convert to cents)
    if (minPrice) {
      const minCents = Math.round(Number(minPrice) * 100)
      if (!isNaN(minCents)) {
        dbQuery = dbQuery.gte('price_in_cents', minCents)
      }
    }

    if (maxPrice) {
      const maxCents = Math.round(Number(maxPrice) * 100)
      if (!isNaN(maxCents)) {
        dbQuery = dbQuery.lte('price_in_cents', maxCents)
      }
    }

    // Sorting
    switch (sort) {
      case 'price_asc':
        dbQuery = dbQuery.order('price_in_cents', { ascending: true })
        break
      case 'price_desc':
        dbQuery = dbQuery.order('price_in_cents', { ascending: false })
        break
      case 'popular':
        dbQuery = dbQuery.order('download_count', { ascending: false })
        break
      case 'newest':
      default:
        dbQuery = dbQuery.order('created_at', { ascending: false })
        break
    }

    // Pagination
    dbQuery = dbQuery.range(offset, offset + limit - 1)

    const { data: products, error, count } = await dbQuery

    if (error) {
      console.error('Search error:', error)
      return NextResponse.json(
        { error: 'Search failed' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      products: products || [],
      total: count || 0,
      limit,
      offset,
    })
  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    )
  }
}
