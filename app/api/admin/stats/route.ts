import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    const supabase = await createClient()

    // Verify admin
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (profile?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const now = new Date()
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString()
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString()

    const [
      productsResult,
      ordersResult,
      ordersTodayResult,
      usersResult,
      subscribersResult,
      revenueResult,
      recentOrdersResult,
      dailyRevenueResult,
    ] = await Promise.all([
      supabase
        .from('products')
        .select('id', { count: 'exact', head: true })
        .eq('is_published', true),
      supabase
        .from('orders')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'completed'),
      supabase
        .from('orders')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'completed')
        .gte('created_at', todayStart),
      supabase
        .from('profiles')
        .select('id', { count: 'exact', head: true }),
      supabase
        .from('subscribers')
        .select('id', { count: 'exact', head: true })
        .eq('is_active', true),
      supabase
        .from('orders')
        .select('total_in_cents')
        .eq('status', 'completed'),
      supabase
        .from('orders')
        .select('id, email, total_in_cents, status, created_at')
        .eq('status', 'completed')
        .order('created_at', { ascending: false })
        .limit(10),
      supabase
        .from('orders')
        .select('total_in_cents, created_at')
        .eq('status', 'completed')
        .gte('created_at', thirtyDaysAgo)
        .order('created_at', { ascending: true }),
    ])

    // Calculate total revenue
    const totalRevenue = (revenueResult.data || []).reduce(
      (sum: number, order: { total_in_cents: number }) => sum + (order.total_in_cents || 0),
      0
    )

    // Aggregate daily revenue for the chart
    const dailyRevenue: Record<string, number> = {}
    for (const order of dailyRevenueResult.data || []) {
      const day = order.created_at.slice(0, 10)
      dailyRevenue[day] = (dailyRevenue[day] || 0) + order.total_in_cents
    }

    const revenueChart = Object.entries(dailyRevenue).map(([date, amount]) => ({
      date,
      revenue: amount,
    }))

    return NextResponse.json({
      totalProducts: productsResult.count || 0,
      totalOrders: ordersResult.count || 0,
      ordersToday: ordersTodayResult.count || 0,
      totalUsers: usersResult.count || 0,
      totalSubscribers: subscribersResult.count || 0,
      totalRevenue,
      recentOrders: recentOrdersResult.data || [],
      revenueChart,
    })
  } catch (error) {
    console.error('Admin stats error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    )
  }
}
