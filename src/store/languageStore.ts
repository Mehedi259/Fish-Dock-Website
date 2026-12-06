import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Language = 'en' | 'bn';

interface LanguageState {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set, get) => ({
      lang: 'en',
      setLang: (lang: Language) => {
        if (typeof document !== 'undefined') {
          document.documentElement.lang = lang;
        }
        set({ lang });
      },
      toggleLang: () => {
        const next: Language = get().lang === 'en' ? 'bn' : 'en';
        if (typeof document !== 'undefined') {
          document.documentElement.lang = next;
        }
        set({ lang: next });
      },
    }),
    {
      name: 'fish-dock-lang-storage',
      onRehydrateStorage: () => (state) => {
        if (state && typeof document !== 'undefined') {
          document.documentElement.lang = state.lang;
        }
      },
    }
  )
);

