import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
  id: string
  name: string
  slug: string
  price_in_cents: number
  image_url: string | null
}

interface CartState {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (id: string) => void
  clearCart: () => void
  isInCart: (id: string) => boolean
  getTotalPrice: () => number
  getTotalItems: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (item) => {
        const { items } = get()
        // Don't add duplicates for digital products
        if (!items.find(i => i.id === item.id)) {
          set({ items: [...items, item] })
        }
      },
      
      removeItem: (id) => {
        set({ items: get().items.filter(item => item.id !== id) })
      },
      
      clearCart: () => {
        set({ items: [] })
      },
      
      isInCart: (id) => {
        return get().items.some(item => item.id === id)
      },
      
      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + item.price_in_cents, 0)
      },
      
      getTotalItems: () => {
        return get().items.length
      },
    }),
    {
      name: 'flowkit-cart',
    }
  )
)
