const quotes = [
  "Recovery is where the gains happen.",
  "Rest today, dominate tomorrow.",
  "Your muscles grow while you sleep.",
  "Active recovery keeps you in the game.",
  "Champions know when to rest.",
  "Recharge. Refuel. Come back stronger.",
]

export default function RestDay({ workout, onSkipDay }) {
  const quote = quotes[new Date().getDay() % quotes.length]
  const isOptional = workout.type === 'optional'

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6 animate-fade-in">
      <div className="text-6xl mb-6">{workout.icon}</div>
      <h2 className="text-3xl font-black text-white mb-2">{workout.title}</h2>
      <p className="text-gray-400 mb-8 text-lg">{workout.subtitle}</p>
      <p className="text-rest text-sm font-medium italic max-w-xs">"{quote}"</p>

      {isOptional && (
        <div className="mt-8 bg-dark-800 rounded-xl p-5 border border-dark-600 max-w-sm w-full">
          <p className="text-sm text-gray-400 mb-2">Suggestions:</p>
          <ul className="text-sm text-gray-300 space-y-1.5">
            <li>• Light jump rope (10-15 min)</li>
            <li>• Mobility & stretching</li>
            <li>• Pickup hockey</li>
          </ul>
        </div>
      )}

      {onSkipDay && (
        <button
          onClick={onSkipDay}
          className="mt-8 text-sm text-gray-500 hover:text-gray-300 underline underline-offset-2 transition-colors"
        >
          Log rest day (preserve streak)
        </button>
      )}
    </div>
  )
}
