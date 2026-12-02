import { createRootRoute, createRoute, createRouter, lazyRouteComponent } from '@octanejs/tanstack-router/compiled'

const appRoute = lazyRouteComponent(() => import('./App.btsx'))

function createAppRouteTree() {
  const rootRoute = createRootRoute({
    component: appRoute,
    notFoundComponent: lazyRouteComponent(() => import('./pages/404.btsx'))
  })

  const dashboardRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: lazyRouteComponent(() => import('./pages/TodosPage.btsx'))
  })

  const textRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/text',
    component: lazyRouteComponent(() => import('./pages/TextPage.btsx'))
  })

  const voiceRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/voice',
    component: lazyRouteComponent(() => import('./pages/VoicePage.btsx'))
  })

  return rootRoute.addChildren([dashboardRoute, textRoute, voiceRoute])
}

const routeTree = createAppRouteTree()

export const router = createRouter({ defaultPreload: 'intent', routeTree, scrollRestoration: true })

declare module '@tanstack/router-core' {
  interface Register {
    router: typeof router
  }
}
