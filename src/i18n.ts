export type Locale = 'ja' | 'en';

export const DEFAULT_LOCALE: Locale = 'ja';

export function resolveLocale(locale?: string): Locale {
  return locale === 'en' ? 'en' : 'ja';
}

export function normalizePath(path: string): string {
  const withLeading = path.startsWith('/') ? path : `/${path}`;
  if (withLeading === '/') return '/';
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function getLocalizedPath(path: string, locale: Locale): string {
  const normalized = normalizePath(path);
  const stripped =
    normalized === '/en/'
      ? '/'
      : normalized.startsWith('/en/')
        ? normalized.slice(3)
        : normalized;

  if (locale === 'en') {
    return stripped === '/' ? '/en/' : `/en${stripped}`;
  }
  return stripped;
}

export function getAlternatePath(pathname: string, targetLocale: Locale): string {
  const cleaned = normalizePath(pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, ''));
  if (cleaned === '/404/' || cleaned === '/en/404/') {
    return getLocalizedPath('/', targetLocale);
  }
  return getLocalizedPath(cleaned, targetLocale);
}

export const UI_TEXT = {
  ja: {
    skipLink: '本文へ移動',
    lastUpdated: '最終更新日',
    nav: {
      home: 'ホーム',
      tech: '技術',
      achievements: '実績',
      members: 'メンバー',
      contact: '問い合わせ',
    },
    mainMenuLabel: 'メインメニュー',
    menuButtonLabel: 'メニュー',
    switchLangShort: 'EN',
    switchLangLabel: 'Switch to English',
    switchLangTarget: 'en' as Locale,
    relatedLinksLabel: '関連リンク',
    missingPhotoAlt: '写真未掲載',
  },
  en: {
    skipLink: 'Skip to main content',
    lastUpdated: 'Last updated',
    nav: {
      home: 'Home',
      tech: 'Technology',
      achievements: 'Achievements',
      members: 'Team',
      contact: 'Contact',
    },
    mainMenuLabel: 'Main menu',
    menuButtonLabel: 'Menu',
    switchLangShort: '日本語',
    switchLangLabel: '日本語に切り替え',
    switchLangTarget: 'ja' as Locale,
    relatedLinksLabel: 'Related links',
    missingPhotoAlt: 'No photo available',
  },
} as const;
