import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../stores/auth-store';
import { Spinner } from '../components/spinner';

export function SignUpPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const { signUp, loading } = useAuthStore();

  const clearMessages = () => { setErrorMsg(''); setSuccessMsg(''); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();
    if (!email || !password || !confirmPassword) {
      setErrorMsg('Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters');
      return;
    }
    const { error } = await signUp(email, password);
    if (error) {
      setErrorMsg(error);
    } else {
      setSuccessMsg('Account created! Check your email to confirm, then sign in.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <h1 className="text-center text-3xl font-bold text-zinc-50">Create Account</h1>
        <p className="mt-2 text-center text-zinc-400">Sign up to get started</p>

        {errorMsg && (
          <div className="mt-6 rounded-lg border border-red-900 bg-red-950/50 p-3 text-center text-sm text-red-400">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="mt-6 rounded-lg border border-green-900 bg-green-950/50 p-3 text-center text-sm text-green-400">
            <p>{successMsg}</p>
            <Link to="/sign-in" className="mt-2 inline-block font-semibold text-indigo-400 hover:text-indigo-300">
              Go to Sign In
            </Link>
          </div>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); clearMessages(); }}
          className="mt-8 w-full rounded-lg border border-zinc-800 bg-zinc-900 p-3.5 text-zinc-50 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => { setPassword(e.target.value); clearMessages(); }}
          className="mt-3 w-full rounded-lg border border-zinc-800 bg-zinc-900 p-3.5 text-zinc-50 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => { setConfirmPassword(e.target.value); clearMessages(); }}
          className="mt-3 w-full rounded-lg border border-zinc-800 bg-zinc-900 p-3.5 text-zinc-50 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
        />

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-lg bg-indigo-600 py-3.5 font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? <><Spinner className="inline h-4 w-4" /> Creating account...</> : 'Sign Up'}
        </button>

        <p className="mt-4 text-center text-sm text-zinc-400">
          Already have an account?{' '}
          <Link to="/sign-in" className="font-semibold text-indigo-400 hover:text-indigo-300">Sign In</Link>
        </p>
      </form>
    </div>
  );
}
