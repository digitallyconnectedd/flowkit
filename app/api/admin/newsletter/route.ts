import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { sendNewsletter } from '@/lib/resend'

export async function POST(request: Request) {
  try {
    const supabase = await createClient()

    // Verify admin role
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

    const { subject, content } = await request.json()

    if (!subject || !content) {
      return NextResponse.json(
        { error: 'Subject and content are required' },
        { status: 400 }
      )
    }

    // Fetch active subscribers
    const { data: subscribers } = await supabase
      .from('subscribers')
      .select('email')
      .eq('is_active', true)

    if (!subscribers || subscribers.length === 0) {
      return NextResponse.json(
        { error: 'No active subscribers found' },
        { status: 400 }
      )
    }

    const emails = subscribers.map((s: { email: string }) => s.email)
    await sendNewsletter({ to: emails, subject, content })

    return NextResponse.json({
      success: true,
      sent: emails.length,
    })
  } catch (error) {
    console.error('Newsletter error:', error)
    return NextResponse.json(
      { error: 'Failed to send newsletter' },
      { status: 500 }
    )
  }
}
