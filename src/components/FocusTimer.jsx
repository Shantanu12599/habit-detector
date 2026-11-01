import { useEffect, useState } from 'react'

function FocusTimer({ habits, userId }) {
  const storageKey = `focusTimer_${userId || 'guest'}`

  const [selectedHabitId, setSelectedHabitId] = useState('')

  const [sessions, setSessions] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      return saved ? JSON.parse(saved).sessions || [] : []
    } catch {
      return []
    }
  })

  const [activeSession, setActiveSession] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      return saved ? JSON.parse(saved).activeSession || null : null
    } catch {
      return null
    }
  })

  const [elapsedSeconds, setElapsedSeconds] = useState(0)

  // Choose the first available habit by default.
  useEffect(() => {
    if (habits.length > 0 && !selectedHabitId && !activeSession) {
      setSelectedHabitId(String(habits[0].id))
    }
  }, [habits, selectedHabitId, activeSession])

  // Keep the displayed timer accurate, including after a page refresh.
  useEffect(() => {
    if (!activeSession) {
      setElapsedSeconds(0)
      return
    }

    const updateTimer = () => {
      const elapsed = Math.floor(
        (Date.now() - new Date(activeSession.startTime).getTime()) / 1000
      )

      setElapsedSeconds(Math.max(0, elapsed))
    }

    updateTimer()

    const interval = setInterval(updateTimer, 1000)

    return () => clearInterval(interval)
  }, [activeSession])

  // Save sessions and the active timer in this browser.
  useEffect(() => {
    localStorage.setItem(
      storageKey,
      JSON.stringify({ sessions, activeSession })
    )
  }, [storageKey, sessions, activeSession])

  function formatDuration(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60

    return [hours, minutes, seconds]
      .map((value) => String(value).padStart(2, '0'))
      .join(':')
  }

  function startTimer() {
    if (!selectedHabitId) {
      alert('Please create or select a habit first.')
      return
    }

    const habit = habits.find(
      (item) => String(item.id) === selectedHabitId
    )

    if (!habit) return

    setActiveSession({
      habitId: String(habit.id),
      habitName: habit.name,
      startTime: new Date().toISOString(),
    })
  }

  function stopTimer() {
    if (!activeSession) return

    const endTime = new Date()
    const startTime = new Date(activeSession.startTime)

    const durationSeconds = Math.max(
      0,
      Math.floor((endTime.getTime() - startTime.getTime()) / 1000)
    )

    const completedSession = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      habitId: activeSession.habitId,
      habitName: activeSession.habitName,
      startTime: activeSession.startTime,
      endTime: endTime.toISOString(),
      durationSeconds,
    }

    setSessions((previous) => [completedSession, ...previous])
    setActiveSession(null)
  }

  // Use the browser's local calendar date for daily totals.
  function isToday(timestamp) {
    const date = new Date(timestamp)
    const today = new Date()

    return date.toDateString() === today.toDateString()
  }

  const todaySessions = sessions.filter((session) =>
    isToday(session.startTime)
  )

  const todaySeconds = todaySessions.reduce(
    (total, session) => total + session.durationSeconds,
    0
  )

  const todayTotalSeconds =
    todaySeconds +
    (activeSession && isToday(activeSession.startTime)
      ? elapsedSeconds
      : 0)

      const habitTimeTotals = habits.map((habit) => {
  const completedSeconds = sessions
    .filter(
      (session) => String(session.habitId) === String(habit.id)
    )
    .reduce(
      (total, session) => total + session.durationSeconds,
      0
    )

  const runningSeconds =
    activeSession &&
    String(activeSession.habitId) === String(habit.id)
      ? elapsedSeconds
      : 0

  return {
    id: habit.id,
    name: habit.name,
    totalSeconds: completedSeconds + runningSeconds,
  }
})

const maxHabitSeconds = Math.max(
  ...habitTimeTotals.map((habit) => habit.totalSeconds),
  1
)

