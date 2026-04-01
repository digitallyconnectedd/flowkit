import { Resend } from 'resend'

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    throw new Error('Missing RESEND_API_KEY environment variable')
  }
  return new Resend(apiKey)
}

const FROM_EMAIL = process.env.EMAIL_FROM || 'FlowKit <noreply@flowkit.app>'

export async function sendPurchaseConfirmation({
  to,
  customerName,
  productNames,
  downloadLinks,
}: {
  to: string
  customerName: string
  productNames: string[]
  downloadLinks: { name: string; url: string }[]
}) {
  const { data, error } = await getResendClient().emails.send({
    from: FROM_EMAIL,
    to,
    subject: 'Your FlowKit Purchase - Download Links Inside',
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #18181b;">Thank you for your purchase, ${customerName}!</h1>
        <p style="color: #52525b;">Your order has been completed successfully. Here are your downloads:</p>
        <div style="background: #f4f4f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          ${downloadLinks.map(link => `
            <div style="margin-bottom: 12px;">
              <strong style="color: #18181b;">${link.name}</strong><br/>
              <a href="${link.url}" style="display: inline-block; margin-top: 6px; padding: 8px 16px; background: #18181b; color: #fff; text-decoration: none; border-radius: 6px;">Download Now</a>
            </div>
          `).join('')}
        </div>
        <p style="color: #52525b; font-size: 14px;">
          You can also access your downloads anytime from your <a href="${process.env.NEXT_PUBLIC_APP_URL || 'https://flowkit.app'}/account" style="color: #2563eb;">account dashboard</a>.
        </p>
        <p style="color: #a1a1aa; font-size: 12px; margin-top: 40px;">
          FlowKit - Digital Productivity Tools
        </p>
      </div>
    `,
  })

  return { data, error }
}

export async function sendWelcomeEmail({
  to,
  name,
}: {
  to: string
  name?: string
}) {
  const { data, error } = await getResendClient().emails.send({
    from: FROM_EMAIL,
    to,
    subject: 'Welcome to FlowKit Newsletter',
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #18181b;">Welcome to FlowKit!</h1>
        <p style="color: #52525b;">
          ${name ? `Hi ${name}, ` : ''}Thanks for subscribing to our newsletter.
        </p>
        <p style="color: #52525b;">
          You'll receive weekly productivity tips, exclusive discounts, and early access to new products.
        </p>
        <p style="color: #a1a1aa; font-size: 12px; margin-top: 40px;">
          FlowKit - Digital Productivity Tools
        </p>
      </div>
    `,
  })

  return { data, error }
}

export async function sendNewsletter({
  to,
  subject,
  content,
}: {
  to: string[]
  subject: string
  content: string
}) {
  // Resend supports batch sending up to 100 emails at a time
  const batchSize = 100
  const results = []

  for (let i = 0; i < to.length; i += batchSize) {
    const batch = to.slice(i, i + batchSize)
    const emails = batch.map((email) => ({
      from: FROM_EMAIL,
      to: email,
      subject,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          ${content}
          <hr style="border: none; border-top: 1px solid #e4e4e7; margin: 32px 0;" />
          <p style="color: #a1a1aa; font-size: 12px;">
            FlowKit - Digital Productivity Tools<br/>
            <a href="${process.env.NEXT_PUBLIC_APP_URL || 'https://flowkit.app'}" style="color: #a1a1aa;">Unsubscribe</a>
          </p>
        </div>
      `,
    }))

    const result = await getResendClient().batch.send(emails)
    results.push(result)
  }

  return results
}
