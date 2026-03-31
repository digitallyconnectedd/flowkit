'use client'

import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Subscriber } from '@/lib/types'

interface ExportCsvButtonProps {
  subscribers: Subscriber[]
}

export function ExportCsvButton({ subscribers }: ExportCsvButtonProps) {
  const handleExport = () => {
    const headers = ['Email', 'Status', 'Subscribed At']
    const rows = subscribers.map((s) => [
      s.email,
      s.is_active ? 'Active' : 'Unsubscribed',
      new Date(s.subscribed_at).toISOString(),
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `subscribers-${new Date().toISOString().slice(0, 10)}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Button variant="outline" className="gap-2" onClick={handleExport}>
      <Download className="h-4 w-4" />
      Export CSV
    </Button>
  )
}
