import { useThemeStore, MODES } from '../model/themeStore';
import { SunIcon, MoonIcon, CyberpunkIcon, SystemIcon } from '@/assets/svg/ThemeIcons.jsx';
import styles from './ThemeToggle.module.scss';

// Тогглер крутит только три основных режима; альтернативные темы (cyberp/paper/espresso)
// выбираются в настройках, но тогглер их отображает и сбрасывает на 'light' при клике.
const CYCLE = ['light', 'dark', 'system'];

const ICONS = {
  light: SunIcon,
  dark: MoonIcon,
  cyberp: CyberpunkIcon,
  paper: SunIcon,
  espresso: MoonIcon,
  system: SystemIcon,
};

const LABELS = {
  light: 'Светлая тема',
  dark: 'Тёмная тема',
  cyberp: 'Киберпанк',
  paper: 'Бумага',
  espresso: 'Еспрессо',
  system: 'Системная тема',
};

export default function ThemeToggle() {
  const mode = useThemeStore((s) => s.mode);
  const setMode = useThemeStore((s) => s.setMode);

  // Если текущий режим вне цикла (например, cyberp из настроек) — клик начнёт с 'light'
  const currentIndex = CYCLE.indexOf(mode);
  const current = MODES.includes(mode) ? mode : 'system';

  const handleClick = () => {
    const next = currentIndex === -1 ? CYCLE[0] : CYCLE[(currentIndex + 1) % CYCLE.length];
    setMode(next);
  };

  const Icon = ICONS[current] ?? SystemIcon;
  const label = LABELS[current] ?? current;

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={handleClick}
      aria-label={`Тема: ${label}. Нажмите, чтобы переключить.`}
      title={label}
    >
      <Icon size={20} />
    </button>
  );
}
