import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { sendWelcomeEmail } from '@/lib/resend'

export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Please provide a valid email address' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Check if already subscribed
    const { data: existing } = await supabase
      .from('subscribers')
      .select('id, is_active')
      .eq('email', email.toLowerCase())
      .single()

    if (existing) {
      if (existing.is_active) {
        return NextResponse.json(
          { error: 'You are already subscribed' },
          { status: 400 }
        )
      }
      
      // Reactivate subscription
      await supabase
        .from('subscribers')
        .update({ is_active: true })
        .eq('id', existing.id)

      return NextResponse.json({ success: true, message: 'Welcome back!' })
    }

    // Create new subscriber
    const { error } = await supabase
      .from('subscribers')
      .insert({ email: email.toLowerCase() })

    if (error) {
      console.error('Subscribe error:', error)
      return NextResponse.json(
        { error: 'Failed to subscribe. Please try again.' },
        { status: 500 }
      )
    }

    // Send welcome email
    await sendWelcomeEmail({ to: email.toLowerCase() }).catch((err) =>
      console.error('Failed to send welcome email:', err)
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Subscribe error:', error)
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    )
  }
}
