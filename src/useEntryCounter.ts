import { useCallback, useRef, useState } from 'react'
import { changeCount, counterKey, readCount, saveCount, type CounterAction } from './counter'

export function useEntryCounter(approvedHash: string, enabled: boolean) {
  const key = counterKey(approvedHash)
  const [counter, setCounter] = useState(() => {
    if (!enabled) return { count: 0, persistent: true }
    try {
      return { count: readCount(window.localStorage, key), persistent: true }
    } catch {
      return { count: 0, persistent: false }
    }
  })
  const latest = useRef(counter)

  const update = useCallback((action: CounterAction) => {
    if (!enabled || action === 'reject') return

    const count = changeCount(latest.current.count, action)
    let persistent = true
    try {
      saveCount(window.localStorage, key, count)
    } catch {
      persistent = false
    }
    const next = { count, persistent }
    latest.current = next
    setCounter(next)
  }, [enabled, key])

  return { ...counter, update }
}
