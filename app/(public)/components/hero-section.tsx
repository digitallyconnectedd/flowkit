'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Zap, Clock, Target } from 'lucide-react'
import { Button } from '@/components/ui/button'

const features = [
  { icon: Zap, text: 'Instant downloads' },
  { icon: Clock, text: 'Save hours weekly' },
  { icon: Target, text: 'Proven systems' },
]

const floatingCards = [
  { label: 'Planner', rotate: -12, x: -60, y: 20, delay: 0 },
  { label: 'Dashboard', rotate: 8, x: 50, y: -10, delay: 0.2 },
  { label: 'Tracker', rotate: -5, x: -30, y: 60, delay: 0.4 },
]

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Sage green blob shapes */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-1/4 h-[500px] w-[500px] rounded-full bg-[oklch(0.85_0.08_155)] opacity-20 blur-[120px]" />
        <div className="absolute -right-32 top-1/3 h-[400px] w-[400px] rounded-full bg-[oklch(0.80_0.06_165)] opacity-15 blur-[100px]" />
        <div className="absolute left-1/3 -bottom-20 h-[300px] w-[300px] rounded-full bg-[oklch(0.88_0.05_145)] opacity-20 blur-[80px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left: Copy */}
          <div className="mx-auto max-w-2xl lg:mx-0">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border bg-background/80 backdrop-blur-sm px-4 py-1.5 text-sm">
                <Sparkles className="h-4 w-4 text-primary" />
                <span>New: Notion Dashboard Bundle</span>
              </div>
            </motion.div>

            {/* Headline — Fraunces */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 font-[family-name:var(--font-fraunces)] text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance"
            >
              Work Smarter with{' '}
              <span className="text-primary">Premium Productivity Tools</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty"
            >
              Discover handcrafted templates, Notion dashboards, planners, and swipe files
              designed to transform how you work. Save hours every week with our proven systems.
            </motion.p>

            {/* Two CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-col items-start gap-4 sm:flex-row"
            >
              <Link href="/products">
                <Button size="lg" className="gap-2 h-12 px-6">
                  Browse Products
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/blog">
                <Button variant="outline" size="lg" className="h-12 px-6">
                  Read Our Blog
                </Button>
              </Link>
            </motion.div>

            {/* Feature pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              {features.map((feature) => (
                <div
                  key={feature.text}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <feature.icon className="h-5 w-5 text-primary" />
                  <span>{feature.text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Floating product mockup cards */}
          <div className="relative hidden lg:block">
            <div className="relative mx-auto h-[420px] w-[420px]">
              {floatingCards.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 40, rotate: 0 }}
                  animate={{
                    opacity: 1,
                    y: [card.y, card.y - 12, card.y],
                    rotate: card.rotate,
                    x: card.x,
                  }}
                  transition={{
                    opacity: { duration: 0.6, delay: 0.3 + card.delay },
                    y: {
                      duration: 4 + i * 0.5,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      ease: 'easeInOut',
                      delay: card.delay,
                    },
                    rotate: { duration: 0.6, delay: 0.3 + card.delay },
                    x: { duration: 0.6, delay: 0.3 + card.delay },
                  }}
                  className="absolute left-1/2 top-1/2 w-56 -translate-x-1/2 -translate-y-1/2 rounded-xl border bg-card p-5 shadow-xl shadow-primary/5"
                >
                  <div className="h-28 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5" />
                  <p className="mt-3 font-semibold text-sm">{card.label} Template</p>
                  <p className="mt-1 text-xs text-muted-foreground">Notion • Productivity</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
