import { useState, useEffect, useRef } from 'react';

type Props = {
  open: boolean;
  eventTitle: string;
  onRecur: (interval: { unit: string; value: number }) => void;
  onArchive: () => void;
  onDismiss: () => void;
};

export function RecurrenceDialog({ open, eventTitle, onRecur, onArchive, onDismiss }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [value, setValue] = useState('1');
  const [unit, setUnit] = useState('years');

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 m-0 w-full max-w-sm rounded-2xl border border-zinc-700 bg-zinc-900 p-6 text-zinc-50 backdrop:bg-black/70"
      onClose={onDismiss}
    >
      <h2 className="text-center text-lg font-bold">"{eventTitle}" has passed</h2>
      <p className="mt-1 text-center text-sm text-zinc-400">Show this event again?</p>

      <div className="mt-5 flex items-center gap-2">
        <span className="text-sm text-zinc-400">Every</span>
        <input
          type="number"
          min="1"
          value={value}
          onBlur={(e) => { const n = parseInt(e.target.value); if (!n || n < 1) setValue('1'); }}
          onChange={(e) => setValue(e.target.value)}
          className="w-16 rounded-lg bg-zinc-800 p-2 text-center text-sm text-zinc-50"
        />
      </div>

      <div className="mt-3 flex gap-1.5">
        {['days', 'weeks', 'months', 'years'].map((u) => (
          <button
            key={u}
            className={`rounded-lg px-3 py-1.5 text-sm ${
              unit === u
                ? 'bg-indigo-600 text-white'
                : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
            }`}
            onClick={() => setUnit(u)}
          >
            {u}
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <button
          className="rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          onClick={() => onRecur({ unit, value: parseInt(value) || 1 })}
        >
          Show Again
        </button>
        <button
          className="rounded-lg border border-zinc-700 py-2.5 text-sm text-zinc-400 hover:bg-zinc-800"
          onClick={onArchive}
        >
          Archive Instead
        </button>
        <button
          className="py-2 text-sm text-zinc-500 hover:text-zinc-400"
          onClick={onDismiss}
        >
          Dismiss
        </button>
      </div>
    </dialog>
  );
}
