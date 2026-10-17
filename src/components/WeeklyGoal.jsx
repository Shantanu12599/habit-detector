
import { useEffect, useState } from 'react'

function WeeklyGoal({ habits }) {
  const [weeklyGoal, setWeeklyGoal] = useState(() => {
    const savedGoal = localStorage.getItem('weeklyHabitGoal')
    return savedGoal ? Number(savedGoal) : 20
  })

  const [editing, setEditing] = useState(false)
  const [goalInput, setGoalInput] = useState(String(weeklyGoal))

  const today = new Date()
  const dayOfWeek = today.getDay()
  const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek

  const monday = new Date(today)
  monday.setDate(today.getDate() + mondayOffset)
  monday.setHours(0, 0, 0, 0)

  const weekDates = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday)
    date.setDate(monday.getDate() + index)

    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0')
    ].join('-')
  })

  const completedThisWeek = habits.reduce((total, habit) => {
    return total + weekDates.filter((date) =>
      habit.completedDates?.includes(date)
    ).length
  }, 0)

  const progress = weeklyGoal > 0
    ? Math.min(100, Math.round((completedThisWeek / weeklyGoal) * 100))
    : 0

  const saveGoal = () => {
    const parsedGoal = Number(goalInput)

    if (!Number.isInteger(parsedGoal) || parsedGoal < 1 || parsedGoal > 500) {
      return
    }

    setWeeklyGoal(parsedGoal)
    localStorage.setItem('weeklyHabitGoal', String(parsedGoal))
    setEditing(false)
  }

  useEffect(() => {
    setGoalInput(String(weeklyGoal))
  }, [weeklyGoal])

  return (
    <section className="weekly-goal-card" id="weekly-goal">
      <div className="weekly-goal-top">
        <div>
          <span className="weekly-goal-eyebrow">YOUR WEEKLY TARGET</span>
          <h2>Make this week count</h2>
          <p>Small wins add up. Keep your momentum going.</p>
        </div>

        <div className="weekly-goal-icon">🎯</div>
      </div>

      <div className="weekly-goal-progress-row">
        <div>
          <strong>{completedThisWeek}</strong>
          <span> / {weeklyGoal} completions</span>
        </div>
        <strong className="weekly-goal-percent">{progress}%</strong>
      </div>

      <div
        className="weekly-goal-track"
        role="progressbar"
        aria-valuenow={Math.min(completedThisWeek, weeklyGoal)}
        aria-valuemin={0}
        aria-valuemax={weeklyGoal}
        aria-label="Weekly habit goal progress"
      >
        <div style={{ width: `${progress}%` }} />
      </div>

      <div className="weekly-goal-bottom">
        <span>
          {completedThisWeek >= weeklyGoal
            ? '🎉 Weekly target achieved! Excellent work.'
            : `${Math.max(0, weeklyGoal - completedThisWeek)} more completions to reach your target.`}
        </span>

        {!editing ? (
          <button
            type="button"
            className="weekly-goal-edit"
            onClick={() => {
              setGoalInput(String(weeklyGoal))
              setEditing(true)
            }}
          >
            Edit goal
          </button>
        ) : (
          <div className="weekly-goal-editor">
            <input
              type="number"
              min="1"
              max="500"
              value={goalInput}
              onChange={(event) => setGoalInput(event.target.value)}
              aria-label="Weekly completion goal"
            />
            <button type="button" onClick={saveGoal}>Save</button>
            <button
              type="button"
              onClick={() => setEditing(false)}
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default WeeklyGoal
