import { DAYS, workouts, getTotalSets } from '../data/workouts'

function getDayCompletionStatus(dayNum) {
  const stored = localStorage.getItem('workout-streak')
  if (!stored) return false
  const { lastDate } = JSON.parse(stored)
  if (!lastDate) return false

  // only check today's completion from progress
  const today = new Date().getDay()
  if (dayNum === today) {
    const progress = localStorage.getItem('workout-progress')
    if (!progress) return false
    const parsed = JSON.parse(progress)
    if (parsed.date !== new Date().toISOString().slice(0, 10)) return false
    const total = getTotalSets(dayNum)
    if (total === 0) return false
    return Object.keys(parsed.sets || {}).length === total
  }
  return false
}

export default function WeeklyView() {
  const today = new Date().getDay()

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-black text-white mb-6">Weekly Overview</h1>
      <div className="space-y-2.5">
        {DAYS.map((dayName, idx) => {
          const workout = workouts[idx]
          const isToday = idx === today
          const isComplete = getDayCompletionStatus(idx)
          const isRest = workout.type === 'rest' || workout.type === 'optional'
          const isPast = idx < today

          return (
            <div
              key={idx}
              className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                isToday
                  ? 'bg-accent/10 border-accent/30 pulse-glow'
                  : 'bg-dark-800 border-dark-600'
              }`}
            >
              {/* Day indicator */}
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-lg ${
                isComplete ? 'bg-success/20' :
                isToday ? 'bg-accent/20' :
                'bg-dark-700'
              }`}>
                {isComplete ? (
                  <span className="text-success text-sm font-bold">✓</span>
                ) : (
                  <span>{workout.icon}</span>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-semibold uppercase tracking-wider ${
                    isToday ? 'text-accent' : 'text-gray-500'
                  }`}>
                    {dayName.slice(0, 3)}
                  </span>
                  {isToday && (
                    <span className="text-[10px] bg-accent text-dark-900 font-bold px-1.5 py-0.5 rounded-full">
                      TODAY
                    </span>
                  )}
                </div>
                <p className={`font-bold text-sm mt-0.5 ${
                  isToday ? 'text-white' :
                  isPast ? 'text-gray-500' :
                  'text-gray-300'
                }`}>
                  {workout.title}
                </p>
                <p className="text-xs text-gray-600">{workout.subtitle}</p>
              </div>

              {/* Status badge */}
              <div className="shrink-0">
                {isComplete && (
                  <span className="text-xs font-semibold text-success bg-success/10 px-2.5 py-1 rounded-full">
                    Done
                  </span>
                )}
                {isRest && !isComplete && (
                  <span className="text-xs font-semibold text-rest bg-rest/10 px-2.5 py-1 rounded-full">
                    Rest
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
