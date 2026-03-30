import { create } from 'zustand';
import { supabase } from '../lib/supabase';

export type ColorTags = Record<string, string>;

const COLOR_TAGS_KEY = 'remindme:color_tags';

function loadColorTagsFromStorage(userId: string): ColorTags {
  try {
    const raw = localStorage.getItem(`${COLOR_TAGS_KEY}:${userId}`);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveColorTagsToStorage(userId: string, tags: ColorTags) {
  localStorage.setItem(`${COLOR_TAGS_KEY}:${userId}`, JSON.stringify(tags));
}

type SettingsState = {
  defaultReminders: number[];
  colorTags: ColorTags;
  loaded: boolean;
  loadSettings: () => Promise<void>;
  updateReminders: (reminders: number[]) => Promise<void>;
  updateColorTags: (tags: ColorTags) => Promise<void>;
};

export const useSettingsStore = create<SettingsState>((set, get) => ({
  defaultReminders: [30, 7, 3, 1],
  colorTags: {},
  loaded: false,

  loadSettings: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const colorTags = loadColorTagsFromStorage(user.id);

    const { data } = await supabase
      .from('user_settings')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (data) {
      set({ defaultReminders: data.default_reminders, colorTags, loaded: true });
    } else {
      await supabase.from('user_settings').insert({ user_id: user.id });
      set({ colorTags, loaded: true });
    }
  },

  updateReminders: async (reminders: number[]) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    await supabase
      .from('user_settings')
      .update({ default_reminders: reminders })
      .eq('user_id', user.id);

    set({ defaultReminders: reminders });
  },

  updateColorTags: async (tags: ColorTags) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    saveColorTagsToStorage(user.id, tags);
    set({ colorTags: tags });
  },
}));
