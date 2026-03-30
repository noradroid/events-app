import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { SignInPage } from '../sign-in';

const mockSignIn = vi.fn();

vi.mock('../../stores/auth-store', () => ({
  useAuthStore: vi.fn((selector?: (s: any) => any) => {
    const state = {
      signIn: mockSignIn,
      loading: false,
    };
    return selector ? selector(state) : state;
  }),
}));

describe('SignInPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockSignIn.mockResolvedValue({ error: null });
  });

  it('renders sign in form', () => {
    render(<MemoryRouter><SignInPage /></MemoryRouter>);
    expect(screen.getByText('RemindMe')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
  });

  it('shows error when fields are empty', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><SignInPage /></MemoryRouter>);
    await user.click(screen.getByText('Sign In'));
    expect(screen.getByText('Please fill in all fields')).toBeInTheDocument();
  });

  it('calls signIn on valid submit', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><SignInPage /></MemoryRouter>);
    await user.type(screen.getByPlaceholderText('Email'), 'test@example.com');
    await user.type(screen.getByPlaceholderText('Password'), 'password123');
    await user.click(screen.getByText('Sign In'));
    expect(mockSignIn).toHaveBeenCalledWith('test@example.com', 'password123');
  });
});
