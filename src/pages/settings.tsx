import { useState, useEffect } from 'react';
import { useAuthStore } from '../stores/auth-store';
import { useSettingsStore, ColorTags } from '../stores/settings-store';
import { ConfirmDialog } from '../components/confirm-dialog';
import { EVENT_COLORS } from '../lib/constants';
import { BackButton } from '../components/back-button';

export function SettingsPage() {
  const { user, signOut } = useAuthStore();
  const { defaultReminders, colorTags, loadSettings, updateReminders, updateColorTags } = useSettingsStore();
  const [remindersText, setRemindersText] = useState('');
  const [localTags, setLocalTags] = useState<ColorTags>({});
  const [saved, setSaved] = useState(false);
  const [tagsSaved, setTagsSaved] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showSignOut, setShowSignOut] = useState(false);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  useEffect(() => {
    setRemindersText(defaultReminders.join(', '));
  }, [defaultReminders]);

  useEffect(() => {
    setLocalTags(colorTags);
  }, [colorTags]);

  const handleSaveReminders = () => {
    setErrorMsg('');
    setSaved(false);
    const parsed = remindersText
      .split(',')
      .map((s) => parseInt(s.trim()))
      .filter((n) => !isNaN(n) && n >= 0)
      .sort((a, b) => b - a);

    if (parsed.length === 0) {
      setErrorMsg('Enter at least one reminder day');
      return;
    }

    updateReminders(parsed);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleSaveColorTags = () => {
    const cleaned: ColorTags = {};
    for (const [color, label] of Object.entries(localTags)) {
      const trimmed = label.trim();
      if (trimmed) cleaned[color] = trimmed;
    }
    updateColorTags(cleaned);
    setTagsSaved(true);
    setTimeout(() => setTagsSaved(false), 2000);
  };

  return (
    <div className="mx-auto max-w-2xl p-4 pb-20 md:pb-4">
      <BackButton />
      <h2 className="text-lg font-bold text-zinc-50">Account</h2>
      <div className="mt-3 flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900 p-3.5">
        <span className="text-sm text-zinc-400">Email</span>
        <span className="text-sm text-zinc-50">{user?.email}</span>
      </div>

      <h2 className="mt-8 text-lg font-bold text-zinc-50">Color Tags</h2>
      <p className="mt-1 text-sm text-zinc-500">Label your colors to categorize events (e.g. Vacation, Birthday)</p>
      <div className="mt-3 flex flex-col gap-2">
        {EVENT_COLORS.map((color) => (
          <div key={color} className="flex items-center gap-3">
            <div className="h-7 w-7 shrink-0 rounded-full" style={{ backgroundColor: color }} />
            <input
              type="text"
              value={localTags[color] ?? ''}
              onChange={(e) => setLocalTags({ ...localTags, [color]: e.target.value })}
              placeholder="No label"
              maxLength={20}
              className="flex-1 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-50 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
            />
          </div>
        ))}
      </div>
      {tagsSaved && <p className="mt-2 text-sm text-green-400">Color tags saved!</p>}
      <button
        className="mt-3 w-full rounded-lg bg-indigo-600 py-3.5 font-semibold text-white transition-colors hover:bg-indigo-700"
        onClick={handleSaveColorTags}
      >
        Save Color Tags
      </button>

      <h2 className="mt-8 text-lg font-bold text-zinc-50">Default Reminders</h2>
      <p className="mt-1 text-sm text-zinc-500">Days before event to send reminders (comma-separated)</p>
      <input
        type="text"
        value={remindersText}
        onChange={(e) => setRemindersText(e.target.value)}
        placeholder="30, 7, 3, 1"
        className="mt-3 w-full rounded-lg border border-zinc-800 bg-zinc-900 p-3.5 text-zinc-50 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
      />
      {errorMsg && <p className="mt-2 text-sm text-red-400">{errorMsg}</p>}
      {saved && <p className="mt-2 text-sm text-green-400">Reminders saved!</p>}
      <button
        className="mt-3 w-full rounded-lg bg-indigo-600 py-3.5 font-semibold text-white transition-colors hover:bg-indigo-700"
        onClick={handleSaveReminders}
      >
        Save Reminders
      </button>

      <button
        className="mt-12 w-full rounded-lg border border-red-500 py-3.5 font-semibold text-red-400 transition-colors hover:bg-red-950/30"
        onClick={() => setShowSignOut(true)}
      >
        Sign Out
      </button>

      <ConfirmDialog
        open={showSignOut}
        title="Sign Out"
        message="Are you sure you want to sign out?"
        confirmLabel="Sign Out"
        destructive
        onConfirm={() => { signOut(); setShowSignOut(false); }}
        onCancel={() => setShowSignOut(false)}
      />
    </div>
  );
}
