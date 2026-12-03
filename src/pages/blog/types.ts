export interface BlogCard {
  title: string
  href: string
  alt: string
  date: string
  category: string
  excerpt: string
}

export interface BlogListing {
  path: string
  metaTitle: string
  title: string
  subtitle?: string
  intro?: string
  cards: BlogCard[]
  filters: string[]
  filterHrefs: string[]
  active: string
}
