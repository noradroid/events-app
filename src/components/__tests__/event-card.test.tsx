import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { EventCard } from '../event-card';
import { Event } from '../../lib/types';

const mockEvent: Event = {
  id: '1',
  user_id: 'u1',
  title: 'Birthday Party',
  description: null,
  event_date: new Date(Date.now() + 5 * 86400000).toISOString(),
  color: '#6366f1',
  icon: '🎂',
  background_key: null,
  countdown_format: 'days_until',
  is_archived: false,
  is_recurring: false,
  recurrence_interval: null,
  show_days_before: 30,
  reminder_overrides: null,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

function renderCard(props?: Partial<Parameters<typeof EventCard>[0]>) {
  return render(
    <MemoryRouter>
      <EventCard
        event={mockEvent}
        onClone={() => {}}
        onArchive={() => {}}
        onDelete={() => {}}
        {...props}
      />
    </MemoryRouter>
  );
}

describe('EventCard', () => {
  it('renders event title and icon', () => {
    renderCard();
    expect(screen.getByText('Birthday Party')).toBeInTheDocument();
    expect(screen.getByText('🎂')).toBeInTheDocument();
  });

  it('renders countdown', () => {
    renderCard();
    expect(screen.getByText(/days/)).toBeInTheDocument();
  });

  it('shows dropdown menu on kebab click', async () => {
    const user = userEvent.setup();
    renderCard();
    const menuBtn = screen.getByRole('button');
    await user.click(menuBtn);
    expect(screen.getByText('Edit')).toBeInTheDocument();
    expect(screen.getByText('Clone')).toBeInTheDocument();
    expect(screen.getByText('Archive')).toBeInTheDocument();
    expect(screen.getByText('Delete')).toBeInTheDocument();
  });

  it('calls onDelete from menu', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    renderCard({ onDelete });
    await user.click(screen.getByRole('button'));
    await user.click(screen.getByText('Delete'));
    expect(onDelete).toHaveBeenCalledWith('1');
  });
});
