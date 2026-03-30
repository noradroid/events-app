import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('../supabase', () => {
  const mockFrom = vi.fn();
  const mockGetUser = vi.fn();
  return {
    supabase: {
      from: mockFrom,
      auth: { getUser: mockGetUser },
    },
  };
});

import { fetchEvents, createEvent, deleteEvent } from '../events-api';
import { supabase } from '../supabase';

beforeEach(() => {
  vi.clearAllMocks();
});

describe('fetchEvents', () => {
  it('fetches non-archived events ordered by date', async () => {
    const mockData = [{ id: '1', title: 'Test', is_archived: false }];
    const mockOrder = vi.fn().mockResolvedValue({ data: mockData, error: null });
    const mockEq = vi.fn().mockReturnValue({ order: mockOrder });
    const mockSelect = vi.fn().mockReturnValue({ eq: mockEq });
    vi.mocked(supabase.from).mockReturnValue({ select: mockSelect } as any);

    const result = await fetchEvents();
    expect(supabase.from).toHaveBeenCalledWith('events');
    expect(mockSelect).toHaveBeenCalledWith('*');
    expect(mockEq).toHaveBeenCalledWith('is_archived', false);
    expect(result).toEqual(mockData);
  });

  it('throws on error', async () => {
    const mockOrder = vi.fn().mockResolvedValue({ data: null, error: new Error('fail') });
    const mockEq = vi.fn().mockReturnValue({ order: mockOrder });
    const mockSelect = vi.fn().mockReturnValue({ eq: mockEq });
    vi.mocked(supabase.from).mockReturnValue({ select: mockSelect } as any);

    await expect(fetchEvents()).rejects.toThrow('fail');
  });
});

describe('createEvent', () => {
  it('creates event with user id', async () => {
    vi.mocked(supabase.auth.getUser).mockResolvedValue({ data: { user: { id: 'user-1' } } } as any);
    const mockSingle = vi.fn().mockResolvedValue({ data: { id: '2', title: 'New' }, error: null });
    const mockSelect = vi.fn().mockReturnValue({ single: mockSingle });
    const mockInsert = vi.fn().mockReturnValue({ select: mockSelect });
    vi.mocked(supabase.from).mockReturnValue({ insert: mockInsert } as any);

    const result = await createEvent({ title: 'New', event_date: '2026-06-01T00:00:00Z' });
    expect(mockInsert).toHaveBeenCalledWith(expect.objectContaining({ title: 'New', user_id: 'user-1' }));
    expect(result).toEqual({ id: '2', title: 'New' });
  });

  it('throws if not authenticated', async () => {
    vi.mocked(supabase.auth.getUser).mockResolvedValue({ data: { user: null } } as any);
    await expect(createEvent({ title: 'X', event_date: '2026-01-01T00:00:00Z' })).rejects.toThrow('Not authenticated');
  });
});

describe('deleteEvent', () => {
  it('deletes by id', async () => {
    const mockEq = vi.fn().mockResolvedValue({ error: null });
    const mockDelete = vi.fn().mockReturnValue({ eq: mockEq });
    vi.mocked(supabase.from).mockReturnValue({ delete: mockDelete } as any);

    await deleteEvent('abc');
    expect(supabase.from).toHaveBeenCalledWith('events');
    expect(mockEq).toHaveBeenCalledWith('id', 'abc');
  });
});
