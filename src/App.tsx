import { useEffect } from 'react'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useHash, useOnline, usePeople, usePlan } from '@/store'
import { Meals } from '@/views/Meals'
import { Shop } from '@/views/Shop'
import { Cook } from '@/views/Cook'
import { People } from '@/views/People'

const TABS = [
  { id: 'meals', label: 'Meals', href: '#meals' },
  { id: 'shop', label: 'Shop', href: '#shop' },
  { id: 'cook', label: 'Cook', href: '#day-1' },
  { id: 'people', label: 'People', href: '#people' },
]

export default function App() {
  const hash = useHash() || 'meals'
  const online = useOnline()
  const { people, setPeople, total, factor, ok } = usePeople()
  const planState = usePlan()
  const { week } = planState
  const dayMatch = hash.match(/^day-([1-7])$/)
  const view = dayMatch ? 'cook' : (['meals', 'shop', 'people'].includes(hash) ? hash : 'meals')
  /* a bookmark past the plan (day 5 of a 3-day plan) opens day 1 */
  const day = dayMatch && +dayMatch[1] <= week.length ? +dayMatch[1] - 1 : 0

  useEffect(() => {
    if (matchMedia('(max-width: 639px)').matches) window.scrollTo(0, 0)
  }, [view, day])

  return (
    <>
      <a href="#top" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-(--z-toast) focus:rounded-lg focus:bg-paper focus:px-3 focus:py-2">Skip to content</a>
      {/* the top bar: a wordmark, the offline notice when it applies, and the four tabs on a 1px ink rule */}
      <header className="border-b border-ink bg-paper" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
        <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-6 gap-y-2 px-4 sm:px-6">
          <p className="py-3 font-display text-lg font-bold tracking-display text-ink">Meal prep</p>
          {!online && <Badge variant="out" role="status">Offline, still works</Badge>}
          <Tabs value={view} onValueChange={v => { location.hash = TABS.find(t => t.id === v)?.href ?? '#meals' }} className="sm:ml-auto">
            <TabsList
              aria-label="Sections"
              className="fixed inset-x-0 bottom-0 z-(--z-sticky-nav) flex w-full border-t border-rule bg-paper pb-[env(safe-area-inset-bottom)] sm:static sm:inline-flex sm:w-auto sm:border-0 sm:bg-transparent sm:pb-0"
            >
              {TABS.map(t => (
                <TabsTrigger
                  key={t.id}
                  value={t.id}
                  className="h-14 flex-1 px-1 text-center text-xs leading-tight whitespace-normal after:top-0 after:bottom-auto after:inset-x-4 sm:h-12 sm:flex-none sm:px-3 sm:text-sm sm:after:top-auto sm:after:bottom-0 sm:after:inset-x-3"
                >
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </header>
      <main id="top" className="mx-auto max-w-4xl px-4 pt-6 pb-24 sm:px-6 sm:pt-8 sm:pb-16">
        {view === 'meals' && <Meals {...planState} />}
        {view === 'shop' && <Shop count={people.length} week={week} factor={factor} />}
        {view === 'cook' && <Cook day={day} week={week} people={people} total={total} />}
        {view === 'people' && <People people={people} setPeople={setPeople} total={total} ok={ok} week={week} />}
      </main>
    </>
  )
}
