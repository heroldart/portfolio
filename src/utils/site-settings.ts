import { getCollection } from 'astro:content';
import type { Language } from '../data/i18n';

export async function getSiteSettings(language: Language) {
  const entries = await getCollection(
    'settings',
    entry => entry.data.language === language
  );

  if (!entries.length) {
    throw new Error(`Missing Website Settings for language: ${language}`);
  }

  return entries[0].data;
}