function formatTotalTime(totalSeconds) {
  const totalMinutes = Math.floor(totalSeconds / 60)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  if (hours > 0) {
    return `${hours}h ${minutes}m`
  }

  return `${minutes}m`
}

  return (
    <section className="focus-timer-card">
      <div className="focus-timer-heading">
        <div>
          <span className="focus-timer-eyebrow">
            YOUR PRODUCTIVITY TOOL
          </span>

          <h2>⏱️ Focus Timer</h2>

          <p>Focus on one habit at a time. Every minute counts.</p>
        </div>

        <div className={`focus-status ${activeSession ? 'is-running' : ''}`}>
          <span className="focus-status-dot"></span>
          {activeSession ? 'TIMER RUNNING' : 'READY TO FOCUS'}
        </div>
      </div>

      <div className="focus-timer-main">
        <label htmlFor="focus-habit-select">
          What are you working on?
        </label>

        <select
          id="focus-habit-select"
          value={activeSession ? activeSession.habitId : selectedHabitId}
          onChange={(event) => setSelectedHabitId(event.target.value)}
          disabled={Boolean(activeSession)}
        >
          <option value="">Select a habit</option>

          {habits.map((habit) => (
            <option key={habit.id} value={String(habit.id)}>
              {habit.name}
            </option>
          ))}
        </select>

        <div className="focus-active-habit">
          {activeSession
            ? `Currently tracking: ${activeSession.habitName}`
            : 'Ready when you are ✨'}
        </div>

        <div className="focus-timer-display" aria-live="off">
          {formatDuration(elapsedSeconds)}
        </div>

        <div className="focus-timer-caption">
          HOURS <span>:</span> MINUTES <span>:</span> SECONDS
        </div>

        <div className="focus-timer-actions">
          {!activeSession ? (
            <button
              type="button"
              className="focus-start-btn"
              onClick={startTimer}
              disabled={habits.length === 0}
            >
              ▶ Start Focusing
            </button>
          ) : (
            <button
              type="button"
              className="focus-stop-btn"
              onClick={stopTimer}
            >
              ■ Stop & Save Session
            </button>
          )}
        </div>
      </div>

      <div className="focus-timer-stats">
        <div className="focus-stat">
          <span>📚 Today's Tracked Time</span>
          <strong>{formatDuration(todayTotalSeconds)}</strong>
        </div>

        <div className="focus-stat">
          <span>🎯 Sessions Completed Today</span>
          <strong>{todaySessions.length}</strong>
        </div>
      </div>

      {habits.length === 0 && (
        <p className="focus-empty-message">
          Add a habit to your dashboard before starting your first session.
        </p>
      )}

      <div className="focus-habit-totals">
  <div className="focus-habit-totals-heading">
    <div>
      <h3>📊 Total Time Per Habit</h3>
      <p>See how much time you've invested in each activity.</p>
    </div>

    <span>ALL TIME</span>
  </div>

  {habits.length === 0 ? (
    <p className="focus-no-sessions">
      Add habits to start tracking your time.
    </p>
  ) : (
    <div className="focus-habit-total-list">
      {habitTimeTotals
        .sort((a, b) => b.totalSeconds - a.totalSeconds)
        .map((habit) => (
          <div className="focus-habit-total-item" key={habit.id}>
            <div className="focus-habit-total-info">
              <strong>{habit.name}</strong>

              <span>{formatTotalTime(habit.totalSeconds)}</span>
            </div>

            <div className="focus-habit-total-track">
              <div
                className="focus-habit-total-fill"
                style={{
                  width: `${
                    (habit.totalSeconds / maxHabitSeconds) * 100
                  }%`,
                }}
              />
            </div>
          </div>
        ))}
    </div>
  )}
</div>

      <div className="focus-history">
        <div className="focus-history-heading">
          <h3>Recent Sessions</h3>
          <span>{sessions.length} saved</span>
        </div>

        {sessions.length === 0 ? (
          <p className="focus-no-sessions">
            Your completed sessions will appear here. Ready to begin? 💚
          </p>
        ) : (
          <div className="focus-session-list">
            {sessions.slice(0, 5).map((session) => (
              <div className="focus-session-row" key={session.id}>
                <div className="focus-session-icon">📖</div>

                <div className="focus-session-details">
                  <strong>{session.habitName}</strong>

                  <span>
                    {new Date(session.startTime).toLocaleDateString(
                      'en-IN',
                      {
                        day: 'numeric',
                        month: 'short',
                      }
                    )}
                    {' · '}
                    {new Date(session.startTime).toLocaleTimeString(
                      'en-IN',
                      {
                        hour: '2-digit',
                        minute: '2-digit',
                      }
                    )}
                    {' – '}
                    {new Date(session.endTime).toLocaleTimeString(
                      'en-IN',
                      {
                        hour: '2-digit',
                        minute: '2-digit',
                      }
                    )}
                  </span>
                </div>

                <strong className="focus-session-duration">
                  {formatDuration(session.durationSeconds)}
                </strong>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default FocusTimer