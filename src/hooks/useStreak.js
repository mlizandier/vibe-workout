import { useState, useEffect, useCallback } from 'react'

function getDateKey() {
  return new Date().toISOString().slice(0, 10)
}

function daysBetween(a, b) {
  const d1 = new Date(a)
  const d2 = new Date(b)
  return Math.round((d2 - d1) / (1000 * 60 * 60 * 24))
}

export function useStreak() {
  const [streak, setStreak] = useState(0)
  const [lastDate, setLastDate] = useState(null)

  useEffect(() => {
    const stored = localStorage.getItem('workout-streak')
    if (stored) {
      const parsed = JSON.parse(stored)
      const gap = daysBetween(parsed.lastDate, getDateKey())
      if (gap <= 1) {
        setStreak(parsed.streak)
        setLastDate(parsed.lastDate)
      } else {
        // streak broken
        localStorage.setItem('workout-streak', JSON.stringify({ streak: 0, lastDate: null }))
      }
    }
  }, [])

  const recordDay = useCallback(() => {
    const today = getDateKey()
    if (lastDate === today) return // already recorded

    const stored = localStorage.getItem('workout-streak')
    let current = stored ? JSON.parse(stored) : { streak: 0, lastDate: null }

    if (current.lastDate === today) return

    const gap = current.lastDate ? daysBetween(current.lastDate, today) : 0
    let newStreak
    if (gap <= 1) {
      newStreak = current.streak + 1
    } else {
      newStreak = 1
    }

    const data = { streak: newStreak, lastDate: today }
    localStorage.setItem('workout-streak', JSON.stringify(data))
    setStreak(newStreak)
    setLastDate(today)
  }, [lastDate])

  const skipDay = useCallback(() => {
    const today = getDateKey()
    const stored = localStorage.getItem('workout-streak')
    let current = stored ? JSON.parse(stored) : { streak: 0, lastDate: null }
    const data = { streak: current.streak, lastDate: today }
    localStorage.setItem('workout-streak', JSON.stringify(data))
    setLastDate(today)
  }, [])

  return { streak, recordDay, skipDay }
}
