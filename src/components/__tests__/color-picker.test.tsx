import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ColorPicker } from '../color-picker';
import { EVENT_COLORS } from '../../lib/constants';

describe('ColorPicker', () => {
  it('renders all color swatches', () => {
    render(<ColorPicker selected="#6366f1" onSelect={() => {}} />);
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(EVENT_COLORS.length);
  });

  it('calls onSelect with correct color', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<ColorPicker selected="#6366f1" onSelect={onSelect} />);
    const buttons = screen.getAllByRole('button');
    await user.click(buttons[3]); // red
    expect(onSelect).toHaveBeenCalledWith('#ef4444');
  });
});
