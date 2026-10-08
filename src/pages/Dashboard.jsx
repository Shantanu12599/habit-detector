
import { useState } from 'react'
function Dashboard() {

    const [habit, setHabit] = useState('')
    const [habits, setHabits] = useState([])
    
   function addHabit() {
  if (habit.trim() === '') {
    return
  }

  setHabits([...habits, habit])
  setHabit('')
}

  return (
  <div>
    <h1>Dashboard</h1>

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
    <li key={index}>{item}</li>
  ))}
</ul>
  </div>
)
}

export default Dashboard