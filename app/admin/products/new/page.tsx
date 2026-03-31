import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { ProductForm } from '../components/product-form'
import type { Category } from '@/lib/types'

export default async function NewProductPage() {
  const supabase = await createClient()
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .order('name')

  return (
    <div>
      <Link
        href="/admin/products"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Products
      </Link>

      <h1 className="text-2xl font-bold tracking-tight">Add Product</h1>
      <p className="text-muted-foreground">Create a new digital product.</p>

      <div className="mt-6 max-w-2xl">
        <ProductForm categories={(categories || []) as Category[]} />
      </div>
    </div>
  )
}
