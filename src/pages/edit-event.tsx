import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useUpdateEvent, useDeleteEvent } from '../hooks/use-events';
import { fetchEvent } from '../lib/events-api';
import { toDateInputValue, toTimeInputValue, hasTime } from '../lib/date-utils';
import { ColorPicker } from '../components/color-picker';
import { EmojiPicker } from '../components/emoji-picker';
import { BackgroundPicker } from '../components/background-picker';
import { ConfirmDialog } from '../components/confirm-dialog';
import { BackButton } from '../components/back-button';
import { Spinner } from '../components/spinner';

export function EditEventPage() {
  const { eventId } = useParams<{ eventId: string }>();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [includeTime, setIncludeTime] = useState(false);
  const [time, setTime] = useState('00:00');
  const [color, setColor] = useState('#6366f1');
  const [icon, setIcon] = useState('📅');

  const [backgroundKey, setBackgroundKey] = useState<string | null>(null);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showBackgroundPicker, setShowBackgroundPicker] = useState(false);
  const [isRecurring, setIsRecurring] = useState(false);
  const [recurrenceValue, setRecurrenceValue] = useState('1');
  const [recurrenceUnit, setRecurrenceUnit] = useState('years');
  const [showDaysBefore, setShowDaysBefore] = useState('30');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const updateMutation = useUpdateEvent();
  const deleteMutation = useDeleteEvent();

  useEffect(() => {
    if (!eventId) return;
    fetchEvent(eventId)
      .then((e) => {
        setTitle(e.title);
        setDescription(e.description ?? '');
        setDate(toDateInputValue(e.event_date));
        setIncludeTime(hasTime(e.event_date));
        setTime(toTimeInputValue(e.event_date));
        setColor(e.color);
        setIcon(e.icon);

        setBackgroundKey(e.background_key);
        setIsRecurring(e.is_recurring);
        if (e.recurrence_interval) {
          setRecurrenceValue(String(e.recurrence_interval.value));
          setRecurrenceUnit(e.recurrence_interval.unit);
        }
        setShowDaysBefore(String(e.show_days_before));
        setLoading(false);
      })
      .catch(() => {
        setErrorMsg('Failed to load event');
        setLoading(false);
      });
  }, [eventId]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!title.trim()) {
      setErrorMsg('Title is required');
      return;
    }
    try {
      await updateMutation.mutateAsync({
        id: eventId!,
        updates: {
          title: title.trim(),
          description: description.trim() || null,
          event_date: new Date(
            date + 'T' + (includeTime ? time : '00:00') + ':00',
          ).toISOString(),
          color,
          icon,
          background_key: backgroundKey,

          is_recurring: isRecurring,
          recurrence_interval: isRecurring
            ? { unit: recurrenceUnit, value: parseInt(recurrenceValue) || 1 }
            : null,
          show_days_before: parseInt(showDaysBefore) || 30,
        },
      });
      navigate('/');
    } catch {
      setErrorMsg('Failed to update event');
    }
  };

  const handleDelete = async () => {
    if (!eventId) return;
    try {
      await deleteMutation.mutateAsync(eventId);
      navigate('/');
    } catch {
      setErrorMsg('Failed to delete event');
    }
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner className="h-8 w-8 text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl p-4 pb-20 md:pb-4">
      <BackButton />
      <h1 className="mb-6 text-xl font-bold text-zinc-50">Edit Event</h1>

      <form onSubmit={handleSave} className="flex flex-col gap-4">
        {errorMsg && (
          <div className="rounded-lg border border-red-900 bg-red-950/50 p-3 text-center text-sm text-red-400">
            {errorMsg}
          </div>
        )}

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-zinc-400">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-900 p-3.5 text-zinc-50 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-zinc-400">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-900 p-3.5 text-zinc-50 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-zinc-400">
            Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-900 p-3.5 text-zinc-50 focus:border-indigo-500 focus:outline-none [color-scheme:dark]"
          />
        </div>

        <div>
          <label className="flex cursor-pointer items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900 p-3.5">
            <span className="text-sm text-zinc-50">Include time</span>
            <input
              type="checkbox"
              checked={includeTime}
              onChange={(e) => setIncludeTime(e.target.checked)}
              className="h-5 w-5 accent-indigo-600"
            />
          </label>
          {includeTime && (
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-800 bg-zinc-900 p-3.5 text-zinc-50 focus:border-indigo-500 focus:outline-none [color-scheme:dark]"
            />
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-zinc-400">
            Icon
          </label>
          <button
            type="button"
            className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2.5"
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          >
            <span className="text-2xl">{icon}</span>
            <span className="text-sm text-zinc-400">Change icon</span>
          </button>
          {showEmojiPicker && (
            <div className="mt-2">
              <EmojiPicker
                selected={icon}
                onSelect={(e) => {
                  setIcon(e);
                  setShowEmojiPicker(false);
                }}
              />
            </div>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-zinc-400">
            Color
          </label>
          <button
            type="button"
            className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2.5"
            onClick={() => setShowColorPicker(!showColorPicker)}
          >
            <div
              className="h-7 w-7 rounded-full"
              style={{ backgroundColor: color }}
            />
            <span className="text-sm text-zinc-400">Change color</span>
          </button>
          {showColorPicker && (
            <div className="mt-2">
              <ColorPicker
                selected={color}
                onSelect={(c) => {
                  setColor(c);
                  setShowColorPicker(false);
                }}
              />
            </div>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-zinc-400">
            Background Pattern
          </label>
          <button
            type="button"
            className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2.5"
            onClick={() => setShowBackgroundPicker(!showBackgroundPicker)}
          >
            <span className="text-sm text-zinc-400">
              {backgroundKey ?? 'None'}
            </span>
          </button>
          {showBackgroundPicker && (
            <div className="mt-2">
              <BackgroundPicker
                selected={backgroundKey}
                onSelect={(k) => {
                  setBackgroundKey(k);
                  setShowBackgroundPicker(false);
                }}
              />
            </div>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-zinc-400">
            Recurring Event
          </label>
          <label className="flex cursor-pointer items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900 p-3.5">
            <span className="text-sm text-zinc-50">This event repeats</span>
            <input
              type="checkbox"
              checked={isRecurring}
              onChange={(e) => setIsRecurring(e.target.checked)}
              className="h-5 w-5 accent-indigo-600"
            />
          </label>
          {isRecurring && (
            <div className="mt-3 flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-zinc-400">Every</span>
                <input
                  type="number"
                  min="1"
                  value={recurrenceValue}
                  onBlur={(e) => {
                    const n = parseInt(e.target.value);
                    if (!n || n < 1) setRecurrenceValue('1');
                  }}
                  onChange={(e) => setRecurrenceValue(e.target.value)}
                  className="w-16 rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-center text-sm text-zinc-50 focus:border-indigo-500 focus:outline-none"
                />
                <div className="flex gap-1">
                  {['days', 'weeks', 'months', 'years'].map((u) => (
                    <button
                      key={u}
                      type="button"
                      className={`rounded-lg px-2.5 py-1.5 text-sm ${
                        recurrenceUnit === u
                          ? 'bg-indigo-600 text-white'
                          : 'border border-zinc-800 bg-zinc-900 text-zinc-400'
                      }`}
                      onClick={() => setRecurrenceUnit(u)}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-zinc-400">Show in main list</span>
                <input
                  type="number"
                  min="1"
                  value={showDaysBefore}
                  onBlur={(e) => {
                    const n = parseInt(e.target.value);
                    if (!n || n < 1) setShowDaysBefore('1');
                  }}
                  onChange={(e) => setShowDaysBefore(e.target.value)}
                  className="w-16 rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-center text-sm text-zinc-50 focus:border-indigo-500 focus:outline-none"
                />
                <span className="text-sm text-zinc-400">days before</span>
              </div>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={updateMutation.isPending}
          className="mt-4 rounded-lg py-3.5 font-semibold text-white transition-colors disabled:opacity-60"
          style={{ backgroundColor: color }}
        >
          {updateMutation.isPending ? (
            <>
              <Spinner className="inline h-4 w-4" /> Saving...
            </>
          ) : (
            'Save Changes'
          )}
        </button>

        <button
          type="button"
          className="rounded-lg border border-red-500 py-3.5 font-semibold text-red-400 transition-colors hover:bg-red-950/30"
          onClick={() => setShowDeleteDialog(true)}
        >
          Delete Event
        </button>
      </form>

      <ConfirmDialog
        open={showDeleteDialog}
        title="Delete Event"
        message={`Delete "${title}"?`}
        confirmLabel="Delete"
        destructive
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteDialog(false)}
      />
    </div>
  );
}
