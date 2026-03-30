import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SettingsPage } from '../settings';

const mockSignOut = vi.fn();
const mockUpdateReminders = vi.fn();
const mockLoadSettings = vi.fn();

vi.mock('../../stores/auth-store', () => ({
  useAuthStore: vi.fn((selector?: (s: any) => any) => {
    const state = {
      user: { email: 'user@example.com' },
      signOut: mockSignOut,
    };
    return selector ? selector(state) : state;
  }),
}));

vi.mock('../../stores/settings-store', () => ({
  useSettingsStore: vi.fn((selector?: (s: any) => any) => {
    const state = {
      defaultReminders: [30, 7, 3, 1],
      loaded: true,
      loadSettings: mockLoadSettings,
      updateReminders: mockUpdateReminders,
    };
    return selector ? selector(state) : state;
  }),
}));

describe('SettingsPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('displays user email', () => {
    render(<SettingsPage />);
    expect(screen.getByText('user@example.com')).toBeInTheDocument();
  });

  it('shows sign out confirmation dialog', async () => {
    const user = userEvent.setup();
    render(<SettingsPage />);
    const buttons = screen.getAllByRole('button', { name: 'Sign Out' });
    await user.click(buttons[0]);
    expect(screen.getByText('Are you sure you want to sign out?')).toBeInTheDocument();
  });
});
