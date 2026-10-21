
import { supabase } from './supabase'

// Load habits belonging to the signed-in user.
export async function getHabits() {
  const { data, error } = await supabase
    .from('habits')
    .select('*')
    .order('created_at', { ascending: true })

  if (error) throw error

  return data.map((habit) => ({
    id: habit.id,
    name: habit.name,
    completedDates: habit.completed_dates,
  }))
}

// Create a new habit.
export async function createHabit(name, completedDates = []) {
  const { data, error } = await supabase
    .from('habits')
    .insert({
      name: name.trim(),
      completed_dates: completedDates,
    })
    .select()
    .single()

  if (error) throw error

  return {
    id: data.id,
    name: data.name,
    completedDates: data.completed_dates,
  }
}

// Update a habit.
export async function updateHabit(id, changes) {
  const updates = {}

  if (changes.name !== undefined) {
    updates.name = changes.name.trim()
  }

  if (changes.completedDates !== undefined) {
    updates.completed_dates = changes.completedDates
  }

  const { error } = await supabase
    .from('habits')
    .update(updates)
    .eq('id', id)

  if (error) throw error
}

// Delete a habit.
export async function deleteHabit(id) {
  const { error } = await supabase
    .from('habits')
    .delete()
    .eq('id', id)

  if (error) throw error
}
