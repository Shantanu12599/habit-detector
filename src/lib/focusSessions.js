
import { supabase } from './supabase'

// Load timer sessions belonging to the signed-in user.
export async function getFocusSessions(userId) {
  const { data, error } = await supabase
    .from('focus_sessions')
    .select('*')
    .eq('user_id', userId)
    .order('start_time', { ascending: false })

  if (error) throw error

  return data.map((session) => ({
    id: session.id,
    habitId: session.habit_id,
    habitName: session.habit_name,
    startTime: session.start_time,
    endTime: session.end_time,
    durationSeconds: session.duration_seconds,
  }))
}

// Save a completed timer session.
export async function createFocusSession(session, userId) {
  const { data, error } = await supabase
    .from('focus_sessions')
    .insert({
      user_id: userId,
      habit_id: String(session.habitId),
      habit_name: session.habitName,
      start_time: session.startTime,
      end_time: session.endTime,
      duration_seconds: session.durationSeconds,
    })
    .select()
    .single()

  if (error) throw error

  return {
    id: data.id,
    habitId: data.habit_id,
    habitName: data.habit_name,
    startTime: data.start_time,
    endTime: data.end_time,
    durationSeconds: data.duration_seconds,
  }
}
