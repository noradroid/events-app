import { BACKGROUND_PATTERNS } from '../lib/constants';

type Props = {
  selected: string | null;
  onSelect: (key: string | null) => void;
};

export function BackgroundPicker({ selected, onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {BACKGROUND_PATTERNS.map(({ key, label }) => (
        <button
          key={key}
          className={`rounded-lg border px-3.5 py-2 text-sm transition-colors ${
            (selected ?? 'none') === key
              ? 'border-indigo-500 bg-zinc-800 text-zinc-50'
              : 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
          }`}
          onClick={() => onSelect(key === 'none' ? null : key)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
