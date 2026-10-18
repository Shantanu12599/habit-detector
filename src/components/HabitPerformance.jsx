
import { useState } from 'react'

function HabitPerformance({ habits }) {
  const [period, setPeriod] = useState(30)

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const dates = Array.from({ length: period }, (_, index) => {
    const date = new Date(today)
    date.setDate(today.getDate() - index)

    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0')
    ].join('-')
  })

  const performance = habits.map((habit) => {
    const completed = dates.filter((date) =>
      habit.completedDates?.includes(date)
    ).length

    return {
      name: habit.name,
      completed,
      rate: Math.round((completed / period) * 100)
    }
  }).sort((a, b) => b.rate - a.rate)

  const totalCompletions = performance.reduce(
    (total, habit) => total + habit.completed,
    0
  )

  const possibleCompletions = habits.length * period

  const overallRate = possibleCompletions
    ? Math.round((totalCompletions / possibleCompletions) * 100)
    : 0

  const bestHabit = performance[0]

  return (
    <section className="habit-performance" id="habit-performance">
      <div className="performance-heading">
        <div>
          <span className="performance-eyebrow">YOUR PERFORMANCE</span>
          <h2>Habit Performance</h2>
          <p>Track consistency and discover your strongest habits.</p>
        </div>

        <div className="performance-period-filter">
          {[7, 30, 90].map((days) => (
            <button
              key={days}
              type="button"
              className={period === days ? 'selected' : ''}
              onClick={() => setPeriod(days)}
            >
              {days} days
            </button>
          ))}
        </div>
      </div>

      <div className="performance-summary">
        <article className="performance-summary-card">
          <span>Overall completion</span>
          <strong>{overallRate}%</strong>
          <div className="performance-mini-track">
            <div style={{ width: `${overallRate}%` }} />
          </div>
        </article>

        <article className="performance-summary-card">
          <span>Total completions</span>
          <strong>{totalCompletions}</strong>
          <small>Across all habits</small>
        </article>

        <article className="performance-summary-card">
          <span>Top-performing habit</span>
          <strong className="performance-best-name">
            {bestHabit ? bestHabit.name : 'No habits yet'}
          </strong>
          <small>
            {bestHabit ? `${bestHabit.rate}% completion rate` : 'Add a habit to begin'}
          </small>
        </article>
      </div>

      <div className="performance-ranking">
        <div className="performance-ranking-heading">
          <h3>Habit consistency</h3>
          <span>Completion rate · {period} days</span>
        </div>

        {performance.length === 0 ? (
          <p className="performance-empty">
            Add your first habit to see your performance insights here.
          </p>
        ) : (
          performance.map((habit, index) => (
            <div className="performance-row" key={habit.name}>
              <div className="performance-rank">{index + 1}</div>

              <div className="performance-habit-info">
                <div className="performance-habit-label">
                  <strong>{habit.name}</strong>
                  <span>{habit.rate}%</span>
                </div>

                <div className="performance-track">
                  <div
                    className="performance-track-fill"
                    style={{ width: `${habit.rate}%` }}
                  />
                </div>

                <small>
                  {habit.completed} of {period} days completed
                </small>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default HabitPerformance
