import { useNavigate } from 'react-router-dom';
import { useEvents } from '../hooks/use-events';
import { formatDate, daysUntil } from '../lib/date-utils';
import { BackButton } from '../components/back-button';

export function HiddenPage() {
  const navigate = useNavigate();
  const { data: events, isLoading } = useEvents();

  const hiddenEvents = (events ?? []).filter((e) => {
    if (!e.is_recurring) return false;
    return daysUntil(e.event_date) > e.show_days_before;
  });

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

  if (hiddenEvents.length === 0) {
    return (
      <div className="mx-auto max-w-2xl p-4">
        <BackButton />
        <div className="flex h-64 flex-col items-center justify-center">
          <p className="text-zinc-500">No hidden events</p>
          <p className="mt-1 text-center text-sm text-zinc-600">
            Recurring events that are far away appear here
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl p-4 pb-20 md:pb-4">
      <BackButton />
      <div className="flex flex-col gap-3">
        {hiddenEvents.map((event) => (
          <div
            key={event.id}
            className="flex cursor-pointer items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900 p-4 opacity-60 transition-colors hover:bg-zinc-800/70"
            style={{ borderLeftWidth: 3, borderLeftColor: event.color }}
            onClick={() => navigate(`/edit/${event.id}`)}
          >
            <span className="text-2xl">{event.icon}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-zinc-50">
                {event.title}
              </p>
              <p className="text-sm text-zinc-500">
                {formatDate(event.event_date)}
              </p>
              <p className="text-xs text-indigo-400">
                Shows {event.show_days_before} days before
              </p>
            </div>
            <span className="text-sm font-bold text-zinc-500">
              {daysUntil(event.event_date)}d
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
