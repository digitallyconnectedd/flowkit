import { createClient } from '@/lib/supabase/server'
import { format } from 'date-fns'
import { Mail } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { ExportCsvButton } from './components/export-csv-button'
import type { Subscriber } from '@/lib/types'

export default async function AdminSubscribersPage() {
  const supabase = await createClient()

  const { data: subscribers, count } = await supabase
    .from('subscribers')
    .select('*', { count: 'exact' })
    .order('subscribed_at', { ascending: false })

  const typedSubscribers = (subscribers || []) as Subscriber[]
  const activeCount = typedSubscribers.filter((s) => s.is_active).length

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Subscribers</h1>
          <p className="text-muted-foreground">
            Manage your newsletter subscribers.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span>
              <strong>{activeCount}</strong> active / {count} total
            </span>
          </div>
          <ExportCsvButton subscribers={typedSubscribers} />
        </div>
      </div>

      <div className="mt-6 rounded-lg border bg-card">
        {typedSubscribers.length === 0 ? (
          <div className="p-12 text-center text-muted-foreground">
            No subscribers yet.
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Email</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Subscribed</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {typedSubscribers.map((subscriber) => (
                <TableRow key={subscriber.id}>
                  <TableCell className="font-medium">
                    {subscriber.email}
                  </TableCell>
                  <TableCell>
                    <Badge variant={subscriber.is_active ? 'default' : 'secondary'}>
                      {subscriber.is_active ? 'Active' : 'Unsubscribed'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {format(new Date(subscriber.subscribed_at), 'MMM d, yyyy')}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  )
}
