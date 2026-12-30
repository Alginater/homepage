import { getCollection, type CollectionEntry } from 'astro:content';
import missingPhoto from '../assets/works/missing-photo.png';
import { UI_TEXT, type Locale } from '../i18n';

export const workFallback = { image: missingPhoto, alt: '写真未掲載' };

export function getWorkFallback(locale: Locale) {
  return { image: missingPhoto, alt: UI_TEXT[locale].missingPhotoAlt };
}

export function getWorkSlug(work: CollectionEntry<'works'>): string {
  return work.id.replace(/^en\//, '');
}

/** 指定した言語に同じ実績のページがあるか（言語切り替えリンクの 404 を防ぐ） */
export async function hasWorkInLocale(slug: string, locale: Locale): Promise<boolean> {
  const works = await getSiteWorks(locale);
  return works.some((work) => getWorkSlug(work) === slug);
}

export async function getSiteWorks(locale: Locale = 'ja') {
  const works = await getCollection('works', (entry) =>
    locale === 'en' ? entry.id.startsWith('en/') : !entry.id.startsWith('en/'),
  );

  return works.sort(
    (a, b) =>
      b.data.date.getTime() - a.data.date.getTime() || getWorkSlug(a).localeCompare(getWorkSlug(b)),
  );
}
