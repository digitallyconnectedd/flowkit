export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  created_at: string
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string | null
  short_description: string | null
  price_in_cents: number
  compare_at_price: number | null
  category_id: string | null
  image_url: string | null
  file_url: string | null
  is_published: boolean
  featured: boolean
  download_count: number
  created_at: string
  updated_at: string
  category?: Category
}

export interface Profile {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  role: 'user' | 'admin'
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  user_id: string | null
  email: string
  stripe_checkout_session_id: string | null
  stripe_payment_intent_id: string | null
  total_in_cents: number
  status: 'pending' | 'completed' | 'failed' | 'refunded'
  created_at: string
  updated_at: string
  items?: OrderItem[]
  profile?: Profile
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  price_in_cents: number
  created_at: string
  product?: Product
}

export interface Subscriber {
  id: string
  email: string
  subscribed_at: string
  unsubscribed_at: string | null
  is_active: boolean
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  content: string | null
  excerpt: string | null
  cover_image_url: string | null
  author_id: string | null
  is_published: boolean
  published_at: string | null
  created_at: string
  updated_at: string
  author?: Profile
}

export interface Review {
  id: string
  product_id: string
  user_id: string
  rating: number
  comment: string | null
  created_at: string
  product?: Product
  profile?: Profile
}
