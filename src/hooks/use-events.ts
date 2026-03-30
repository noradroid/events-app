import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  fetchEvents,
  fetchArchivedEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  cloneEvent,
  archiveEvent,
  unarchiveEvent,
} from '../lib/events-api';
import { EventInsert, EventUpdate } from '../lib/types';

const EVENTS_KEY = ['events'];
const ARCHIVED_KEY = ['events', 'archived'];

function useInvalidateAll() {
  const qc = useQueryClient();
  return () => {
    qc.invalidateQueries({ queryKey: EVENTS_KEY });
  };
}

export function useEvents() {
  return useQuery({
    queryKey: EVENTS_KEY,
    queryFn: fetchEvents,
  });
}

export function useArchivedEvents() {
  return useQuery({
    queryKey: ARCHIVED_KEY,
    queryFn: fetchArchivedEvents,
  });
}

export function useCreateEvent() {
  const invalidate = useInvalidateAll();
  return useMutation({
    mutationFn: (event: EventInsert) => createEvent(event),
    onSuccess: () => {
      invalidate();
    },
  });
}

export function useUpdateEvent() {
  const invalidate = useInvalidateAll();
  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: EventUpdate }) => updateEvent(id, updates),
    onSuccess: () => {
      invalidate();
    },
  });
}

export function useDeleteEvent() {
  const invalidate = useInvalidateAll();
  return useMutation({
    mutationFn: (id: string) => deleteEvent(id),
    onSuccess: invalidate,
  });
}

export function useCloneEvent() {
  const invalidate = useInvalidateAll();
  return useMutation({
    mutationFn: (id: string) => cloneEvent(id),
    onSuccess: invalidate,
  });
}

export function useArchiveEvent() {
  const invalidate = useInvalidateAll();
  return useMutation({
    mutationFn: (id: string) => archiveEvent(id),
    onSuccess: invalidate,
  });
}

export function useUnarchiveEvent() {
  const invalidate = useInvalidateAll();
  return useMutation({
    mutationFn: (id: string) => unarchiveEvent(id),
    onSuccess: invalidate,
  });
}
