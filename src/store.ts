import { useCallback, useEffect, useState } from 'react'
import type { Day } from './data'

export interface Person { id: string; name: string; kcal: number }
export const DEFAULT_PEOPLE: Person[] = [{ id: 'p1', name: 'Julian', kcal: 1750 }]

function read<T>(key: string, fallback: T): T {
  try {
    const v = JSON.parse(localStorage.getItem(key) || 'null')
    return v == null ? fallback : (v as T)
  } catch {
    return fallback
  }
}
export function write(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

/* state that lives in this browser's localStorage */
export function useStored<T>(key: string, fallback: T): [T, (v: T | ((prev: T) => T)) => void, boolean] {
  const [value, setValue] = useState<T>(() => read(key, fallback))
  const [ok, setOk] = useState(true)
  const set = useCallback((v: T | ((prev: T) => T)) => {
    setValue(prev => {
      const next = typeof v === 'function' ? (v as (p: T) => T)(prev) : v
      setOk(write(key, next))
      return next
    })
  }, [key])
  return [value, set, ok]
}

export function usePeople() {
  const [raw, setPeople, ok] = useStored<Person[]>('mp-people', DEFAULT_PEOPLE)
  const people = Array.isArray(raw) && raw.length ? raw : DEFAULT_PEOPLE
  const total = people.reduce((s, p) => s + (+p.kcal || 0), 0)
  const factor = (d: Day) => total / d.kcal
  return { people, setPeople, total, factor, ok }
}

/* the view comes from the hash, so a tab can be bookmarked and the back button works */
export function useHash(): string {
  const [hash, setHash] = useState(() => location.hash.slice(1))
  useEffect(() => {
    const on = () => setHash(location.hash.slice(1))
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash
}

export function useOnline(): boolean {
  const [online, setOnline] = useState(navigator.onLine)
  useEffect(() => {
    const up = () => setOnline(true), down = () => setOnline(false)
    window.addEventListener('online', up)
    window.addEventListener('offline', down)
    return () => { window.removeEventListener('online', up); window.removeEventListener('offline', down) }
  }, [])
  return online
}

export const isStandalone = () =>
  matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true
export const isIOS = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
export const isTouch = () => matchMedia('(pointer: coarse)').matches
