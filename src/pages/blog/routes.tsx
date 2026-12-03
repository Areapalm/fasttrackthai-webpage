import type { PageRoute } from '../types'
import { BlogPage } from './BlogPage'
import blog from './data/blog.json'
import categoryTravel from './data/category__travel-guides.json'
import categoryVisa from './data/category__visa-guide.json'
import type { BlogListing } from './types'

const listings = [blog, categoryTravel, categoryVisa] as unknown as BlogListing[]

export const blogRoutes: PageRoute[] = listings.map((d) => ({ path: d.path, Component: () => <BlogPage d={d} /> }))
