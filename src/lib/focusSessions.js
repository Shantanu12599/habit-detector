import { supabase } from './supabase'

// Convert a Supabase row into the format used by React.
function mapFocusSession(session) {
  if (!session) return null

  return {
    id: session.id,
    habitId: session.habit_id,
    habitName: session.habit_name,
    startTime: session.start_time,
    endTime: session.end_time,
    durationSeconds: session.duration_seconds,
  }
}

// Load completed sessions belonging to the signed-in user.
export async function getFocusSessions(userId) {
  const { data, error } = await supabase
    .from('focus_sessions')
    .select('*')
    .eq('user_id', userId)
    .not('end_time', 'is', null)
    .order('start_time', { ascending: false })

  if (error) throw error

  return data.map(mapFocusSession)
}

// Retrieve the currently active session.
export async function getActiveFocusSession(userId) {
  const { data, error } = await supabase
    .from('focus_sessions')
    .select('*')
    .eq('user_id', userId)
    .is('end_time', null)
    .order('start_time', { ascending: false })
    .limit(1)
    .maybeSingle()

  if (error) throw error

  return mapFocusSession(data)
}

// Create a new active session when the user starts the timer.
export async function createActiveFocusSession(session, userId) {
  const { data, error } = await supabase
    .from('focus_sessions')
    .insert({
      user_id: userId,
      habit_id: String(session.habitId),
      habit_name: session.habitName,
      start_time: session.startTime,
      end_time: null,
      duration_seconds: 0,
    })
    .select()
    .single()

  if (error) throw error

  return mapFocusSession(data)
}

// Update the existing active session when the user stops the timer.
export async function completeFocusSession(
  sessionId,
  endTime,
  durationSeconds,
  userId
) {
  const { data, error } = await supabase
    .from('focus_sessions')
    .update({
      end_time: endTime,
      duration_seconds: durationSeconds,
    })
    .eq('id', sessionId)
    .eq('user_id', userId)
    .is('end_time', null)
    .select()
    .single()

  if (error) throw error

  return mapFocusSession(data)
}

// Keep this function for migrating older completed localStorage sessions.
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

  return mapFocusSession(data)
}