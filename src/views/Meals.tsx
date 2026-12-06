import { ChevronRight } from 'lucide-react'
import { DAYS } from '@/data'
import { InstallToast } from '@/components/InstallToast'

/* the week as a ruled list: one row a day, the day's numeral set large, the whole row opens the Cook screen */
export function Meals({ count }: { count: number }) {
  return (
    <section aria-labelledby="h-meals" className="space-y-6">
      <div className="space-y-2">
        <h1 id="h-meals">This week</h1>
        <p className="lead text-ink-2">
          Five low-oxalate dinners, one a day. The figures are for one 1,750-calorie day; the batch scales for {count > 1 ? `all ${count} of you` : 'you'} on the Cook tab.
        </p>
      </div>
      <ol className="border-t border-ink">
        {DAYS.map((d, i) => (
          <li key={d.dish} className="border-b border-rule">
            <a
              href={`#day-${i + 1}`}
              className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] grid-rows-[auto_auto] items-start gap-x-3 py-4 no-underline sm:grid-cols-[3.5rem_minmax(0,1fr)_auto]"
            >
              <h2 className="col-start-2 row-start-1 max-w-none text-lg decoration-accent decoration-2 underline-offset-4 group-hover:underline">{d.dish}</h2>
              <p className="col-start-1 row-span-2 row-start-1 font-display text-2xl leading-none font-bold tracking-display tabular-nums text-ink">
                <span className="sr-only">Day </span>{i + 1}
              </p>
              <ChevronRight className="col-start-3 row-start-1 mt-0.5 size-5 text-muted" aria-hidden="true" />
              <div className="col-start-2 row-start-2 mt-1 space-y-1">
                <p className="text-ink-2">{d.taste}</p>
                <p className="text-sm text-muted">{d.plate}</p>
                <p className="pt-1 text-sm text-ink-2 tabular-nums"><b className="font-semibold text-ink">{d.kcal.toLocaleString()}</b> kcal, <b className="font-semibold text-ink">{d.pro} g</b> protein</p>
              </div>
            </a>
          </li>
        ))}
      </ol>
      <InstallToast />
    </section>
  )
}
