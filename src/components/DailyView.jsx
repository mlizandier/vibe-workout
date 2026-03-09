import { useEffect, useRef } from 'react'
import ExerciseCard from './ExerciseCard'
import ProgressBar from './ProgressBar'
import RestDay from './RestDay'
import { getTotalSets } from '../data/workouts'

export default function DailyView({ workout, progress, streak }) {
  const { toggleSet, isSetDone, completedCount } = progress
  const { recordDay, skipDay } = streak
  const totalSets = getTotalSets(new Date().getDay())
  const prevCompleted = useRef(completedCount)

  useEffect(() => {
    if (
      totalSets > 0 &&
      completedCount === totalSets &&
      prevCompleted.current < totalSets
    ) {
      recordDay()
    }
    prevCompleted.current = completedCount
  }, [completedCount, totalSets, recordDay])

  if (workout.type === 'rest' || workout.type === 'optional') {
    return <RestDay workout={workout} onSkipDay={skipDay} />
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-accent uppercase tracking-wider">
          {workout.dayName}
        </p>
        <h1 className="text-3xl font-black text-white mt-1">
          {workout.icon} {workout.title}
        </h1>
        <p className="text-gray-500 text-sm mt-0.5">{workout.subtitle}</p>
      </div>

      {/* Progress */}
      <ProgressBar completed={completedCount} total={totalSets} />

      {/* Session complete banner */}
      {completedCount === totalSets && totalSets > 0 && (
        <div className="mb-5 bg-success/10 border border-success/30 rounded-xl p-4 text-center animate-fade-in">
          <p className="text-success font-bold text-lg">Session Complete!</p>
          <p className="text-success/70 text-sm mt-0.5">Great work — you crushed it today.</p>
        </div>
      )}

      {/* Exercises */}
      <div className="space-y-3">
        {workout.exercises.map((exercise, idx) => (
          <ExerciseCard
            key={idx}
            exercise={exercise}
            exerciseIdx={idx}
            onToggleSet={toggleSet}
            isSetDone={isSetDone}
          />
        ))}
      </div>
    </div>
  )
}
