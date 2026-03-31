'use client'

import { motion } from 'framer-motion'
import { Package, Users, DollarSign, CalendarCheck, TrendingUp, TrendingDown } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface DashboardStatsProps {
  stats: {
    totalProducts: number
    totalOrders: number
    ordersToday: number
    totalUsers: number
    totalSubscribers: number
    totalRevenue: number
    previousRevenue?: number
    previousOrdersToday?: number
    previousProducts?: number
    previousUsers?: number
  }
}

function calcChange(current: number, previous: number | undefined): number | null {
  if (previous === undefined || previous === 0) return null
  return Math.round(((current - previous) / previous) * 100)
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  const statItems = [
    {
      title: 'Total Revenue',
      value: `$${(stats.totalRevenue / 100).toFixed(2)}`,
      icon: DollarSign,
      gradient: 'from-primary/8 to-primary/2',
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary',
      change: calcChange(stats.totalRevenue, stats.previousRevenue),
    },
    {
      title: 'Orders Today',
      value: stats.ordersToday.toString(),
      icon: CalendarCheck,
      gradient: 'from-emerald-500/8 to-emerald-500/2',
      iconBg: 'bg-emerald-100 dark:bg-emerald-500/15',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      change: calcChange(stats.ordersToday, stats.previousOrdersToday),
    },
    {
      title: 'Active Products',
      value: stats.totalProducts.toString(),
      icon: Package,
      gradient: 'from-blue-500/8 to-blue-500/2',
      iconBg: 'bg-blue-100 dark:bg-blue-500/15',
      iconColor: 'text-blue-600 dark:text-blue-400',
      change: calcChange(stats.totalProducts, stats.previousProducts),
    },
    {
      title: 'Total Users',
      value: stats.totalUsers.toString(),
      icon: Users,
      gradient: 'from-orange-500/8 to-orange-500/2',
      iconBg: 'bg-orange-100 dark:bg-orange-500/15',
      iconColor: 'text-orange-600 dark:text-orange-400',
      change: calcChange(stats.totalUsers, stats.previousUsers),
    },
  ]

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {statItems.map((item, index) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className={`bg-gradient-to-br ${item.gradient} border`}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {item.title}
              </CardTitle>
              <div className={`rounded-md p-2 ${item.iconBg}`}>
                <item.icon className={`h-4 w-4 ${item.iconColor}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2">
                <p className="text-2xl font-bold">{item.value}</p>
                {item.change !== null && (
                  <Badge
                    variant="secondary"
                    className={`mb-0.5 gap-1 text-xs font-medium ${
                      item.change >= 0
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400'
                        : 'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400'
                    }`}
                  >
                    {item.change >= 0 ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {item.change >= 0 ? '+' : ''}{item.change}%
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
