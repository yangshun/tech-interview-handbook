// The website saves its theme under this key, on the same domain, so that
// switching it on either site switches both. Light is the default on both.
export const themeKey = 'theme';

// Runs before the page is painted, so that a dark page doesn't flash white.
export default function ThemeScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `try {
  document.documentElement.dataset.theme =
    localStorage.getItem('${themeKey}') === 'dark' ? 'dark' : 'light';
} catch {}`,
      }}
    />
  );
}
