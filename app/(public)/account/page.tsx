import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { AccountHeader } from './components/account-header'
import { PurchasedProducts } from './components/purchased-products'
import { AccountSettings } from './components/account-settings'
import type { Order, OrderItem, Product } from '@/lib/types'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Account',
  description: 'Manage your account, view purchases, and download products.',
}

export default async function AccountPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login?redirect=/account')
  }

  // Fetch user profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  // Fetch user's orders with items and products
  const { data: orders } = await supabase
    .from('orders')
    .select(`
      *,
      items:order_items(
        *,
        product:products(*)
      )
    `)
    .eq('user_id', user.id)
    .eq('status', 'completed')
    .order('created_at', { ascending: false })

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <AccountHeader 
        user={user} 
        profile={profile} 
      />
      
      <div className="mt-12 space-y-12">
        <PurchasedProducts 
          orders={(orders || []) as (Order & { items: (OrderItem & { product: Product })[] })[]} 
        />
        <AccountSettings user={user} />
      </div>
    </div>
  )
}
