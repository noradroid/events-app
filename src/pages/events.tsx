import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEvents, useArchivedEvents, useDeleteEvent, useCloneEvent, useArchiveEvent, useUnarchiveEvent, useUpdateEvent } from '../hooks/use-events';
import { daysUntil, formatDate } from '../lib/date-utils';
import { Event } from '../lib/types';
import { EventCard } from '../components/event-card';
import { ConfirmDialog } from '../components/confirm-dialog';
import { RecurrenceDialog } from '../components/recurrence-dialog';
import { Spinner } from '../components/spinner';

export function EventsPage() {
  const navigate = useNavigate();
  const { data: events, isLoading, isFetching, error } = useEvents();
  const { data: archivedEvents, isLoading: archivedLoading } = useArchivedEvents();
  const deleteMutation = useDeleteEvent();
  const cloneMutation = useCloneEvent();
  const archiveMutation = useArchiveEvent();
  const unarchiveMutation = useUnarchiveEvent();
  const updateMutation = useUpdateEvent();

  const [deleteTarget, setDeleteTarget] = useState<Event | null>(null);
  const [popupEvent, setPopupEvent] = useState<Event | null>(null);
  const [dismissedPopups, setDismissedPopups] = useState<Set<string>>(new Set());
  const [showArchived, setShowArchived] = useState(false);

  useEffect(() => {
    if (!events || isFetching) return;
    if (popupEvent) {
      const current = events.find((e) => e.id === popupEvent.id);
      if (!current || !current.is_recurring || daysUntil(current.event_date) >= 0) {
        setPopupEvent(null);
        return;
      }
    }
    const pastEvent = events.find(
      (e) => daysUntil(e.event_date) < 0 && e.is_recurring && !dismissedPopups.has(e.id)
    );
    if (pastEvent && !popupEvent) {
      setPopupEvent(pastEvent);
    }
  }, [events, isFetching, dismissedPopups, popupEvent]);

  const visibleEvents = (events ?? []).filter((e) => {
    if (!e.is_recurring) return true;
    return daysUntil(e.event_date) <= e.show_days_before;
  });

  const upcomingEvents = (events ?? []).filter((e) => {
    if (!e.is_recurring) return false;
    return daysUntil(e.event_date) > e.show_days_before;
  });

  const handleDelete = (id: string) => {
    const evt = events?.find((e) => e.id === id) ?? archivedEvents?.find((e) => e.id === id);
    if (evt) setDeleteTarget(evt);
  };

  const confirmDelete = () => {
    if (deleteTarget) {
      deleteMutation.mutate(deleteTarget.id);
      setDeleteTarget(null);
    }
  };

  const handleRecur = useCallback((interval: { unit: string; value: number }) => {
    if (!popupEvent) return;
    const nextDate = new Date(popupEvent.event_date);
    const val = interval.value;
    switch (interval.unit) {
      case 'days': nextDate.setDate(nextDate.getDate() + val); break;
      case 'weeks': nextDate.setDate(nextDate.getDate() + val * 7); break;
      case 'months': nextDate.setMonth(nextDate.getMonth() + val); break;
      case 'years': nextDate.setFullYear(nextDate.getFullYear() + val); break;
    }
    updateMutation.mutate({
      id: popupEvent.id,
      updates: {
        event_date: nextDate.toISOString(),
        is_recurring: true,
        recurrence_interval: interval,
      },
    });
    setPopupEvent(null);
  }, [popupEvent, updateMutation]);

  const handlePopupArchive = useCallback(() => {
    if (!popupEvent) return;
    archiveMutation.mutate(popupEvent.id);
    setPopupEvent(null);
  }, [popupEvent, archiveMutation]);

  const handlePopupDismiss = useCallback(() => {
    if (popupEvent) {
      setDismissedPopups((prev) => new Set(prev).add(popupEvent.id));
    }
    setPopupEvent(null);
  }, [popupEvent]);

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner className="h-8 w-8 text-indigo-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-red-400">Failed to load events</p>
      </div>
    );
  }

  const archivedCount = archivedEvents?.length ?? 0;

  return (
    <div className="relative mx-auto max-w-2xl p-4 pb-24">
      {/* Active Events */}
      {visibleEvents.length > 0 ? (
        <div className="flex flex-col gap-3">
          {visibleEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onClone={(id) => cloneMutation.mutate(id)}
              onArchive={(id) => archiveMutation.mutate(id)}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center pt-32">
          <span className="text-5xl">📅</span>
          <p className="mt-4 text-lg font-semibold text-zinc-50">No events yet</p>
          <p className="mt-1 text-sm text-zinc-500">Tap + to create one</p>
        </div>
      )}

      {/* Upcoming divider + section */}
      {upcomingEvents.length > 0 && (
        <>
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-zinc-800" />
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Upcoming</span>
            <div className="h-px flex-1 bg-zinc-800" />
          </div>

          <div className="flex flex-col gap-3">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="flex cursor-pointer items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900 p-4 opacity-60 transition-colors hover:bg-zinc-800/70"
                style={{ borderLeftWidth: 3, borderLeftColor: event.color }}
                onClick={() => navigate(`/edit/${event.id}`)}
              >
                <span className="text-2xl">{event.icon}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-zinc-50">{event.title}</p>
                  <p className="text-sm text-zinc-500">{formatDate(event.event_date)}</p>
                  <p className="text-xs text-indigo-400">Shows {event.show_days_before} days before</p>
                </div>
                <span className="text-sm font-bold text-zinc-500">{daysUntil(event.event_date)}d</span>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Archived section */}
      {!archivedLoading && archivedCount > 0 && (
        <>
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-zinc-800" />
            <button
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 transition-colors hover:text-zinc-400"
              onClick={() => setShowArchived(!showArchived)}
            >
              <span>Archived ({archivedCount})</span>
              <svg
                className={`h-3.5 w-3.5 transition-transform ${showArchived ? 'rotate-180' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
            <div className="h-px flex-1 bg-zinc-800" />
          </div>

          {showArchived && (
            <div className="flex flex-col gap-3">
              {archivedEvents!.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900 p-4 opacity-50"
                  style={{ borderLeftWidth: 3, borderLeftColor: event.color }}
                >
                  <span className="text-2xl">{event.icon}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-zinc-50">{event.title}</p>
                    <p className="text-sm text-zinc-500">{formatDate(event.event_date)}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      className="rounded-lg px-3 py-1.5 text-sm text-indigo-400 hover:bg-zinc-800"
                      onClick={() => unarchiveMutation.mutate(event.id)}
                    >
                      Restore
                    </button>
                    <button
                      className="rounded-lg px-3 py-1.5 text-sm text-red-400 hover:bg-zinc-800"
                      onClick={() => handleDelete(event.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* FAB */}
      <button
        className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-2xl text-white shadow-lg transition-colors hover:bg-indigo-700"
        onClick={() => navigate('/create')}
      >
        +
      </button>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Event"
        message={`Delete "${deleteTarget?.title}"?`}
        confirmLabel="Delete"
        destructive
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      {popupEvent && (
        <RecurrenceDialog
          open={true}
          eventTitle={popupEvent.title}
          onRecur={handleRecur}
          onArchive={handlePopupArchive}
          onDismiss={handlePopupDismiss}
        />
      )}
    </div>
  );
}
