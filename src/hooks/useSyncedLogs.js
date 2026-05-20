import { useState, useCallback, useEffect, useRef } from 'react'
import { supabase } from '../lib/supabase'

const LS_KEY = 'ej_logs'
const LS_MIGRATED = 'ej_migrated_logs'

function readLS() {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || '{}') } catch { return {} }
}

function writeLS(data) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(data)) } catch {}
}

// Parse "w1:pushA" → { week: 1, workoutId: 'pushA' }
function parseLogKey(key) {
  const idx = key.indexOf(':')
  return { week: parseInt(key.slice(1, idx)), workoutId: key.slice(idx + 1) }
}

function logsToRows(logs, userId) {
  return Object.entries(logs).map(([key, log_data]) => {
    const { week, workoutId } = parseLogKey(key)
    return { user_id: userId, week, workout_id: workoutId, log_data }
  })
}

function rowsToLogs(rows) {
  const logs = {}
  rows.forEach(r => { logs[`w${r.week}:${r.workout_id}`] = r.log_data })
  return logs
}

// Remote wins for completed entries; local wins otherwise
function mergeLogs(local, remote) {
  const merged = { ...local }
  Object.entries(remote).forEach(([key, remoteEntry]) => {
    const localEntry = local[key]
    if (!localEntry || remoteEntry?._completed) merged[key] = remoteEntry
  })
  return merged
}

async function fetchFromSupabase(userId) {
  const { data, error } = await supabase.from('workout_logs').select('*').eq('user_id', userId)
  if (error) throw error
  return rowsToLogs(data || [])
}

async function upsertLogKey(key, logData, userId) {
  const { week, workoutId } = parseLogKey(key)
  await supabase.from('workout_logs').upsert(
    { user_id: userId, week, workout_id: workoutId, log_data: logData, updated_at: new Date().toISOString() },
    { onConflict: 'user_id,week,workout_id' }
  )
}

async function migrateToSupabase(local, userId) {
  if (localStorage.getItem(LS_MIGRATED)) return
  const rows = logsToRows(local, userId)
  if (rows.length) {
    await supabase.from('workout_logs').upsert(rows, { onConflict: 'user_id,week,workout_id' })
  }
  localStorage.setItem(LS_MIGRATED, '1')
}

export function useSyncedLogs(session) {
  const [logs, setLogsState] = useState(readLS)
  const userId = session?.user?.id
  const initialSyncDone = useRef(false)

  // On login: migrate then fetch and merge
  useEffect(() => {
    if (!supabase || !userId || initialSyncDone.current) return
    initialSyncDone.current = true

    const sync = async () => {
      const local = readLS()
      await migrateToSupabase(local, userId).catch(() => {})
      const remote = await fetchFromSupabase(userId).catch(() => ({}))
      const merged = mergeLogs(local, remote)
      writeLS(merged)
      setLogsState(merged)
    }
    sync()
  }, [userId])

  const setLogs = useCallback((updater) => {
    setLogsState(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      writeLS(next)

      // Sync changed keys to Supabase in background
      if (supabase && userId) {
        Object.keys(next).forEach(key => {
          if (next[key] !== prev[key]) {
            upsertLogKey(key, next[key], userId).catch(() => {})
          }
        })
      }
      return next
    })
  }, [userId])

  return [logs, setLogs]
}
