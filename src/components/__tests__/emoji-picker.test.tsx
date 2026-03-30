import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EmojiPicker } from '../emoji-picker';
import { EMOJI_PICKS } from '../../lib/constants';

describe('EmojiPicker', () => {
  it('renders all emojis', () => {
    render(<EmojiPicker selected="📅" onSelect={() => {}} />);
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(EMOJI_PICKS.length);
  });

  it('calls onSelect with clicked emoji', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<EmojiPicker selected="📅" onSelect={onSelect} />);
    await user.click(screen.getByText('🎂'));
    expect(onSelect).toHaveBeenCalledWith('🎂');
  });
});
