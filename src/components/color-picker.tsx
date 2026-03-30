import { EVENT_COLORS } from '../lib/constants';
import { useSettingsStore } from '../stores/settings-store';

type Props = {
  selected: string;
  onSelect: (color: string) => void;
};

export function ColorPicker({ selected, onSelect }: Props) {
  const colorTags = useSettingsStore((s) => s.colorTags);

  return (
    <div className="flex flex-wrap gap-2.5">
      {EVENT_COLORS.map((color) => {
        const tag = colorTags[color];
        return (
          <button
            key={color}
            type="button"
            className="group relative flex flex-col items-center gap-1"
            onClick={() => onSelect(color)}
          >
            <div
              className="h-10 w-10 rounded-full transition-transform hover:scale-110"
              style={{
                backgroundColor: color,
                outline: selected === color ? '3px solid #fafafa' : 'none',
                outlineOffset: 2,
              }}
            />
            {tag && (
              <span className="max-w-[3.5rem] truncate text-[10px] text-zinc-500">{tag}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
