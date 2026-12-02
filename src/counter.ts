export type CounterAction = 'accept' | 'reject' | 'undo' | 'reset'
type CounterStorage = Pick<Storage, 'getItem' | 'setItem'>

export function counterKey(approvedHash: string) {
  return `wedding-entry:count:v1:${approvedHash.trim().toLowerCase()}`
}

export function changeCount(count: number, action: CounterAction) {
  switch (action) {
    case 'accept':
      return Math.min(count + 1, Number.MAX_SAFE_INTEGER)
    case 'undo':
      return Math.max(count - 1, 0)
    case 'reset':
      return 0
    case 'reject':
      return count
  }
}

export function readCount(storage: CounterStorage, key: string) {
  const value = storage.getItem(key)
  if (value === null) return 0
  const count = Number(value)
  return Number.isSafeInteger(count) && count >= 0 ? count : 0
}

export function saveCount(storage: CounterStorage, key: string, count: number) {
  storage.setItem(key, String(count))
}
