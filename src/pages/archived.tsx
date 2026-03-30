import { useState } from 'react';
import { useArchivedEvents, useUnarchiveEvent, useDeleteEvent } from '../hooks/use-events';
import { formatDate } from '../lib/date-utils';
import { Event } from '../lib/types';
import { ConfirmDialog } from '../components/confirm-dialog';
import { BackButton } from '../components/back-button';

export function ArchivedPage() {
  const { data: events, isLoading } = useArchivedEvents();
  const unarchiveMutation = useUnarchiveEvent();
  const deleteMutation = useDeleteEvent();
  const [deleteTarget, setDeleteTarget] = useState<Event | null>(null);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl p-4">
        <BackButton />
        <div className="flex h-64 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-700 border-t-indigo-500" />
        </div>
      </div>
    );
  }

  if (!events || events.length === 0) {
    return (
      <div className="mx-auto max-w-2xl p-4">
        <BackButton />
        <div className="flex h-64 items-center justify-center">
          <p className="text-zinc-500">No archived events</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl p-4 pb-20 md:pb-4">
      <BackButton />
      <div className="flex flex-col gap-3">
        {events.map((event) => (
          <div
            key={event.id}
            className="flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900 p-4 opacity-70"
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
                Unarchive
              </button>
              <button
                className="rounded-lg px-3 py-1.5 text-sm text-red-400 hover:bg-zinc-800"
                onClick={() => setDeleteTarget(event)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Event"
        message={`Permanently delete "${deleteTarget?.title}"?`}
        confirmLabel="Delete"
        destructive
        onConfirm={() => { if (deleteTarget) { deleteMutation.mutate(deleteTarget.id); setDeleteTarget(null); } }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
