'use client'

import { User } from '@supabase/supabase-js'
import { motion } from 'framer-motion'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import type { Profile } from '@/lib/types'

interface AccountHeaderProps {
  user: User
  profile: Profile | null
}

export function AccountHeader({ user, profile }: AccountHeaderProps) {
  const displayName = profile?.full_name || user.email?.split('@')[0] || 'User'
  const initials = displayName.charAt(0).toUpperCase()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-4"
    >
      <Avatar className="h-16 w-16">
        <AvatarImage src={profile?.avatar_url || undefined} alt={displayName} />
        <AvatarFallback className="text-xl">{initials}</AvatarFallback>
      </Avatar>
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{displayName}</h1>
        <p className="text-muted-foreground">{user.email}</p>
      </div>
    </motion.div>
  )
}
