
import { useState } from 'react'
function Dashboard() {

    const [habit, setHabit] = useState('')
    const [habits, setHabits] = useState([])
    
   function addHabit() {
  if (habit.trim() === '') {
    return
  }

setHabits([
  ...habits,
  {
    name: habit,
    completed: false
  }
])
  setHabit('')
}

 function toggleHabit(index) {
  const updatedHabits = [...habits]

     updatedHabits[index].completed =
    !updatedHabits[index].completed

  setHabits(updatedHabits)
}

const totalHabits = habits.length

const completedHabits = habits.filter(
  habit => habit.completed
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
    <h3>Today's Progress</h3>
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
    <h2>My Habits</h2>

<ul>
  {habits.map((item, index) => (
   <li key={index}>
  <input
  type="checkbox"
  checked={item.completed}
  onChange={() => toggleHabit(index)}
   />
  {item.name}
</li>
  ))}
</ul>
  </div>
)
}

export default Dashboard