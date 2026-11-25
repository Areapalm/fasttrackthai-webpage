// Blog photos live in src/assets/images/blogs/<key>.png; the map below ties each post URL to its file.
const photos = import.meta.glob('../../assets/images/blogs/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }) as Record<string, string>

const KEY: Record<string, string> = {
  '/how-long-can-you-stay-in-thailand-in-2026': 'stay-in-thailand',
  '/phuket-airport-priority-lane-vs-vip-immigration': 'priority-vs-vip',
  '/how-to-extend-visa-in-phuket-2026-complete-guide': 'extend-visa',
  '/certificate-of-residence-phuket': 'certificate-residence',
  '/bangkok-vs-phuket-fast-track': 'bangkok-vs-phuket',
  '/is-fast-track-at-phuket-airport-worth-it-2026-experience': 'worth-it',
  '/bangkok-airport-guide': 'bangkok-airport',
  '/tdac-thailand-2026-how-to-fill-digital-arrival-card': 'tdac',
  '/fast-track-phuket-airport-the-ultimate-guide-to-skipping-queues-in-2026': 'skip-queues',
}

export const blogPhotoFor = (href: string): string | undefined => {
  const key = KEY[href]
  return Object.entries(photos).find(([path]) => path.split('/').pop()?.replace(/\.\w+$/, '') === key)?.[1]
}
