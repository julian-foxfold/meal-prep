import { useMemo, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { amount, listText, shopRows, type Day, type ShopRow } from '@/data'
import { isTouch, useStored } from '@/store'
import { cn } from '@/lib/utils'

/* the signature: a ruled list by store section, a tick on every row, the count in the basket set large */
export function Shop({ count, week, factor }: { count: number; week: Day[]; factor: (d: Day) => number }) {
  const [ticks, setTicks, ok] = useStored<Record<string, 1>>('mp-ticks', {})
  const groups = useMemo(() => shopRows(week, factor), [week, factor])
  const canShare = typeof navigator.share === 'function' && isTouch()
  const [copied, setCopied] = useState<string | null>(null)
  const all = groups.reduce((n, g) => n + g.rows.length, 0)
  const got = groups.reduce((n, g) => n + g.rows.filter(a => ticks[a.item]).length, 0)

  const tick = (item: string, on: boolean) =>
    setTicks(prev => { const next = { ...prev }; if (on) next[item] = 1; else delete next[item]; return next })

  async function share() {
    const text = listText(groups)
    if (canShare) { try { await navigator.share({ title: 'Shopping list', text }) } catch { /* cancelled */ } return }
    try { await navigator.clipboard.writeText(text); setCopied('Copied') } catch { setCopied('Copy not allowed here') }
    setTimeout(() => setCopied(null), 1800)
  }

  return (
    <section aria-labelledby="h-shop" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 id="h-shop">Shopping list</h1>
          <p className="lead text-ink-2">{week.length === 1 ? 'One day' : `All ${week.length} days`} for {count > 1 ? `${count} people` : 'one person'}. Tick things off as you go; ticks stay on this phone.</p>
        </div>
        <div className="flex w-full gap-2 sm:w-auto">
          <Button variant="outline" className="flex-1 sm:flex-none" disabled={!got} onClick={() => setTicks({})}>Untick all</Button>
          <Button className="flex-1 sm:flex-none" onClick={share}>{copied ?? (canShare ? 'Share list' : 'Copy list')}</Button>
        </div>
      </div>
      {/* the count stays in view while the list scrolls under it, so the aisle always says how far along you are */}
      <div className="sticky top-0 z-(--z-raised) -mx-4 border-b border-rule bg-paper px-4 py-2 sm:mx-0 sm:px-0">
        <p className="font-display tracking-display text-ink">
          <b className={cn('text-3xl font-bold tabular-nums', got > 0 && 'text-accent')}>{got}</b>
          <span className="text-lg font-bold"> of {all} in the basket</span>
        </p>
        {!ok && <p className="text-sm text-error" role="status">Could not save ticks: this browser blocks storage. They last until you close the app.</p>}
      </div>
      <div>
        {groups.map(g => {
          const have = g.rows.filter(a => ticks[a.item]).length
          return (
            <section key={g.cat} aria-labelledby={`cat-${g.cat}`} className="pt-6 first:pt-0">
              <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-2">
                <h2 id={`cat-${g.cat}`}>{g.cat}</h2>
                <p className="text-sm text-muted tabular-nums">{have} of {g.rows.length}</p>
              </div>
              {/* ticked rows drop to the bottom of their section and fold away under one line */}
              <ul>
                {g.rows.filter(a => !ticks[a.item]).map(a => <Row key={a.item} a={a} on={false} tick={tick} />)}
              </ul>
              {have > 0 && (
                <details className="group/done border-b border-rule">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 py-2 text-sm text-muted transition-colors duration-(--dur-micro) select-none hover:text-ink active:translate-y-px [&::-webkit-details-marker]:hidden">
                    <ChevronRight className="size-5 transition-transform duration-(--dur-micro) group-open/done:rotate-90" aria-hidden="true" />
                    {have === 1 ? '1 item in the basket' : `${have} items in the basket`}
                  </summary>
                  <ul className="border-t border-rule">
                    {g.rows.filter(a => ticks[a.item]).map(a => <Row key={a.item} a={a} on tick={tick} />)}
                  </ul>
                </details>
              )}
            </section>
          )
        })}
      </div>
      <p className="text-sm text-muted">Amounts are rounded up so you won’t run short. Weigh meat raw and rice dry.</p>
    </section>
  )
}

function Row({ a, on, tick }: { a: ShopRow; on: boolean; tick: (item: string, on: boolean) => void }) {
  const id = 't-' + a.item.replace(/\W+/g, '-')
  return (
    <li className="border-b border-rule last:border-0">
      <Label htmlFor={id} className="grid min-h-12 cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-2 text-base leading-snug">
        <Checkbox id={id} checked={on} onCheckedChange={v => tick(a.item, v === true)} />
        <span className={cn('transition-colors duration-(--dur-micro)', on ? 'text-muted line-through' : 'text-ink')}>{a.item}</span>
        <span className={cn('text-right font-outlier text-sm tabular-nums', on ? 'text-muted' : 'text-ink-2')}>{amount(a.q, a.u, true)}</span>
      </Label>
    </li>
  )
}
