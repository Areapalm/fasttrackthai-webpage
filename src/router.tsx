import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router'
import { Layout } from '@/components/Layout'
import { HomePage } from '@/pages/home/HomePage'
import { NotFoundPage } from '@/pages/not-found/NotFoundPage'
import { pageRoutes } from '@/routes'

const rootRoute = createRootRoute({
  component: Layout,
  notFoundComponent: NotFoundPage,
})

// Every page is served twice: `/path` (English) and `/ru/path` (Russian UI, see src/i18n).
const routes = [
  { path: '/', Component: HomePage },
  { path: '/ru', Component: HomePage },
  ...pageRoutes.flatMap((p) => [p, { ...p, path: `/ru${p.path}` }]),
].map((p) => createRoute({ getParentRoute: () => rootRoute, path: p.path, component: p.Component }))

const routeTree = rootRoute.addChildren(routes)

export const router = createRouter({ routeTree, scrollRestoration: true })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
