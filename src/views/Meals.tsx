import { useRef, useState } from 'react'
import { Check, ChevronRight, Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from '@/components/ui/drawer'
import { CUISINES, LIBRARY, MAX_DAYS, type Day } from '@/data'
import type { Plan } from '@/store'
import { InstallToast } from '@/components/InstallToast'
import { cn } from '@/lib/utils'

const WORDS = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven']

/* the week as a ruled list: one row a day, the day's numeral set large, the row's text opens the Cook screen, Swap opens the sheet.
   The day count sits on the heading line; the cuisine chips live in the sheet, the one place they act. */
export function Meals({ plan, week, isDefault, setDays, swap, toggleCuisine, reset }: {
  plan: Plan
  week: Day[]
  isDefault: boolean
  setDays: (n: number) => void
  swap: (i: number, id: string) => void
  toggleCuisine: (c: string) => void
  reset: () => void
}) {
  const [swapping, setSwapping] = useState<number | null>(null)
  const n = week.length

  return (
    <section aria-labelledby="h-meals" className="space-y-6">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <h1 id="h-meals">This week</h1>
          <div role="group" aria-label="Days" className="flex items-center gap-2">
            <Button variant="outline" size="icon" aria-label="One day fewer" disabled={n <= 1} onClick={() => setDays(n - 1)}><Minus /></Button>
            <output aria-live="polite" className="w-8 text-center font-display text-2xl leading-none font-bold tracking-display tabular-nums text-ink">{n}</output>
            <Button variant="outline" size="icon" aria-label="One day more" disabled={n >= MAX_DAYS} onClick={() => setDays(n + 1)}><Plus /></Button>
          </div>
        </div>
        <p className="lead text-ink-2">{WORDS[n - 1]} low-oxalate {n === 1 ? 'dinner' : 'dinners'}, one a day.</p>
      </div>

      <ol className="border-t border-ink">
        {week.map((d, i) => (
          <li key={i} className="grid grid-cols-[2.5rem_minmax(0,1fr)_1.25rem] grid-rows-[auto_auto] items-start gap-x-3 border-b border-rule py-4 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto_1.25rem]">
            <p className="col-start-1 row-span-2 row-start-1 font-display text-2xl leading-none font-bold tracking-display tabular-nums text-ink">
              <span className="sr-only">Day </span>{i + 1}
            </p>
            <a href={`#day-${i + 1}`} className="group col-start-2 row-start-1 block space-y-1 no-underline">
              <h2 className="max-w-none text-lg decoration-accent decoration-2 underline-offset-4 group-hover:underline">{d.dish}</h2>
              <p className="text-ink-2">{d.taste}</p>
              <p className="text-sm text-ink-2">{d.plate}</p>
            </a>
            <ChevronRight className="col-start-3 row-start-1 mt-1 size-5 text-muted sm:col-start-4 sm:row-span-2 sm:mt-0 sm:self-center" aria-hidden="true" />
            {/* the figures line carries Swap on a phone, so the title keeps the whole column; from 40rem Swap sits beside the title */}
            <div className="col-start-2 row-start-2 mt-2 flex items-center justify-between gap-3 sm:mt-1 sm:block">
              <p className="text-sm text-ink-2 tabular-nums"><b className="font-semibold text-ink">{d.kcal.toLocaleString()}</b> kcal, <b className="font-semibold text-ink">{d.pro} g</b> protein</p>
              <Button variant="outline" className="sm:hidden" onClick={() => setSwapping(i)}>Swap<span className="sr-only"> day {i + 1}</span></Button>
            </div>
            <Button variant="outline" className="col-start-3 row-start-1 hidden self-start sm:inline-flex" onClick={() => setSwapping(i)}>Swap<span className="sr-only"> day {i + 1}</span></Button>
          </li>
        ))}
      </ol>

      <Button variant="link" className="px-0" disabled={isDefault} onClick={reset}>Reset to the standard week</Button>

      <SwapSheet day={swapping} week={week} cuisines={plan.cuisines} toggleCuisine={toggleCuisine} onPick={id => { if (swapping !== null) swap(swapping, id); setSwapping(null) }} onClose={() => setSwapping(null)} />
      <InstallToast />
    </section>
  )
}

/* the sheet: the cuisine chips, then every dish not already in the week grouped by cuisine, the chosen cuisines first; one tap swaps and closes */
function SwapSheet({ day, week, cuisines, toggleCuisine, onPick, onClose }: {
  day: number | null
  week: Day[]
  cuisines: string[]
  toggleCuisine: (c: string) => void
  onPick: (id: string) => void
  onClose: () => void
}) {
  /* the sheet keeps its last day while it slides away, so the title does not blank out mid-animation */
  const last = useRef(0)
  if (day !== null) last.current = day
  const i = last.current
  const taken = new Set(week.map(d => d.id))
  const order = [...cuisines, ...CUISINES.filter(c => !cuisines.includes(c))]
  const out = week[i] ?? week[0]
  const slug = (c: string) => c.replace(/\W+/g, '-')
  return (
    <Drawer open={day !== null} onOpenChange={o => { if (!o) onClose() }}>
      <DrawerContent className="sm:mx-auto sm:max-w-2xl">
        <DrawerHeader className="sm:text-left!">
          <DrawerTitle className="max-w-none">Swap day {i + 1}</DrawerTitle>
          <DrawerDescription>{out.dish} goes out. Tap the dish that goes in, or a cuisine to bring it to the top.</DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-wrap gap-2 px-4 pb-4">
          {CUISINES.map(c => {
            const on = cuisines.includes(c)
            return (
              <button
                key={c}
                type="button"
                aria-pressed={on}
                onClick={() => toggleCuisine(c)}
                className={cn(
                  'inline-flex h-10 items-center gap-1.5 rounded-lg border bg-paper-2 px-3 text-sm text-ink transition-colors duration-(--dur-micro) select-none hover:bg-paper-3 active:translate-y-px',
                  on ? 'border-ink' : 'border-rule',
                )}
              >
                {on && <Check className="size-4 text-accent" aria-hidden="true" />}
                {c}
              </button>
            )
          })}
        </div>
        <div className="min-h-0 overflow-y-auto px-4 pb-2">
          {order.map(c => {
            const options = LIBRARY.filter(d => d.cuisine === c && !taken.has(d.id))
            if (!options.length && !cuisines.includes(c)) return null
            return (
              <section key={c} aria-labelledby={`sw-${slug(c)}`} className="pt-4 first:pt-0">
                <div className="border-b border-ink pb-1"><h3 id={`sw-${slug(c)}`}>{c}</h3></div>
                {options.length ? (
                  <ul>
                    {options.map(d => (
                      <li key={d.id} className="border-b border-rule">
                        <button
                          type="button"
                          aria-labelledby={`sw-${d.id}`}
                          onClick={() => onPick(d.id)}
                          className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-0.5 py-3 text-left transition-colors duration-(--dur-micro) hover:bg-paper-2 active:translate-y-px"
                        >
                          <span id={`sw-${d.id}`} className="font-semibold text-ink">{d.dish}</span>
                          <span className="text-sm text-ink-2 tabular-nums"><b className="font-semibold text-ink">{d.kcal.toLocaleString()}</b> kcal, <b className="font-semibold text-ink">{d.pro} g</b> protein</span>
                          <span className="col-span-2 text-ink-2">{d.taste}</span>
                          <span className="col-span-2 text-sm text-ink-2">{d.plate}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="py-3 text-sm text-muted">Nothing left in {c}</p>
                )}
              </section>
            )
          })}
        </div>
        <DrawerFooter>
          <DrawerClose asChild><Button variant="outline">Keep it</Button></DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
