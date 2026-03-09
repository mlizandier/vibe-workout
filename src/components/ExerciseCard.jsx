import { useState } from 'react'

export default function ExerciseCard({ exercise, exerciseIdx, onToggleSet, isSetDone }) {
  const [expanded, setExpanded] = useState(false)
  const allDone = Array.from({ length: exercise.sets }, (_, i) => isSetDone(exerciseIdx, i)).every(Boolean)

  return (
    <div
      className={`bg-dark-800 rounded-xl border transition-all duration-200 ${
        allDone ? 'border-success/30 bg-success/5' : 'border-dark-600'
      }`}
    >
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left p-4 flex items-start gap-3"
      >
        <div className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
          allDone ? 'bg-success text-dark-900' : 'bg-dark-600 text-gray-400'
        }`}>
          {allDone ? '✓' : exerciseIdx + 1}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`font-bold text-[15px] leading-tight ${allDone ? 'text-success' : 'text-white'}`}>
            {exercise.name}
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            {exercise.sets}×{exercise.reps}
            {exercise.rest > 0 && <span className="ml-1.5">· {exercise.rest}s rest</span>}
          </p>
        </div>
        <svg
          className={`w-4 h-4 text-gray-500 shrink-0 mt-1 transition-transform ${expanded ? 'rotate-180' : ''}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Expanded info */}
      {expanded && (
        <div className="px-4 pb-4 animate-fade-in">
          <div className="border-t border-dark-600 pt-3 mb-3">
            <p className="text-sm text-gray-400 leading-relaxed">{exercise.description}</p>
            <p className="text-xs text-accent mt-2 font-medium">{exercise.muscles}</p>
          </div>
        </div>
      )}

      {/* Set checkboxes */}
      <div className="px-4 pb-4 flex flex-wrap gap-2">
        {Array.from({ length: exercise.sets }, (_, setIdx) => {
          const done = isSetDone(exerciseIdx, setIdx)
          return (
            <button
              key={setIdx}
              onClick={() => onToggleSet(exerciseIdx, setIdx)}
              className={`h-9 min-w-[3rem] px-3 rounded-lg text-xs font-semibold transition-all duration-150 active:scale-95 ${
                done
                  ? 'bg-success/20 text-success border border-success/30'
                  : 'bg-dark-700 text-gray-400 border border-dark-500 hover:border-accent/50'
              }`}
            >
              {done ? '✓' : `Set ${setIdx + 1}`}
            </button>
          )
        })}
      </div>
    </div>
  )
}
