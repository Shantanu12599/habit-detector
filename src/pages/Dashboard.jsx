
import { useState, useEffect } from 'react'
import DonutChart from '../components/DonutChart'
function Dashboard() {

    const [habit, setHabit] = useState('')
    const [habits, setHabits] = useState(() => {
  const savedHabits = localStorage.getItem('habits')

  return savedHabits ? JSON.parse(savedHabits) : []
})

useEffect(() => {
  localStorage.setItem('habits', JSON.stringify(habits))
}, [habits])
  
    const now = new Date()

   const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0')
   
   ].join('-')

   const [selectedDate, setSelectedDate] = useState(today)

   const [displayedMonth, setDisplayedMonth] = useState(new Date())

   const monthYear = displayedMonth.toLocaleDateString('en-IN', {
      month: 'long',
      year: 'numeric'
     })

     
   const daysInMonth = new Date(
    displayedMonth.getFullYear(),
    displayedMonth.getMonth() + 1,
  0
   ).getDate()

   const firstDayOfMonth = new Date(
    displayedMonth.getFullYear(),
    displayedMonth.getMonth(),
  1
   ).getDay()

    const startingDay = firstDayOfMonth === 0
  ? 6
  : firstDayOfMonth - 1

  
const calendarDays = [
  ...Array(startingDay).fill(null),
  ...Array.from(
    { length: daysInMonth },
    (_, index) => index + 1
  )
]



    const formattedDate = new Date().toLocaleDateString('en-IN', {
       weekday: 'long',
       year: 'numeric',
       month: 'long',
       day: 'numeric'
       })

       
const weekDates = []

const currentDate = new Date()
const dayOfWeek = currentDate.getDay()

const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek

const monday = new Date(currentDate)
monday.setDate(currentDate.getDate() + mondayOffset)

for (let i = 0; i < 7; i++) {
  const date = new Date(monday)
  date.setDate(monday.getDate() + i)

  const dateString = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')
  ].join('-')

  weekDates.push(dateString)
}


   function addHabit() {
  if (habit.trim() === '') {
    return
  }

setHabits([
  ...habits,
  {
    name: habit,
    completedDates: []
  }
])
  setHabit('')
}


function toggleHabit(index) {
  const updatedHabits = [...habits]
  const completedDates = [
    ...updatedHabits[index].completedDates
  ]

  if (completedDates.includes(selectedDate)) {
    updatedHabits[index].completedDates =
      completedDates.filter(date => date !== selectedDate)
  } else {
    updatedHabits[index].completedDates = [
      ...completedDates,
      selectedDate
    ]
  }

  setHabits(updatedHabits)
}


function deleteHabit(index) {
  const updatedHabits = habits.filter(
    (_, i) => i !== index
  )

  setHabits(updatedHabits)
}


function editHabit(index) {
  const newName = prompt('Enter the new habit name:')

  if (newName === null || newName.trim() === '') {
    return
  }

  const updatedHabits = [...habits]

  updatedHabits[index] = {
    ...updatedHabits[index],
    name: newName.trim()
  }

  setHabits(updatedHabits)
}



function getWeeklyProgress(item) {
  const completedThisWeek = weekDates.filter(date =>
    item.completedDates.includes(date)
  ).length

  const percentage = Math.round(
    (completedThisWeek / 7) * 100
  )

  return {
    completed: completedThisWeek,
    percentage: percentage
  }
}


function getCurrentStreak(item) {
  const completedDates = item.completedDates

  const dateToString = (date) => [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')
  ].join('-')

  const currentDate = new Date()
  const todayString = dateToString(currentDate)

  const yesterday = new Date(currentDate)
  yesterday.setDate(yesterday.getDate() - 1)

  const yesterdayString = dateToString(yesterday)

  if (
    !completedDates.includes(todayString) &&
    !completedDates.includes(yesterdayString)
  ) {
    return 0
  }

  let streak = 0
  const checkDate = new Date(currentDate)

  if (!completedDates.includes(todayString)) {
    checkDate.setDate(checkDate.getDate() - 1)
  }

  while (completedDates.includes(dateToString(checkDate))) {
    streak++
    checkDate.setDate(checkDate.getDate() - 1)
  }

  return streak
}


function getLongestStreak(item) {
  const dates = [...new Set(item.completedDates)].sort()

  let longestStreak = 0
  let currentStreak = 0
  let previousDate = null

  for (const dateString of dates) {
    const currentDate = new Date(`${dateString}T12:00:00`)

    if (previousDate === null) {
      currentStreak = 1
    } else {
      const difference =
        (currentDate - previousDate) / (1000 * 60 * 60 * 24)

      if (difference === 1) {
        currentStreak++
      } else {
        currentStreak = 1
      }
    }

    longestStreak = Math.max(longestStreak, currentStreak)
    previousDate = currentDate
  }

  return longestStreak
}



function previousMonth() {
  setDisplayedMonth(new Date(
    displayedMonth.getFullYear(),
    displayedMonth.getMonth() - 1,
    1
  ))
}

function nextMonth() {
  setDisplayedMonth(new Date(
    displayedMonth.getFullYear(),
    displayedMonth.getMonth() + 1,
    1
  ))
}





