import { createClient } from '@/lib/supabase/server'
import { HeroSection } from './components/hero-section'
import { FeaturedProducts } from './components/featured-products'
import { CategoriesSection } from './components/categories-section'
import { TestimonialsSection } from './components/testimonials-section'
import { CTASection } from './components/cta-section'
import type { Product, Category } from '@/lib/types'

export default async function HomePage() {
  const supabase = await createClient()

  const [productsResult, categoriesResult] = await Promise.all([
    supabase
      .from('products')
      .select('*, category:categories(*)')
      .eq('is_published', true)
      .eq('featured', true)
      .order('created_at', { ascending: false })
      .limit(6),
    supabase.from('categories').select('*').order('name'),
  ])

  const featuredProducts = (productsResult.data || []) as (Product & { category: Category })[]
  const categories = (categoriesResult.data || []) as Category[]

  return (
    <>
      <HeroSection />
      <FeaturedProducts products={featuredProducts} />
      <CategoriesSection categories={categories} />
      <TestimonialsSection />
      <CTASection />
    </>
  )
}
