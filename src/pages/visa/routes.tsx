import type { PageRoute } from '../types'
import { VisaPage, type VisaData } from './VisaPage'
import dtv from './data/dtv-visa-thailand.json'
import retirement from './data/retirement-visa-thailand.json'
import edu from './data/education-visa-thailand.json'
import visaRun from './data/visa-run-border-run.json'
import metv from './data/multiple-entry-tourist-visa-metv.json'

const mk = (d: unknown, heroKey: string) => () => <VisaPage data={d as VisaData} heroKey={heroKey} />

export const visaRoutes: PageRoute[] = [
  { path: '/phuket-visa-service/dtv-visa-thailand', Component: mk(dtv, 'dtv') },
  { path: '/phuket-visa-service/retirement-visa-thailand', Component: mk(retirement, 'retirement') },
  { path: '/phuket-visa-service/education-visa-thailand', Component: mk(edu, 'education') },
  { path: '/phuket-visa-service/visa-run-border-run', Component: mk(visaRun, 'visa-run') },
  { path: '/phuket-visa-service/multiple-entry-tourist-visa-metv', Component: mk(metv, 'metv') },
]
