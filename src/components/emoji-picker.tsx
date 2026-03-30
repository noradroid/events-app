import { EMOJI_PICKS } from '../lib/constants';

type Props = {
  selected: string;
  onSelect: (emoji: string) => void;
};

export function EmojiPicker({ selected, onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {EMOJI_PICKS.map((emoji) => (
        <button
          key={emoji}
          className={`flex h-11 w-11 items-center justify-center rounded-lg text-2xl transition-colors ${
            selected === emoji
              ? 'border-2 border-indigo-500 bg-zinc-800'
              : 'bg-zinc-900 hover:bg-zinc-800'
          }`}
          onClick={() => onSelect(emoji)}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
}
