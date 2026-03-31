'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { Search, X } from 'lucide-react'
import { useState, useCallback, useEffect, useRef } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { Category } from '@/lib/types'

interface ProductsFilterProps {
  categories: Category[]
  currentCategory?: string
  currentSort?: string
  currentSearch?: string
}

export function ProductsFilter({
  categories,
  currentCategory,
  currentSort,
  currentSearch,
}: ProductsFilterProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [search, setSearch] = useState(currentSearch || '')
  const [minPrice, setMinPrice] = useState(searchParams.get('min') || '')
  const [maxPrice, setMaxPrice] = useState(searchParams.get('max') || '')
  const debounceRef = useRef<NodeJS.Timeout | null>(null)

  const createQueryString = useCallback(
    (params: Record<string, string | null>) => {
      const newParams = new URLSearchParams(searchParams.toString())
      Object.entries(params).forEach(([key, value]) => {
        if (value === null || value === '') {
          newParams.delete(key)
        } else {
          newParams.set(key, value)
        }
      })
      return newParams.toString()
    },
    [searchParams]
  )

  // Debounced search (300ms)
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      const currentQ = searchParams.get('q') || ''
      if (search !== currentQ) {
        router.push(pathname + '?' + createQueryString({ q: search || null }))
      }
    }, 300)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [search]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleCategoryChange = (slug: string | null) => {
    router.push(pathname + '?' + createQueryString({ category: slug }))
  }

  const handleSortChange = (value: string) => {
    router.push(pathname + '?' + createQueryString({ sort: value === 'newest' ? null : value }))
  }

  const handlePriceFilter = () => {
    router.push(pathname + '?' + createQueryString({
      min: minPrice || null,
      max: maxPrice || null,
    }))
  }

  const clearFilters = () => {
    setSearch('')
    setMinPrice('')
    setMaxPrice('')
    router.push(pathname)
  }

  const hasFilters = currentCategory || currentSearch || currentSort || searchParams.get('min') || searchParams.get('max')

  return (
    <div className="space-y-4">
      {/* Search and Sort */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="pl-9"
          />
        </div>

        <div className="flex items-center gap-3">
          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-2">
              <X className="h-4 w-4" />
              Clear
            </Button>
          )}
          <Select value={currentSort || 'newest'} onValueChange={handleSortChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="popular">Most Popular</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Category Filters + Price Range */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <Badge
            variant={!currentCategory ? 'default' : 'outline'}
            className="cursor-pointer transition-colors hover:bg-primary hover:text-primary-foreground"
            onClick={() => handleCategoryChange(null)}
          >
            All Products
          </Badge>
          {categories.map((category) => (
            <Badge
              key={category.id}
              variant={currentCategory === category.slug ? 'default' : 'outline'}
              className="cursor-pointer transition-colors hover:bg-primary hover:text-primary-foreground"
              onClick={() => handleCategoryChange(category.slug)}
            >
              {category.name}
            </Badge>
          ))}
        </div>

        {/* Price Range */}
        <div className="flex items-end gap-2">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground">Min ($)</Label>
            <Input
              type="number"
              min="0"
              step="1"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="0"
              className="w-20 h-8 text-sm"
            />
          </div>
          <span className="pb-1 text-muted-foreground">–</span>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground">Max ($)</Label>
            <Input
              type="number"
              min="0"
              step="1"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="∞"
              className="w-20 h-8 text-sm"
            />
          </div>
          <Button size="sm" variant="outline" className="h-8" onClick={handlePriceFilter}>
            Apply
          </Button>
        </div>
      </div>
    </div>
  )
}
