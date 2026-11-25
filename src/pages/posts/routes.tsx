import type { PageRoute } from '../types'
import { PostPage, type PostData } from './PostPage'
import p0 from './data/bangkok-airport-guide.json'
import p1 from './data/bangkok-vs-phuket-fast-track.json'
import p3 from './data/certificate-of-residence-phuket.json'
import p5 from './data/fast-track-phuket-airport-the-ultimate-guide-to-skipping-queues-in-2026.json'
import p8 from './data/how-long-can-you-stay-in-thailand-in-2026.json'
import p11 from './data/how-to-extend-visa-in-phuket-2026-complete-guide.json'
import p13 from './data/is-fast-track-at-phuket-airport-worth-it-2026-experience.json'
import p15 from './data/phuket-airport-priority-lane-vs-vip-immigration.json'
import p18 from './data/tdac-thailand-2026-how-to-fill-digital-arrival-card.json'

const mk = (p: PostData): PageRoute => ({ path: p.path, Component: () => <PostPage post={p} /> })

export const postRoutes: PageRoute[] = [
  mk(p0 as unknown as PostData),
  mk(p1 as unknown as PostData),
  mk(p3 as unknown as PostData),
  mk(p5 as unknown as PostData),
  mk(p8 as unknown as PostData),
  mk(p11 as unknown as PostData),
  mk(p13 as unknown as PostData),
  mk(p15 as unknown as PostData),
  mk(p18 as unknown as PostData),
]
