import type { RouteComponent } from '@tanstack/react-router'

/** A page of the site: URL path (English, without the /ru prefix) + the component rendering it. */
export interface PageRoute {
  path: string
  Component: RouteComponent
}
