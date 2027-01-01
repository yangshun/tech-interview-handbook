import { RiMoonLine, RiSunLine } from 'react-icons/ri';
import { themeKey } from './theme-script';

function toggleTheme() {
  const { dataset } = document.documentElement;
  const theme = dataset.theme === 'dark' ? 'light' : 'dark';
  dataset.theme = theme;
  try {
    localStorage.setItem(themeKey, theme);
  } catch {
    // The theme still changes for this visit.
  }
}

export default function ThemeToggle() {
  return (
    <button
      className="grid size-9 place-items-center rounded-[0.625rem] text-xl hover:bg-ink/5"
      type="button"
      aria-label="Switch between light and dark mode"
      onClick={toggleTheme}>
      <RiSunLine className="dark:hidden" aria-hidden="true" />
      <RiMoonLine className="hidden dark:block" aria-hidden="true" />
    </button>
  );
}
