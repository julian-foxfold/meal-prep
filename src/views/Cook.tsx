import { Progress } from '@/components/ui/progress'
import { CATS, amount, type Day } from '@/data'
import type { Person } from '@/store'
import { cn } from '@/lib/utils'

const nice = (x: number) => (Math.round(x * 2) / 2).toString().replace('.5', '½').replace(/^0½/, '½')

/* one day: the dish, the batch in figures, the scaled ingredients, the split by calories, the method as numbered stages */
export function Cook({ day, week, people, total }: { day: number; week: Day[]; people: Person[]; total: number }) {
  const d = week[day]
  const f = total / d.kcal
  return (
    <section aria-labelledby="h-cook" className="space-y-8">
      <nav aria-label="Days" className="flex flex-wrap gap-2">
        {week.map((x, j) => (
          <a
            key={j}
            href={`#day-${j + 1}`}
            aria-current={j === day ? 'page' : undefined}
            className={cn(
              'inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-sm no-underline transition-colors duration-(--dur-micro) active:translate-y-px',
              j === day ? 'border-ink bg-ink text-paper' : 'border-rule bg-paper-2 text-ink hover:bg-paper-3',
            )}
          >
            <b className="font-display text-base font-bold tabular-nums"><span className="sr-only">Day </span>{j + 1}</b><span className="font-normal">{x.cuisine}</span>
          </a>
        ))}
      </nav>
      <div className="space-y-2">
        <h1 id="h-cook" className="max-w-[28ch]">{d.dish}</h1>
        <p className="lead text-ink-2">Day {day + 1}. {d.taste}. Cook it all in one batch, then split it on the scale.</p>
      </div>
      {/* three figures on a well: rows on a phone, tiles from 40rem */}
      <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-card border border-rule bg-rule sm:grid-cols-3">
        {[
          ['Batch', total.toLocaleString(), 'kcal'],
          ['Scale', nice(f) + '×', 'the base recipe'],
          ['Eating', String(people.length), people.length === 1 ? 'person' : 'people'],
        ].map(([label, figure, unit]) => (
          <div key={label} className="flex items-baseline justify-between gap-4 bg-paper-2 px-4 py-3 sm:block sm:p-4">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="font-display text-xl font-bold tracking-display tabular-nums whitespace-nowrap sm:mt-1 sm:text-2xl">{figure} <span className="text-sm font-normal tracking-normal text-ink-2">{unit}</span></dd>
          </div>
        ))}
      </dl>
      <div className="grid items-start gap-x-8 gap-y-8 md:grid-cols-[1.1fr_1fr]">
        <section aria-labelledby="h-ing" className="md:row-span-2">
          <div className="border-b border-ink pb-2"><h2 id="h-ing">Ingredients</h2></div>
          <ul>
            {CATS.flatMap(c => d.ing.filter(x => x.cat === c)).map(x => (
              <li key={x.item} className="flex items-baseline justify-between gap-4 border-b border-rule py-2.5">
                <span className="text-ink">{x.item}</span>
                <span className="shrink-0 font-outlier text-sm tabular-nums text-ink-2">{amount(x.q * f, x.u)}</span>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="h-split" className="space-y-5 rounded-card border border-rule bg-paper-2 p-4 sm:p-5">
          <div className="space-y-1">
            <h2 id="h-split">Split the batch</h2>
            <p className="text-sm text-ink-2">Weigh everything once it’s cooked, then each person takes their share of each part.</p>
          </div>
          {people.map(p => {
            const k = +p.kcal || 0, s = total ? k / total : 0
            return (
              <div key={p.id} className="space-y-2">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold text-ink">{p.name || 'Unnamed'}</span>
                  <span className="font-display text-2xl leading-none font-bold tracking-display tabular-nums text-ink">{Math.round(s * 100)}%</span>
                </div>
                <Progress value={s * 100} aria-label={`${p.name || 'Unnamed'}: ${Math.round(s * 100)} percent`} />
                <p className="text-sm text-ink-2 tabular-nums">{k.toLocaleString()} kcal, about {Math.round(d.pro * k / d.kcal)} g protein</p>
              </div>
            )
          })}
        </section>
        <section aria-labelledby="h-method" className="md:col-start-2">
        <div className="border-b border-ink pb-2"><h2 id="h-method">Method</h2></div>
        <ol>
          {d.steps.map((s, i) => (
            <li key={s} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 border-b border-rule py-4 sm:grid-cols-[3.5rem_minmax(0,1fr)]">
              <p className="font-display text-2xl leading-none font-bold tracking-display tabular-nums text-ink"><span className="sr-only">Step </span>{i + 1}</p>
              <p className="max-w-[60ch] leading-relaxed text-ink-2">{s}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 max-w-[60ch] text-sm text-muted">{d.why}</p>
        </section>
      </div>
    </section>
  )
}
