import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Event } from '../lib/types';
import { formatCountdown, formatDayCount, formatDate, daysUntil } from '../lib/date-utils';
import { EventBackground } from './event-background';
import { useSettingsStore } from '../stores/settings-store';

type Props = {
  event: Event;
  onClone: (id: string) => void;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
};

export function EventCard({ event, onClone, onArchive, onDelete }: Props) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showDayCount, setShowDayCount] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const days = daysUntil(event.event_date);
  const isPast = days < 0;
  const colorTag = useSettingsStore((s) => s.colorTags[event.color]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  return (
    <div
      className="relative flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-colors hover:brightness-110"
      style={{
        borderColor: event.color + '40',
        borderLeftWidth: 4,
        borderLeftColor: event.color,
        background: `linear-gradient(135deg, ${event.color}15 0%, ${event.color}08 40%, rgb(24 24 27) 100%)`,
      }}
      onClick={() => setShowDayCount(!showDayCount)}
    >
      <EventBackground patternKey={event.background_key} color={event.color} />
      <span className="relative z-10 text-2xl">{event.icon}</span>
      <div className="relative z-10 min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate text-base font-semibold text-zinc-50">{event.title}</p>
          {colorTag && (
            <span
              className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
              style={{ backgroundColor: event.color + '25', color: event.color }}
            >
              {colorTag}
            </span>
          )}
        </div>
        <p className="text-sm text-zinc-500">{formatDate(event.event_date)}</p>
      </div>
      <span
        className="relative z-10 text-sm font-bold"
        style={{ color: isPast ? '#ef4444' : event.color }}
      >
        {showDayCount ? formatDayCount(event.event_date) : formatCountdown(event.event_date)}
      </span>

      {/* Menu button */}
      <div className={`relative ${menuOpen ? 'z-50' : 'z-10'}`} ref={menuRef}>
        <button
          className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-700 hover:text-zinc-300"
          onClick={(e) => { e.stopPropagation(); setMenuOpen(!menuOpen); }}
        >
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zm0 6a2 2 0 110-4 2 2 0 010 4zm0 6a2 2 0 110-4 2 2 0 010 4z" />
          </svg>
        </button>
        {menuOpen && (
          <div className="absolute right-0 top-full z-20 mt-1 w-40 rounded-lg border border-zinc-700 bg-zinc-800 py-1 shadow-xl">
            <button className="w-full px-4 py-2 text-left text-sm text-zinc-200 hover:bg-zinc-700" onClick={(e) => { e.stopPropagation(); navigate(`/edit/${event.id}`); setMenuOpen(false); }}>Edit</button>
            <button className="w-full px-4 py-2 text-left text-sm text-zinc-200 hover:bg-zinc-700" onClick={(e) => { e.stopPropagation(); onClone(event.id); setMenuOpen(false); }}>Clone</button>
            <button className="w-full px-4 py-2 text-left text-sm text-zinc-200 hover:bg-zinc-700" onClick={(e) => { e.stopPropagation(); onArchive(event.id); setMenuOpen(false); }}>Archive</button>
            <button className="w-full px-4 py-2 text-left text-sm text-red-400 hover:bg-zinc-700" onClick={(e) => { e.stopPropagation(); onDelete(event.id); setMenuOpen(false); }}>Delete</button>
          </div>
        )}
      </div>
    </div>
  );
}
