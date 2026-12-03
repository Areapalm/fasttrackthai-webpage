import { AboutPage } from '@/pages/about/AboutPage'
import { blogRoutes } from '@/pages/blog/routes'
import { CancellationPage } from '@/pages/cancellation/CancellationPage'
import { FaqPage } from '@/pages/faq/FaqPage'
import { GreenChannelPage } from '@/pages/green-channel/GreenChannelPage'
import { ServicesHubPage, VisaHubPage } from '@/pages/hubs/HubPage'
import { postRoutes } from '@/pages/posts/routes'
import { PrivacyPage } from '@/pages/privacy/PrivacyPage'
import { serviceRoutes } from '@/pages/services/routes'
import { ReviewsPage } from '@/pages/reviews/ReviewsPage'
import type { PageRoute } from '@/pages/types'
import { visaRoutes } from '@/pages/visa/routes'

/** Every page of the site except the home page. Each route is also served under `/ru` (see router.tsx). */
export const pageRoutes: PageRoute[] = [
  { path: '/about-us', Component: AboutPage },
  { path: '/faq', Component: FaqPage },
  { path: '/reviews', Component: ReviewsPage },
  { path: '/cancellation-policy', Component: CancellationPage },
  { path: '/privacy-policy', Component: PrivacyPage },
  { path: '/phuket-airport-green-channel', Component: GreenChannelPage },
  { path: '/services', Component: ServicesHubPage },
  { path: '/phuket-visa-service', Component: VisaHubPage },
  ...blogRoutes,
  ...serviceRoutes,
  ...visaRoutes,
  ...postRoutes,
]
