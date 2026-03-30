import { supabase } from './supabase';
import { Event, EventInsert, EventUpdate } from './types';

export async function fetchEvents(): Promise<Event[]> {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('is_archived', false)
    .order('event_date', { ascending: true });

  if (error) throw error;
  return data ?? [];
}

export async function fetchEvent(id: string): Promise<Event> {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

export async function createEvent(event: EventInsert): Promise<Event> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('events')
    .insert({ ...event, user_id: user.id })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateEvent(id: string, updates: EventUpdate): Promise<Event> {
  const { data, error } = await supabase
    .from('events')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteEvent(id: string): Promise<void> {
  const { error } = await supabase
    .from('events')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

export async function cloneEvent(id: string): Promise<Event> {
  const original = await fetchEvent(id);
  const { id: _, user_id, created_at, updated_at, ...rest } = original;
  return createEvent({ ...rest, title: `${rest.title} (copy)` });
}

export async function fetchArchivedEvents(): Promise<Event[]> {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('is_archived', true)
    .order('event_date', { ascending: true });

  if (error) throw error;
  return data ?? [];
}

export async function archiveEvent(id: string): Promise<Event> {
  return updateEvent(id, { is_archived: true });
}

export async function unarchiveEvent(id: string): Promise<Event> {
  return updateEvent(id, { is_archived: false });
}
