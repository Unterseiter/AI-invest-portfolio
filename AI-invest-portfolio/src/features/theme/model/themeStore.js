import { create } from 'zustand';

const STORAGE_KEY = 'theme-mode'; // одно из значений MODES

// Единый список режимов темы — источник правды для store, тогглера и настроек.
// Добавляя тему, расширяем именно здесь (плюс палитра и _themes.scss).
export const MODES = ['light', 'dark', 'cyberp', 'paper', 'espresso', 'system'];

const systemQuery = () => window.matchMedia('(prefers-color-scheme: dark)');

const readMode = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return MODES.includes(saved) ? saved : 'system';
  } catch {
    return 'system'; // localStorage недоступен (приватный режим и т.п.)
  }
};

// Какая палитра реально применяется (значение data-theme)
const resolveDataset = (mode) =>
  mode === 'system' ? (systemQuery().matches ? 'dark' : 'light') : mode;

// Тема для потребителей (графики): только 'light' | 'dark'
// Светлые палитры: light и paper; всё остальное считаем тёмным.
const resolveTheme = (mode) => {
  const dataset = resolveDataset(mode);
  return dataset === 'light' || dataset === 'paper' ? 'light' : 'dark';
};

const apply = (mode) => {
  document.documentElement.dataset.theme = resolveDataset(mode);
  useThemeStore.setState({ resolved: resolveTheme(mode) });
};

export const useThemeStore = create((set) => ({
  mode: readMode(),
  resolved: resolveTheme(readMode()), // фактическая тема: 'light' | 'dark' (пригодится графикам)
  setMode: (mode) => {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      /* ничего страшного, просто не запомним */
    }
    set({ mode });
    apply(mode);
  },
}));

// Вызывается один раз при старте приложения
export function initTheme() {
  apply(useThemeStore.getState().mode);

  // Системная тема изменилась: реагируем, только если выбран режим «Авто»
  systemQuery().addEventListener('change', () => {
    if (useThemeStore.getState().mode === 'system') apply('system');
  });

  // Тема сменилась в другой вкладке
  window.addEventListener('storage', (e) => {
    if (e.key !== STORAGE_KEY) return;
    const mode = readMode();
    useThemeStore.setState({ mode });
    apply(mode);
  });
}
