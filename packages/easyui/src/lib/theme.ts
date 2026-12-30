/** Light, dark, or following the device. */
type Theme = 'light' | 'dark' | 'system';

/**
 * A person's accent choice: `default` (graphite, the `slate` family) or one of the other
 * `data-accent` families (see `accents` in `lib/tokens.ts`). Red is left out so an accent never
 * reads as an error; blue is a choice like any other.
 */
type AccentPreference =
    | 'default'
    | 'green'
    | 'teal'
    | 'cyan'
    | 'sky'
    | 'blue'
    | 'indigo'
    | 'violet'
    | 'purple'
    | 'fuchsia'
    | 'pink'
    | 'rose'
    | 'orange'
    | 'amber';

const THEMES: ReadonlyArray<Theme> = ['light', 'dark', 'system'];

const ACCENT_PREFERENCES: ReadonlyArray<AccentPreference> = [
    'default',
    'green',
    'teal',
    'cyan',
    'sky',
    'blue',
    'indigo',
    'violet',
    'purple',
    'fuchsia',
    'pink',
    'rose',
    'orange',
    'amber',
];

/**
 * What people see for each accent, named for how it looks rather than by hue. `default` is
 * Graphite.
 */
const ACCENT_LABELS: Readonly<Record<AccentPreference, string>> = {
    default: 'Graphite',
    green: 'Evergreen',
    teal: 'Lagoon',
    cyan: 'Glacier',
    sky: 'Skyline',
    blue: 'Cobalt',
    indigo: 'Iris',
    violet: 'Amethyst',
    purple: 'Grape',
    fuchsia: 'Orchid',
    pink: 'Peony',
    rose: 'Raspberry',
    orange: 'Tangerine',
    amber: 'Honey',
};

/** A year, in seconds, for the preference cookies. */
const YEAR = 31_536_000;

/** `theme` if it is one, else `"light"`. Use it on a cookie before it reaches the page. */
function parseTheme(value: unknown): Theme {
    return THEMES.find((theme) => theme === value) ?? 'light';
}

/** `accent` if it is one, else `"default"`. Use it on a cookie before it reaches the page. */
function parseAccent(value: unknown): AccentPreference {
    return ACCENT_PREFERENCES.find((accent) => accent === value) ?? 'default';
}

/** The `data-accent` value for an accent: `default` is graphite, the `slate` family. */
function accentScope(accent: AccentPreference): string {
    return accent === 'default' ? 'slate' : accent;
}

function prefersDark() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/** Whether `theme` renders dark right now. */
function isDark(theme: Theme): boolean {
    return theme === 'dark' || (theme === 'system' && prefersDark());
}

function writeCookie(name: string, value: string) {
    document.cookie = `${name}=${value}; path=/; max-age=${YEAR}; samesite=lax`;
}

/**
 * Applies a theme to `<html>` (`data-theme`, the `dark` class, `color-scheme`) and, when `cookie`
 * names one, keeps it there so the server can render it on the next page.
 */
function applyTheme(theme: Theme, cookie?: string): void {
    const root = document.documentElement;
    const dark = isDark(theme);
    root.dataset.theme = theme;
    root.classList.toggle('dark', dark);
    root.style.colorScheme = dark ? 'dark' : 'light';
    colorBrowserBar(dark);
    if (cookie) writeCookie(cookie, theme);
}

/** Colors the browser's own bar from `<meta name="theme-color" data-light="…" data-dark="…">`. */
function colorBrowserBar(dark: boolean) {
    const bar = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const color = dark ? bar?.dataset.dark : bar?.dataset.light;
    if (bar && color) bar.content = color;
}

/** Applies an accent to `<html data-accent>` and, when `cookie` names one, keeps it there. */
function applyAccent(accent: AccentPreference, cookie?: string): void {
    document.documentElement.dataset.accent = accentScope(accent);
    if (cookie) writeCookie(cookie, accent);
}

/** The theme `<html data-theme>` carries, else `"light"`. */
function currentTheme(): Theme {
    return parseTheme(document.documentElement.dataset.theme);
}

/** The accent `<html data-accent>` carries, else `"default"`. */
function currentAccent(): AccentPreference {
    const scope = document.documentElement.dataset.accent;
    return scope === 'slate' ? 'default' : parseAccent(scope);
}

/**
 * Keeps the page in step with the device while the theme is `system`. Call once on the client;
 * returns a function that stops it.
 */
function followSystemTheme(): () => void {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
        if (currentTheme() === 'system') applyTheme('system');
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
}

/**
 * An inline script for `<head>` that sets the `dark` class before the first paint when
 * `<html data-theme="system">` and the device prefers dark. A server that renders `data-theme`
 * and the `dark` class for Light and Dark needs it only for System.
 */
const SYSTEM_THEME_SCRIPT = `(function(){try{var r=document.documentElement;if(r.dataset.theme==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches){r.classList.add("dark");r.style.colorScheme="dark"}}catch(e){}})()`;

export {
    ACCENT_LABELS,
    ACCENT_PREFERENCES,
    SYSTEM_THEME_SCRIPT,
    THEMES,
    accentScope,
    applyAccent,
    applyTheme,
    currentAccent,
    currentTheme,
    followSystemTheme,
    isDark,
    parseAccent,
    parseTheme,
};
export type { AccentPreference, Theme };
