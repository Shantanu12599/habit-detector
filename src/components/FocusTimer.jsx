import { useEffect, useState } from 'react'
import {
  getFocusSessions,
  getActiveFocusSession,
  createActiveFocusSession,
  completeFocusSession,
  createFocusSession,
} from '../lib/focusSessions'

function FocusTimer({ habits, userId }) {
  const storageKey = `focusTimer_${userId || 'guest'}`

  const [selectedHabitId, setSelectedHabitId] = useState('')
  const [sessions, setSessions] = useState([])
  const [activeSession, setActiveSession] = useState(null)

  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [sessionsLoading, setSessionsLoading] = useState(true)
  const [sessionsError, setSessionsError] = useState('')
  const [startingSession, setStartingSession] = useState(false)
  const [savingSession, setSavingSession] = useState(false)

  // Read older localStorage data for one-time migration.
  const [legacyData] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })

  // Load completed and active sessions from Supabase.
  useEffect(() => {
    if (!userId) {
      setSessions([])
      setActiveSession(null)
      setSessionsLoading(false)
      return
    }

    let cancelled = false

    async function loadSessions() {
      try {
        setSessionsLoading(true)
        setSessionsError('')

        // Migrate older completed sessions from localStorage.
        const migrationKey = `${storageKey}_migrated_sessions`

        let migratedIds = []

        try {
          migratedIds = JSON.parse(
            localStorage.getItem(migrationKey) || '[]'
          )
        } catch {
          migratedIds = []
        }

        const oldSessions = Array.isArray(legacyData.sessions)
          ? legacyData.sessions
          : []

        for (let index = 0; index < oldSessions.length; index++) {
          const session = oldSessions[index]
          const legacyId = String(session.id || `legacy-${index}`)

          if (migratedIds.includes(legacyId)) continue

          await createFocusSession(session, userId)

          migratedIds.push(legacyId)

          localStorage.setItem(
            migrationKey,
            JSON.stringify(migratedIds)
          )
        }

        // Retrieve the active session from Supabase.
        let savedActiveSession = await getActiveFocusSession(userId)

        // Migrate an older locally stored active session if necessary.
        if (!savedActiveSession && legacyData.activeSession) {
          try {
            savedActiveSession = await createActiveFocusSession(
              legacyData.activeSession,
              userId
            )
          } catch (error) {
            // Another device or tab may have created it already.
            savedActiveSession = await getActiveFocusSession(userId)

            if (!savedActiveSession) throw error
          }
        }

        // Retrieve completed sessions.
        const savedSessions = await getFocusSessions(userId)

        if (!cancelled) {
          setActiveSession(savedActiveSession)
          setSessions(savedSessions)
        }
      } catch (error) {
        console.error('Could not load focus sessions:', error)

        if (!cancelled) {
          setSessionsError(
            'Could not load your saved sessions. Please refresh and try again.'
          )
        }
      } finally {
        if (!cancelled) {
          setSessionsLoading(false)
        }
      }
    }

    loadSessions()

    return () => {
      cancelled = true
    }
  }, [userId, storageKey, legacyData])

  // Automatically select the first habit when no timer is running.
  useEffect(() => {
    if (habits.length > 0 && !selectedHabitId && !activeSession) {
      setSelectedHabitId(String(habits[0].id))
    }
  }, [habits, selectedHabitId, activeSession])

  // Keep elapsed time accurate using the database start time.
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

  function formatDuration(totalSeconds) {
    const seconds = Math.max(0, Math.floor(totalSeconds))
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const remainingSeconds = seconds % 60

    return [hours, minutes, remainingSeconds]
      .map((value) => String(value).padStart(2, '0'))
      .join(':')
  }

  function formatTotalTime(totalSeconds) {
    const totalMinutes = Math.floor(totalSeconds / 60)
    const hours = Math.floor(totalMinutes / 60)
    const minutes = totalMinutes % 60

    if (hours > 0) {
      return `${hours}h ${minutes}m`
    }

    return `${minutes}m`
  }

  // Start a timer and immediately create its database record.
  async function startTimer() {
    if (!selectedHabitId) {
      alert('Please create or select a habit first.')
      return
    }

    if (!userId) {
      alert('Please log in to track your focus sessions.')
      return
    }

    if (sessionsLoading || startingSession || activeSession) return

    const habit = habits.find(
      (item) => String(item.id) === selectedHabitId
    )

    if (!habit) return

    try {
      setStartingSession(true)
      setSessionsError('')

      const newSession = await createActiveFocusSession(
        {
          habitId: String(habit.id),
          habitName: habit.name,
          startTime: new Date().toISOString(),
        },
        userId
      )

      setActiveSession(newSession)
    } catch (error) {
      console.error('Could not start focus session:', error)

      // Check whether another tab or device already started a session.
      try {
        const existingSession = await getActiveFocusSession(userId)

        if (existingSession) {
          setActiveSession(existingSession)
          alert('An active timer was found and has been resumed.')
        } else {
          alert(
            'Could not start the timer. Please try again.'
          )
        }
      } catch (loadError) {
        console.error('Could not retrieve active session:', loadError)
        alert('Could not start the timer. Please try again.')
      }
    } finally {
      setStartingSession(false)
    }
  }

  // Stop the timer by updating the same database record.
  async function stopTimer() {
    if (!activeSession || savingSession) return

    if (!userId) {
      alert('Please log in to save your focus session.')
      return
    }

    const endTime = new Date()

    const startTime = new Date(activeSession.startTime)

    const durationSeconds = Math.max(
      0,
      Math.floor(
        (endTime.getTime() - startTime.getTime()) / 1000
      )
    )

    try {
      setSavingSession(true)
      setSessionsError('')

      const savedSession = await completeFocusSession(
        activeSession.id,
        endTime.toISOString(),
        durationSeconds,
        userId
      )

      setSessions((previous) => [
        savedSession,
        ...previous,
      ])

      setActiveSession(null)
    } catch (error) {
      console.error('Could not complete focus session:', error)

      alert(
        'Could not save your session. Your timer is still active. Please try again.'
      )
    } finally {
      setSavingSession(false)
    }
  }

  function isToday(timestamp) {
    const date = new Date(timestamp)
    const today = new Date()

    return date.toDateString() === today.toDateString()
  }

  const todaySessions = sessions.filter((session) =>
    isToday(session.startTime)
  )

  const todaySeconds = todaySessions.reduce(
    (total, session) => total + (session.durationSeconds || 0),
    0
  )

  const todayTotalSeconds =
    todaySeconds +
    (activeSession && isToday(activeSession.startTime)
      ? elapsedSeconds
      : 0)

  // Calculate accumulated time separately for every habit.
  const habitTimeTotals = habits.map((habit) => {
    const completedSeconds = sessions
      .filter(
        (session) =>
          String(session.habitId) === String(habit.id)
      )
      .reduce(
        (total, session) => total + (session.durationSeconds || 0),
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
          {sessionsLoading
            ? 'LOADING TIMER'
            : activeSession
              ? 'TIMER RUNNING'
              : 'READY TO FOCUS'}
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
          disabled={Boolean(activeSession) || sessionsLoading}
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
              disabled={
                habits.length === 0 ||
                !userId ||
                sessionsLoading ||
                startingSession ||
                Boolean(sessionsError)
              }
            >
              {startingSession
                ? 'Starting Timer...'
                : '▶ Start Focusing'}
            </button>
          ) : (
            <button
              type="button"
              className="focus-stop-btn"
              onClick={stopTimer}
              disabled={savingSession}
            >
              {savingSession
                ? 'Saving Session...'
                : '■ Stop & Save Session'}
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

      {/* TOTAL TIME PER HABIT */}
      <div className="focus-habit-totals">
        <div className="focus-habit-totals-heading">
          <div>
            <h3>📊 Total Time Per Habit</h3>
            <p>See how much time you've invested in each activity.</p>
          </div>

          <span>ALL TIME</span>
        </div>

        {sessionsLoading ? (
          <p className="focus-no-sessions">
            Loading your habit totals...
          </p>
        ) : sessionsError ? (
          <p className="focus-no-sessions">
            Your totals couldn't be loaded. Please refresh the page.
          </p>
        ) : habits.length === 0 ? (
          <p className="focus-no-sessions">
            Add habits to start tracking your time.
          </p>
        ) : (
          <div className="focus-habit-total-list">
            {[...habitTimeTotals]
              .sort((a, b) => b.totalSeconds - a.totalSeconds)
              .map((habit) => (
                <div className="focus-habit-total-item" key={habit.id}>
                  <div className="focus-habit-total-info">
                    <strong>{habit.name}</strong>

                    <span>
                      {formatTotalTime(habit.totalSeconds)}
                    </span>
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

      {sessionsError && (
        <p className="focus-empty-message">
          {sessionsError}
        </p>
      )}

      <div className="focus-history">
        <div className="focus-history-heading">
          <h3>Recent Sessions</h3>
          <span>{sessions.length} saved</span>
        </div>

        {sessionsLoading ? (
          <p className="focus-no-sessions">
            Loading your session history...
          </p>
        ) : sessions.length === 0 ? (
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