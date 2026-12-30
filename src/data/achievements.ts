import { getCollection, type CollectionEntry } from 'astro:content';
import missingPhoto from '../assets/achievements/missing-photo.png';
import { UI_TEXT, type Locale } from '../i18n';

export const achievementFallback = { image: missingPhoto, alt: '写真未掲載' };

export function getAchievementFallback(locale: Locale) {
  return { image: missingPhoto, alt: UI_TEXT[locale].missingPhotoAlt };
}

export function getAchievementSlug(achievement: CollectionEntry<'achievements'>): string {
  return achievement.id.replace(/^en\//, '');
}

/** 指定した言語に同じ実績のページがあるか（言語切り替えリンクの 404 を防ぐ） */
export async function hasAchievementInLocale(slug: string, locale: Locale): Promise<boolean> {
  const achievements = await getSiteAchievements(locale);
  return achievements.some((achievement) => getAchievementSlug(achievement) === slug);
}

export async function getSiteAchievements(locale: Locale = 'ja') {
  const achievements = await getCollection('achievements', (entry) =>
    locale === 'en' ? entry.id.startsWith('en/') : !entry.id.startsWith('en/'),
  );

  return achievements.sort(
    (a, b) =>
      b.data.date.getTime() - a.data.date.getTime() ||
      getAchievementSlug(a).localeCompare(getAchievementSlug(b)),
  );
}
