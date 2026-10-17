
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

function WeeklyActivityChart({ habits, selectedDate }) {
  const selected = new Date(`${selectedDate}T12:00:00`)

  // Find the Monday of the selected week.
  const monday = new Date(selected)
  const day = monday.getDay()
  monday.setDate(monday.getDate() - (day === 0 ? 6 : day - 1))

  const data = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday)
    date.setDate(monday.getDate() + index)

    const dateKey = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0'),
    ].join('-')

    const completed = habits.filter((habit) =>
      habit.completedDates?.includes(dateKey)
    ).length

    return {
      day: date.toLocaleDateString('en-IN', { weekday: 'short' }),
      completed,
      date: dateKey,
    }
  })

  return (
    <section className="activity-chart-card">
      <div className="activity-chart-header">
        <div>
          <h2>Weekly Activity</h2>
          <p>Your completed habits throughout the week</p>
        </div>
        <span className="activity-chart-badge">This week</span>
      </div>

      <div className="activity-chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 12, right: 8, left: -18, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9edf5" />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#7b8498', fontSize: 12 }}
              dy={10}
            />
            <YAxis
              allowDecimals={false}
              domain={[0, (max) => Math.max(max, 4)]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#7b8498', fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: '#f3f5fb' }}
              contentStyle={{
                borderRadius: 12,
                border: '1px solid #e9edf5',
                boxShadow: '0 8px 24px rgba(20, 30, 60, 0.08)',
              }}
              formatter={(value) => [value, 'Habits completed']}
              labelFormatter={(label, items) =>
                items?.[0]?.payload?.date || label
              }
            />
            <Bar
              dataKey="completed"
              fill="#6658e8"
              radius={[7, 7, 0, 0]}
              maxBarSize={38}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default WeeklyActivityChart
