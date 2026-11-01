
import { useState, useEffect } from 'react'
import DonutChart from '../components/DonutChart'
import MonthlyTrendChart from '../components/MonthlyTrendChart'
import DashboardSidebar from '../components/DashboardSidebar'
import WeeklyActivityChart from '../components/WeeklyActivityChart'
import HabitPerformance from '../components/HabitPerformance'
import WeeklyGoal from '../components/WeeklyGoal'
import { useAuth } from '../context/AuthContext'
import FocusTimer from '../components/FocusTimer'
import {
  getHabits,
  createHabit,
  updateHabit,
  deleteHabit as removeHabit,
} from '../lib/habits'

function Dashboard() {

   
const [habit, setHabit] = useState('')
const [habits, setHabits] = useState([])
const [habitsLoading, setHabitsLoading] = useState(true)

const { user, loading: authLoading } = useAuth()

useEffect(() => {
  if (authLoading) return

  if (!user) {
    setHabits([])
    setHabitsLoading(false)
    return
  }

  let cancelled = false

  async function loadHabits() {
    setHabitsLoading(true)

    try {
      let savedHabits = await getHabits()

      // Import existing browser habits if this account
      // has no habits in Supabase yet.
      if (savedHabits.length === 0) {
        const localHabits = JSON.parse(
          localStorage.getItem('habits') || '[]'
        )

        if (localHabits.length > 0) {
          for (const item of localHabits) {
           await createHabit(item.name, item.completedDates || [])
          }

          savedHabits = await getHabits()
          localStorage.removeItem('habits')
        }
      }

      if (!cancelled) {
        setHabits(savedHabits)
      }
    } catch (error) {
      console.error('Unable to load habits:', error.message)
    } finally {
      if (!cancelled) {
        setHabitsLoading(false)
      }
    }
  }

  loadHabits()

  return () => {
    cancelled = true
  }
}, [user, authLoading])

  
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


  
async function addHabit() {
  const habitName = habit.trim()

  if (!habitName) {
    return
  }

  try {
    const newHabit = await createHabit(habitName)

    setHabits((currentHabits) => [
      ...currentHabits,
      newHabit,
    ])

    setHabit('')
  } catch (error) {
    console.error('Unable to add habit:', error.message)
    alert('Could not save your habit. Please try again.')
  }
}




async function toggleHabit(index) {
  const selectedHabit = habits[index]

  if (!selectedHabit?.id) {
    alert('This habit has no database ID. Please reload your habits.')
    return
  }

  const completedDates = selectedHabit.completedDates || []

  const updatedDates = completedDates.includes(selectedDate)
    ? completedDates.filter((date) => date !== selectedDate)
    : [...completedDates, selectedDate]

  try {
    await updateHabit(selectedHabit.id, {
      completedDates: updatedDates,
    })

    setHabits((currentHabits) =>
      currentHabits.map((item) =>
        item.id === selectedHabit.id
          ? { ...item, completedDates: updatedDates }
          : item
      )
    )
  } catch (error) {
    console.error('Unable to update habit:', error.message)
    alert('Could not save your habit completion. Please try again.')
  }
}



async function deleteHabit(index) {
  const selectedHabit = habits[index]

  if (!selectedHabit?.id) {
    alert('This habit has no database ID. Please reload your habits.')
    return
  }

  const confirmed = window.confirm(
    `Are you sure you want to delete "${selectedHabit.name}"?`
  )

  if (!confirmed) {
    return
  }

  try {
    await removeHabit(selectedHabit.id)

    setHabits((currentHabits) =>
      currentHabits.filter(
        (item) => item.id !== selectedHabit.id
      )
    )
  } catch (error) {
    console.error('Unable to delete habit:', error.message)
    alert('Could not delete your habit. Please try again.')
  }
}



async function editHabit(index) {
  const selectedHabit = habits[index]

  if (!selectedHabit?.id) {
    alert('This habit has no database ID. Please reload your habits.')
    return
  }

  const newName = prompt('Enter the new habit name:')

  if (newName === null || newName.trim() === '') {
    return
  }

  const trimmedName = newName.trim()

  try {
    await updateHabit(selectedHabit.id, {
      name: trimmedName,
    })

    setHabits((currentHabits) =>
      currentHabits.map((item) =>
        item.id === selectedHabit.id
          ? { ...item, name: trimmedName }
          : item
      )
    )
  } catch (error) {
    console.error('Unable to edit habit:', error.message)
    alert('Could not update your habit. Please try again.')
  }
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


const selectedDateCompleted = habits.filter((item) =>
  item.completedDates.includes(selectedDate)
).length

const selectedDateRemaining = habits.length - selectedDateCompleted

const dailyInsight =
  habits.length === 0
    ? 'Add your first habit to start building a stronger routine.'
    : selectedDateRemaining === 0
      ? 'Amazing work! You have completed every habit for this day.'
      : selectedDateCompleted === 0
        ? 'A fresh start awaits. Complete your first habit to build momentum.'
        : `Great progress! You have ${selectedDateRemaining} habit${selectedDateRemaining === 1 ? '' : 's'} left for this day.`



return (
  <div className="dashboard-page">
      <DashboardSidebar />
    <div className="dashboard-main-content">
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">YOUR PERSONAL WORKSPACE</p>
          <h1>Dashboard</h1>
          <p className="dashboard-subtitle">
            Build better habits, one day at a time.
          </p>
        </div>

        <div className="dashboard-date-badge">
          {formattedDate}
        </div>
      </header>

      
<div className="dashboard-welcome-banner">
  <div className="welcome-banner-content">
    <span className="welcome-eyebrow">YOUR PERSONAL WORKSPACE</span>
    <h2>Small steps. Big changes.</h2>
    <p>
      Every habit you complete is a promise you keep to yourself.
      Keep building your consistency, one day at a time.
    </p>
  </div>

  <div className="welcome-banner-decoration">
    <div className="welcome-banner-circle">✦</div>
    <span>Progress over perfection</span>
  </div>
</div>

<FocusTimer
  key={user?.id || 'guest'}
  habits={habits}
  userId={user?.id}
/>
    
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


<section className="daily-insights-card">
  <div className="daily-insights-icon">✦</div>

  <div className="daily-insights-content">
    <span className="daily-insights-label">DAILY INSIGHT</span>
    <h3>Your consistency matters</h3>
    <p>{dailyInsight}</p>
  </div>

  <div className="daily-insights-count">
    <strong>{selectedDateCompleted}/{habits.length}</strong>
    <span>habits completed</span>
  </div>
</section>

<WeeklyGoal habits={habits} />
    
<div className="add-habit-section">
  <div className="add-habit-heading">
    <h2>Build a better routine</h2>
    <p>Small actions every day lead to big results.</p>
  </div>

  <div className="add-habit-form">
    <input
      type="text"
      placeholder="e.g. Read for 20 minutes"
      value={habit}
      onChange={(e) => setHabit(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') addHabit()
      }}
    />

    <button onClick={addHabit}>
      + Add Habit
    </button>
  </div>
</div>

    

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


   

<h2 id="my-habits">My Habits</h2>

<ul>
  {habits.map((item, index) => {
    const isCompleted = item.completedDates.includes(selectedDate)

    return (
      <li
        key={index}
        className={`habit-item ${
          isCompleted ? 'completed-habit' : ''
        }`}
        onClick={() => toggleHabit(index)}
        style={{ cursor: 'pointer' }}
      >
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => toggleHabit(index)}
          onClick={(event) => event.stopPropagation()}
          aria-label={`Mark ${item.name} as complete`}
        />

        <strong>{item.name}</strong>

        <button
          type="button"
          className="habit-edit-btn"
          onClick={(event) => {
            event.stopPropagation()
            editHabit(index)
          }}
        >
          Edit
        </button>

        <button
          type="button"
          className="habit-delete-btn"
          onClick={(event) => {
            event.stopPropagation()
            deleteHabit(index)
          }}
        >
          Delete
        </button>
      </li>
    )
  })}
</ul>




<WeeklyActivityChart
  habits={habits}
  selectedDate={selectedDate}
/>

<h2 id="weekly-analytics">Weekly Habit Analytics</h2>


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

<div id="monthly-progress">
  <MonthlyTrendChart habits={habits} />
</div>
<HabitPerformance habits={habits} />

     </div>
  </div>
  </div>
)
}
export default Dashboard