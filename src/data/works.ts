import { getCollection } from 'astro:content';
import missingPhoto from '../assets/works/missing-photo.png';

export const workFallback = { image: missingPhoto, alt: '写真未掲載' };

export async function getSiteWorks() {
  const works = await getCollection('works');

  return works.sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id),
  );
}
