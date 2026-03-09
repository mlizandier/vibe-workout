export default function Settings({ reminder, streak }) {
  const { reminderTime, setTime, permission } = reminder

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-black text-white mb-6">Settings</h1>

      {/* Reminder */}
      <div className="bg-dark-800 rounded-xl border border-dark-600 p-5 mb-4">
        <h2 className="font-bold text-white mb-1">Daily Reminder</h2>
        <p className="text-xs text-gray-500 mb-4">
          Get a browser notification when it's time to train.
          {permission === 'denied' && (
            <span className="text-red-400 block mt-1">
              Notifications are blocked. Enable them in your browser settings.
            </span>
          )}
        </p>
        <div className="flex items-center gap-3">
          <input
            type="time"
            value={reminderTime}
            onChange={(e) => setTime(e.target.value)}
            className="bg-dark-700 border border-dark-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-accent"
          />
          {reminderTime && (
            <button
              onClick={() => setTime('')}
              className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Streak info */}
      <div className="bg-dark-800 rounded-xl border border-dark-600 p-5 mb-4">
        <h2 className="font-bold text-white mb-1">Current Streak</h2>
        <div className="flex items-end gap-2 mt-3">
          <span className="text-5xl font-black text-accent">{streak.streak}</span>
          <span className="text-gray-500 text-sm pb-2">day{streak.streak !== 1 ? 's' : ''}</span>
        </div>
      </div>

      {/* Reset */}
      <div className="bg-dark-800 rounded-xl border border-dark-600 p-5">
        <h2 className="font-bold text-white mb-1">Reset Data</h2>
        <p className="text-xs text-gray-500 mb-4">Clear all progress and start fresh.</p>
        <button
          onClick={() => {
            if (confirm('Reset all progress, streak, and settings?')) {
              localStorage.clear()
              window.location.reload()
            }
          }}
          className="text-sm font-semibold text-red-400 bg-red-400/10 border border-red-400/20 px-4 py-2 rounded-lg hover:bg-red-400/20 transition-colors"
        >
          Reset Everything
        </button>
      </div>
    </div>
  )
}
