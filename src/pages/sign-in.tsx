import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../stores/auth-store';
import { Spinner } from '../components/spinner';

export function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const { signIn, loading } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!email || !password) {
      setErrorMsg('Please fill in all fields');
      return;
    }
    const { error } = await signIn(email, password);
    if (error) setErrorMsg(error);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <h1 className="text-center text-3xl font-bold text-zinc-50">RemindMe</h1>
        <p className="mt-2 text-center text-zinc-400">Sign in to your account</p>

        {errorMsg && (
          <div className="mt-6 rounded-lg border border-red-900 bg-red-950/50 p-3 text-center text-sm text-red-400">
            {errorMsg}
          </div>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setErrorMsg(''); }}
          className="mt-8 w-full rounded-lg border border-zinc-800 bg-zinc-900 p-3.5 text-zinc-50 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => { setPassword(e.target.value); setErrorMsg(''); }}
          className="mt-3 w-full rounded-lg border border-zinc-800 bg-zinc-900 p-3.5 text-zinc-50 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
        />

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-lg bg-indigo-600 py-3.5 font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? <><Spinner className="inline h-4 w-4" /> Signing in...</> : 'Sign In'}
        </button>

        <p className="mt-4 text-center text-sm text-zinc-400">
          Don't have an account?{' '}
          <Link to="/sign-up" className="font-semibold text-indigo-400 hover:text-indigo-300">Sign Up</Link>
        </p>
      </form>
    </div>
  );
}
