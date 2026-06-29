import { useState, useEffect, useCallback } from 'react'
import type { HistoryEntry, Mode } from '../types/index'

export function useHistory() {
  const [entries, setEntries] = useState<HistoryEntry[]>([])

  useEffect(() => {
    window.electronAPI.history.getAll().then(setEntries)
  }, [])

  const addEntry = useCallback(async (entry: HistoryEntry) => {
    await window.electronAPI.history.add(entry)
    setEntries(prev => [entry, ...prev].slice(0, 200))
  }, [])

  const clearHistory = useCallback(async () => {
    await window.electronAPI.history.clear()
    setEntries([])
  }, [])

  const removeEntry = useCallback(async (id: string) => {
    await window.electronAPI.history.remove(id)
    setEntries(prev => prev.filter(e => e.id !== id))
  }, [])

  const restoreEntry = useCallback((entry: HistoryEntry): { expression: string; result: string; mode: Mode } => {
    return { expression: entry.expression, result: entry.result, mode: entry.mode }
  }, [])

  return { entries, addEntry, clearHistory, removeEntry, restoreEntry }
}
