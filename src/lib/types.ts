export type Event = {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  event_date: string;
  color: string;
  icon: string;
  background_key: string | null;
  countdown_format: 'days_until' | 'days_since';
  is_archived: boolean;
  is_recurring: boolean;
  recurrence_interval: { unit: string; value: number } | null;
  show_days_before: number;
  reminder_overrides: number[] | null;
  created_at: string;
  updated_at: string;
};

export type EventInsert = Pick<Event, 'title' | 'event_date'> &
  Partial<Pick<Event, 'description' | 'color' | 'icon' | 'background_key' | 'countdown_format' | 'is_recurring' | 'recurrence_interval' | 'show_days_before' | 'reminder_overrides'>>;

export type EventUpdate = Partial<Omit<Event, 'id' | 'user_id' | 'created_at'>>;
