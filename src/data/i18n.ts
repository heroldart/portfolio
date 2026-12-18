export const languages = ['en', 'cs'] as const;
export type Language = typeof languages[number];
export const labels = {
  en: { works: 'Works', exhibitions: 'Exhibitions', about: 'About', contact: 'Contact', all: 'All works', filter: 'Filter by category', year: 'Year', technique: 'Technique', view: 'View artwork', intro: 'Selected works', subtitle: 'Paintings and selected exhibitions', empty: 'No works in this category yet.', back: 'Back to works', upcoming: 'Upcoming and past exhibitions', aboutText: 'A selection of paintings and exhibitions. Replace this introduction with the artist’s biography and statement.' },
  cs: { works: 'Díla', exhibitions: 'Výstavy', about: 'O autorovi', contact: 'Kontakt', all: 'Všechna díla', filter: 'Filtrovat podle kategorie', year: 'Rok', technique: 'Technika', view: 'Zobrazit dílo', intro: 'Výběr z tvorby', subtitle: 'Obrazy a vybrané výstavy', empty: 'V této kategorii zatím nejsou žádná díla.', back: 'Zpět na všechna díla', upcoming: 'Aktuální a minulé výstavy', aboutText: 'Výběr obrazů a výstav. Nahraďte tento úvod životopisem a uměleckým prohlášením autora.' }
} satisfies Record<Language, Record<string, string>>;
export function isLanguage(value: string): value is Language { return languages.includes(value as Language); }
