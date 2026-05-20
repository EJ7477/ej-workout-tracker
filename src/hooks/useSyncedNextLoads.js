import { useState, useCallback, useEffect, useRef } from 'react'
import { supabase } from '../lib/supabase'

const LS_KEY = 'ej_nextloads'
const LS_MIGRATED = 'ej_migrated_nextloads'

function readLS() {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || '{}') } catch { return {} }
}

function writeLS(data) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(data)) } catch {}
}

// Parse "w1:pushA:BENCH PRESS" → { week, workoutId, exerciseName }
function parseNLKey(key) {
  const first = key.indexOf(':')
  const second = key.indexOf(':', first + 1)
  return {
    week: parseInt(key.slice(1, first)),
    workoutId: key.slice(first + 1, second),
    exerciseName: key.slice(second + 1),
  }
}

function nlToRows(nl, userId) {
  return Object.entries(nl).map(([key, load_data]) => {
    const { week, workoutId, exerciseName } = parseNLKey(key)
    return { user_id: userId, week, workout_id: workoutId, exercise_name: exerciseName, load_data }
  })
}

function rowsToNL(rows) {
  const nl = {}
  rows.forEach(r => { nl[`w${r.week}:${r.workout_id}:${r.exercise_name}`] = r.load_data })
  return nl
}

async function fetchFromSupabase(userId) {
  const { data, error } = await supabase.from('next_loads').select('*').eq('user_id', userId)
  if (error) throw error
  return rowsToNL(data || [])
}

async function upsertNLKey(key, loadData, userId) {
  const { week, workoutId, exerciseName } = parseNLKey(key)
  await supabase.from('next_loads').upsert(
    { user_id: userId, week, workout_id: workoutId, exercise_name: exerciseName, load_data: loadData, updated_at: new Date().toISOString() },
    { onConflict: 'user_id,week,workout_id,exercise_name' }
  )
}

async function migrateToSupabase(local, userId) {
  if (localStorage.getItem(LS_MIGRATED)) return
  const rows = nlToRows(local, userId)
  if (rows.length) {
    await supabase.from('next_loads').upsert(rows, { onConflict: 'user_id,week,workout_id,exercise_name' })
  }
  localStorage.setItem(LS_MIGRATED, '1')
}

export function useSyncedNextLoads(session) {
  const [nextLoads, setNextLoadsState] = useState(readLS)
  const userId = session?.user?.id
  const initialSyncDone = useRef(false)

  useEffect(() => {
    if (!supabase || !userId || initialSyncDone.current) return
    initialSyncDone.current = true

    const sync = async () => {
      const local = readLS()
      await migrateToSupabase(local, userId).catch(() => {})
      const remote = await fetchFromSupabase(userId).catch(() => ({}))
      // Remote always wins for next loads
      const merged = { ...local, ...remote }
      writeLS(merged)
      setNextLoadsState(merged)
    }
    sync()
  }, [userId])

  const setNextLoads = useCallback((updater) => {
    setNextLoadsState(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      writeLS(next)

      if (supabase && userId) {
        Object.keys(next).forEach(key => {
          if (next[key] !== prev[key]) {
            upsertNLKey(key, next[key], userId).catch(() => {})
          }
        })
      }
      return next
    })
  }, [userId])

  return [nextLoads, setNextLoads]
}
