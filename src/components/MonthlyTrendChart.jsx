
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'

function MonthlyTrendChart({ habits }) {
  const today = new Date()

  const data = Array.from({ length: 30 }, (_, index) => {
    const date = new Date(today)
    date.setDate(today.getDate() - (29 - index))

    const dateKey = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0'),
    ].join('-')

    const completed = habits.filter((habit) =>
      habit.completedDates.includes(dateKey)
    ).length

    return {
      date: dateKey,
      day: date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
      }),
      completed,
    }
  })

  return (
    <div className="monthly-trend-card">
      <div className="monthly-trend-header">
        <div>
          <h3>Monthly Progress</h3>
          <p>Your daily habit completion over the last 30 days</p>
        </div>

        <span className="trend-badge">Last 30 days</span>
      </div>

      <div className="monthly-trend-chart">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient
                id="monthlyProgressGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#7866e8"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="#7866e8"
                  stopOpacity={0.02}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#eeedf5"
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              dataKey="day"
              tick={{ fill: '#85839a', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              interval={4}
            />

            <YAxis
              allowDecimals={false}
              domain={[0, Math.max(1, habits.length)]}
              tick={{ fill: '#85839a', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #e9e6f5',
                boxShadow: '0 8px 24px rgba(40, 30, 90, 0.08)',
              }}
              formatter={(value) => [
                `${value} habit${value === 1 ? '' : 's'}`,
                'Completed',
              ]}
              labelFormatter={(label) => `Date: ${label}`}
            />

            <Area
              type="monotone"
              dataKey="completed"
              stroke="#7866e8"
              strokeWidth={3}
              fill="url(#monthlyProgressGradient)"
              activeDot={{ r: 5, strokeWidth: 0 }}
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default MonthlyTrendChart
