import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import type { Day } from '@/data'
import type { Person } from '@/store'

/* the people as ruled rows of two fields, then each person's share of every day in a table */
export function People({ people, setPeople, total, ok, week }: {
  people: Person[]
  setPeople: (v: Person[] | ((prev: Person[]) => Person[])) => void
  total: number
  ok: boolean
  week: Day[]
}) {
  const [status, setStatus] = useState('')
  const first = useRef(true)
  const focusId = useRef<string | null>(null)

  useEffect(() => {
    if (first.current) { first.current = false; return }
    const t = setTimeout(() => setStatus(ok ? 'Saved on this device.' : 'Could not save: this browser blocks storage. Changes last until you close the app.'), 300)
    return () => clearTimeout(t)
  }, [people, ok])

  useEffect(() => {
    if (!focusId.current) return
    const el = document.querySelector<HTMLInputElement>(`[data-id="${focusId.current}"] input[name=name]`)
    focusId.current = null
    el?.focus(); el?.select()
  }, [people])

  const update = (id: string, patch: Partial<Person>) => setPeople(prev => prev.map(p => p.id === id ? { ...p, ...patch } : p))
  const remove = (id: string) => setPeople(prev => prev.filter(p => p.id !== id))
  const add = () => {
    const id = 'p' + Date.now()
    focusId.current = id
    setPeople(prev => [...prev, { id, name: 'Person ' + (prev.length + 1), kcal: 1500 }])
  }

  return (
    <section aria-labelledby="h-people" className="space-y-8">
      <div className="space-y-2">
        <h1 id="h-people">Who’s eating</h1>
        <p className="lead text-ink-2">Everyone eats the same dish. The batch grows to cover everyone’s daily calories, and each person takes their share. Changes save on this device.</p>
      </div>
      <div>
        <ul className="border-t border-ink">
          {people.map(p => (
            <li key={p.id} data-id={p.id} className="grid grid-cols-[minmax(0,1fr)_7.5rem_2.5rem] items-end gap-3 border-b border-rule py-4">
              <div className="grid gap-1.5">
                <Label htmlFor={`name-${p.id}`}>Name</Label>
                <Input id={`name-${p.id}`} name="name" value={p.name} maxLength={30} autoComplete="off" onChange={e => update(p.id, { name: e.target.value.slice(0, 30) })} />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor={`kcal-${p.id}`}>Daily calories</Label>
                <Input id={`kcal-${p.id}`} type="number" inputMode="numeric" min={1000} max={4000} step={50} value={p.kcal} className="tabular-nums" onChange={e => { const v = parseInt(e.target.value, 10); if (!isNaN(v)) update(p.id, { kcal: Math.min(4000, Math.max(0, v)) }) }} />
              </div>
              <Button variant="outline" size="icon" aria-label={`Remove ${p.name}`} disabled={people.length < 2} onClick={() => remove(p.id)}><X /></Button>
            </li>
          ))}
        </ul>
        <div className="mt-4 space-y-2">
          <Button className="w-full sm:w-auto" onClick={add}>Add a person</Button>
          <p className="min-h-5 text-sm text-ink-2" role="status">{status}</p>
        </div>
      </div>
      <section aria-labelledby="h-shares" className="space-y-3">
        <h2 id="h-shares">Daily shares</h2>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-full px-0">Day</TableHead>
              {people.map(p => <TableHead key={p.id} className="text-right">{p.name || 'Unnamed'}</TableHead>)}
            </TableRow>
          </TableHeader>
          <TableBody>
            {week.map((d, i) => (
              <TableRow key={i}>
                <TableCell className="px-0">
                  <span className="block font-semibold text-ink">Day {i + 1}</span>
                  <span className="block text-sm text-muted">{d.cuisine}</span>
                </TableCell>
                {people.map(p => { const k = +p.kcal || 0; return (
                  <TableCell key={p.id} className="text-right whitespace-nowrap tabular-nums">
                    <span className="block font-semibold text-ink">{total ? Math.round(k / total * 100) : 0}%</span>
                    <span className="block text-sm text-muted">{Math.round(d.pro * k / d.kcal)} g protein</span>
                  </TableCell>
                ) })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p className="text-sm text-muted">Protein scales with portion size, so a smaller target means less protein. The 1,750-calorie plan gives about 130 to 140 g.</p>
      </section>
    </section>
  )
}
