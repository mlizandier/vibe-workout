import { useState, useEffect, useCallback } from 'react'

function getDateKey() {
  return new Date().toISOString().slice(0, 10)
}

export function useProgress(dayNum) {
  const [completed, setCompleted] = useState({})

  useEffect(() => {
    const stored = localStorage.getItem('workout-progress')
    if (stored) {
      const parsed = JSON.parse(stored)
      if (parsed.date === getDateKey()) {
        setCompleted(parsed.sets || {})
      } else {
        localStorage.removeItem('workout-progress')
        setCompleted({})
      }
    }
  }, [])

  const save = useCallback((sets) => {
    localStorage.setItem('workout-progress', JSON.stringify({
      date: getDateKey(),
      sets
    }))
  }, [])

  const toggleSet = useCallback((exerciseIdx, setIdx) => {
    setCompleted(prev => {
      const key = `${exerciseIdx}-${setIdx}`
      const next = { ...prev }
      if (next[key]) {
        delete next[key]
      } else {
        next[key] = true
      }
      save(next)
      return next
    })
  }, [save])

  const isSetDone = useCallback((exerciseIdx, setIdx) => {
    return !!completed[`${exerciseIdx}-${setIdx}`]
  }, [completed])

  const completedCount = Object.keys(completed).length

  return { toggleSet, isSetDone, completedCount }
}
