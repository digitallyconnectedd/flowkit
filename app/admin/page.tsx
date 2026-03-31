import { createClient } from '@/lib/supabase/server'
import { DashboardStats } from './components/dashboard-stats'
import { RecentOrders } from './components/recent-orders'
import { TopProducts } from './components/top-products'
import { RevenueChart } from './components/revenue-chart'
import type { Order, Profile, Product } from '@/lib/types'

export default async function AdminDashboardPage() {
  const supabase = await createClient()

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  // Fetch statistics
  const [
    { count: totalProducts },
    { count: totalOrders },
    { count: totalUsers },
    { count: totalSubscribers },
    { data: recentOrders },
    { data: completedOrders },
    { count: ordersToday },
  ] = await Promise.all([
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'completed'),
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
    supabase.from('subscribers').select('*', { count: 'exact', head: true }).eq('is_active', true),
    supabase
      .from('orders')
      .select('*, profile:profiles(*)')
      .eq('status', 'completed')
      .order('created_at', { ascending: false })
      .limit(5),
    supabase
      .from('orders')
      .select('total_in_cents, created_at')
      .eq('status', 'completed'),
    supabase
      .from('orders')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'completed')
      .gte('created_at', today.toISOString()),
  ])

  const revenue = (completedOrders || []).reduce((sum, o) => sum + (o.total_in_cents || 0), 0)

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
      <p className="text-muted-foreground">Welcome to the FlowKit admin panel.</p>

      {/* Stats */}
      <DashboardStats
        stats={{
          totalProducts: totalProducts || 0,
          totalOrders: totalOrders || 0,
          ordersToday: ordersToday || 0,
          totalUsers: totalUsers || 0,
          totalSubscribers: totalSubscribers || 0,
          totalRevenue: revenue,
        }}
      />

      {/* Revenue Chart */}
      <div className="mt-8">
        <RevenueChart orders={completedOrders || []} />
      </div>

      {/* Recent Orders & Top Products */}
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <RecentOrders orders={(recentOrders || []) as (Order & { profile: Profile })[]} />
        <TopProducts />
      </div>
    </div>
  )
}
