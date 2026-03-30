import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuthStore } from './stores/auth-store';
import { Layout } from './components/layout';
import { Spinner } from './components/spinner';
import { SignInPage } from './pages/sign-in';
import { SignUpPage } from './pages/sign-up';
import { EventsPage } from './pages/events';
import { CreateEventPage } from './pages/create-event';
import { EditEventPage } from './pages/edit-event';

import { SettingsPage } from './pages/settings';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 1000 * 60 },
  },
});

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { session, initialized } = useAuthStore();

  if (!initialized) {
    return (
      <div className="flex h-screen items-center justify-center bg-zinc-950">
        <Spinner className="h-8 w-8 text-indigo-500" />
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/sign-in" replace />;
  }

  return <>{children}</>;
}

function AuthRedirect({ children }: { children: React.ReactNode }) {
  const { session, initialized } = useAuthStore();

  if (!initialized) {
    return (
      <div className="flex h-screen items-center justify-center bg-zinc-950">
        <Spinner className="h-8 w-8 text-indigo-500" />
      </div>
    );
  }

  if (session) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

export function App() {
  const initialize = useAuthStore((s) => s.initialize);

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/sign-in" element={<AuthRedirect><SignInPage /></AuthRedirect>} />
          <Route path="/sign-up" element={<AuthRedirect><SignUpPage /></AuthRedirect>} />
          <Route element={<AuthGuard><Layout /></AuthGuard>}>
            <Route index element={<EventsPage />} />
            <Route path="create" element={<CreateEventPage />} />
            <Route path="edit/:eventId" element={<EditEventPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
