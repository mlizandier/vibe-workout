import { useState } from "react";
import DailyView from "./components/DailyView";
import Settings from "./components/Settings";
import WeeklyView from "./components/WeeklyView";
import { getTodayWorkout } from "./data/workouts";
import { useProgress } from "./hooks/useProgress";
import { useReminder } from "./hooks/useReminder";
import { useStreak } from "./hooks/useStreak";

const tabs = [
  {
    id: "today",
    label: "Today",
    icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0h4",
  },
  {
    id: "week",
    label: "Week",
    icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
  {
    id: "settings",
    label: "Settings",
    icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
  },
];

export default function App() {
  const [view, setView] = useState("today");
  const workout = getTodayWorkout();
  const progress = useProgress(new Date().getDay());
  const streak = useStreak();
  const reminder = useReminder();

  return (
    <div className="min-h-[100dvh] flex flex-col bg-dark-900">
      {/* Top bar */}
      <header className="sticky top-0 z-30 bg-dark-900/80 backdrop-blur-lg border-b border-dark-700">
        <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
          <h1 className="text-lg font-black tracking-tight text-white">
            <span className="text-accent">G</span>RIND
          </h1>
          {streak.streak > 0 && (
            <div className="flex items-center gap-1.5 bg-dark-800 px-3 py-1.5 rounded-full">
              <span className="text-xs">🔥</span>
              <span className="text-xs font-bold text-accent">
                {streak.streak}
              </span>
            </div>
          )}
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 max-w-lg mx-auto w-full px-4 py-6 pb-24">
        {view === "today" && (
          <DailyView workout={workout} progress={progress} streak={streak} />
        )}
        {view === "week" && <WeeklyView />}
        {view === "settings" && (
          <Settings reminder={reminder} streak={streak} />
        )}
      </main>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 inset-x-0 z-30 bg-dark-900/90 backdrop-blur-lg border-t border-dark-700">
        <div className="max-w-lg mx-auto flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setView(tab.id)}
              className={`flex-1 flex flex-col items-center gap-0.5 py-3 transition-colors ${
                view === tab.id ? "text-accent" : "text-gray-600"
              }`}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d={tab.icon}
                />
              </svg>
              <span className="text-[10px] font-semibold">{tab.label}</span>
            </button>
          ))}
        </div>
        {/* Safe area spacer for iOS */}
        <div className="h-[env(safe-area-inset-bottom)]" />
      </nav>
    </div>
  );
}
