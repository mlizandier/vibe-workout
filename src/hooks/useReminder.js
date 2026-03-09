import { useState, useEffect, useCallback, useRef } from 'react'
import { getTodayWorkout } from '../data/workouts'

export function useReminder() {
  const [reminderTime, setReminderTime] = useState(() => {
    return localStorage.getItem('workout-reminder') || ''
  })
  const [permission, setPermission] = useState('default')
  const timerRef = useRef(null)

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission)
    }
  }, [])

  const requestPermission = useCallback(async () => {
    if ('Notification' in window) {
      const result = await Notification.requestPermission()
      setPermission(result)
      return result
    }
    return 'denied'
  }, [])

  const scheduleNotification = useCallback((time) => {
    if (timerRef.current) clearTimeout(timerRef.current)
    if (!time) return

    const [hours, minutes] = time.split(':').map(Number)
    const now = new Date()
    const target = new Date()
    target.setHours(hours, minutes, 0, 0)

    if (target <= now) {
      target.setDate(target.getDate() + 1)
    }

    const delay = target - now
    timerRef.current = setTimeout(() => {
      const workout = getTodayWorkout()
      if (workout.type !== 'rest') {
        new Notification('Time for today\'s workout!', {
          body: `${workout.title} ${workout.icon}`,
          icon: '/favicon.svg'
        })
      } else {
        new Notification('Rest day — recover well! 🧘', {
          icon: '/favicon.svg'
        })
      }
      // reschedule for next day
      scheduleNotification(time)
    }, delay)
  }, [])

  const setTime = useCallback(async (time) => {
    if (time && permission !== 'granted') {
      const result = await requestPermission()
      if (result !== 'granted') return
    }
    setReminderTime(time)
    if (time) {
      localStorage.setItem('workout-reminder', time)
      scheduleNotification(time)
    } else {
      localStorage.removeItem('workout-reminder')
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [permission, requestPermission, scheduleNotification])

  useEffect(() => {
    if (reminderTime && permission === 'granted') {
      scheduleNotification(reminderTime)
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  return { reminderTime, setTime, permission }
}