const totalHabits = habits.length

const completedHabits = habits.filter(
  habit => habit.completedDates.includes(selectedDate)
).length

const remainingHabits =
  totalHabits - completedHabits

const completionPercentage =
  totalHabits === 0
    ? 0
    : Math.round((completedHabits / totalHabits) * 100)




  return (
  <div>
    <h1>Dashboard</h1>
    
<div className="month-navigation">
  <button onClick={previousMonth}>
    ← Previous
  </button>

  <h2>{monthYear}</h2>

  <button onClick={nextMonth}>
    Next →
  </button>
</div>


<div className="monthly-calendar">
  <div className="calendar-weekdays">
    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
      <div key={day}>{day}</div>
    ))}
  </div>

 
<div className="calendar-grid">
  {calendarDays.map((day, index) => {
    if (day === null) {
      return <div key={index} className="calendar-cell empty-cell"></div>
    }

    const dateString = [
      displayedMonth.getFullYear(),
      String(displayedMonth.getMonth() + 1).padStart(2, '0'),
      String(day).padStart(2, '0')
    ].join('-')

    const isSelected = selectedDate === dateString

    const hasCompletedHabit = habits.some(item =>
      item.completedDates.includes(dateString)
    )

    return (
      <div
        key={index}
        className={`calendar-cell ${isSelected ? 'selected-day' : ''}`}
        onClick={() => setSelectedDate(dateString)}
      >
        <span>{day}</span>

        {hasCompletedHabit && (
          <span className="day-completed">✓</span>
        )}
      </div>
    )
  })}
</div>

</div>


    <p className="current-date">{formattedDate}</p>

   <div className="stats-container">

  <div className="stat-card">
    <h3>Total Habits</h3>
    <p>{totalHabits}</p>
  </div>

  <div className="stat-card">
    <h3>Completed</h3>
    <p>{completedHabits}</p>
  </div>

  <div className="stat-card">
    <h3>Remaining</h3>
    <p>{remainingHabits}</p>
  </div>

  <div className="stat-card">
    <h3>Progress</h3>
    <p>{completionPercentage}%</p>
  </div>

</div>

 <div className="progress-section">
  <div className="progress-header">
   <h3>
  {selectedDate === today ? "Today's Progress" : 'Selected Day Progress'}
</h3>
    <span>{completionPercentage}%</span>
  </div>

  <div className="progress-bar">
    <div
      className="progress-fill"
      style={{ width: `${completionPercentage}%` }}
    ></div>
  </div>
</div>
    <input
      type="text"
      placeholder="Enter a habit"
      value={habit}
      onChange={(e) => setHabit(e.target.value)}
    />

    <button onClick={addHabit}>
       Add Habit
    </button>

    <p>Current Habit: {habit}</p>
    

<div className="weekly-calendar">
  <h2>This Week</h2>

  <div className="week-days">
    {weekDates.map((date) => (
      <div
        className={`week-day ${
          selectedDate === date ? 'selected-day' : ''
        }`}
        key={date}
        onClick={() => setSelectedDate(date)}
      >
        <span>
          {new Date(`${date}T12:00:00`).toLocaleDateString(
            'en-IN',
            { weekday: 'short' }
          )}
        </span>

        <strong>
          {new Date(`${date}T12:00:00`).getDate()}
        </strong>
        {habits.some(habit =>
          habit.completedDates.includes(date)
          ) && (
         <span className="day-completed">✓</span>
         )}
      </div>
    ))}
  </div>
</div>


   
<h2>My Habits</h2>

<ul>
  {habits.map((item, index) => {
    const weeklyProgress = getWeeklyProgress(item)

    return (
     <li
  key={index}
  className={`habit-item ${
    item.completedDates.includes(selectedDate)
      ? 'completed-habit'
      : ''
  }`}
>
        <input
          type="checkbox"
          checked={item.completedDates.includes(selectedDate)}
          onChange={() => toggleHabit(index)}
        />

        <strong>{item.name}</strong>
       <button
       type="button"
         className="habit-edit-btn"
         onClick={() => editHabit(index)}
            >
              Edit
              </button>

              <button
              type="button"
              className="habit-delete-btn"
              onClick={() => deleteHabit(index)}
              >
         Delete
    </button>
       </li>
    )
  })}
</ul>

<h2>Weekly Habit Analytics</h2>


<div className="weekly-analytics">
  {habits.map((item, index) => {
    const weeklyProgress = getWeeklyProgress(item)

    return (
      <div className="analytics-card" key={index}>
        <h3>{item.name}</h3>

        <div className="analytics-card-content">
          <DonutChart
            percentage={weeklyProgress.percentage}
          />

          <div className="analytics-streaks">
            <p>
              🔥 Current streak
              <strong>{getCurrentStreak(item)} days</strong>
            </p>

            <p>
              🏆 Longest streak
              <strong>{getLongestStreak(item)} days</strong>
            </p>
          </div>
        </div>

        <p>
          {weeklyProgress.completed} of 7 days completed
        </p>
      </div>
    )
  })}
</div>


  </div>
)
}

export default Dashboard