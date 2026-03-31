'use client'

import { motion } from 'framer-motion'
import { NewsletterForm } from '@/components/forms/newsletter-form'

export function CTASection() {
  return (
    <section className="bg-primary/5 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight">
            Get Exclusive Productivity Tips
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Join our newsletter for weekly insights, new product announcements, 
            and exclusive discounts. No spam, just pure value.
          </p>
          <div className="mt-8">
            <NewsletterForm />
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Join 10,000+ subscribers. Unsubscribe anytime.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
