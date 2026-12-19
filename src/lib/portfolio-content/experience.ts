import employers from '../../content/portfolio/experience.json';
import { experienceSchema } from './schema';

export const experience = experienceSchema.parse(employers);

export const createExperience = (employers: typeof experience, translations: Record<string, string>) => {
  const getText = (key: string) => {
    if (!Object.hasOwn(translations, key)) throw new Error(`Missing experience text: ${key}`);
    return translations[key];
  };

  return employers.map(({ name, website, roles }) => {
    const starts = roles.map(({ start }) => start);
    const ends = roles.map(({ end }) => end);
    return {
      name: getText(name),
      website,
      start: starts.sort()[0],
      end: ends.includes(null) ? null : ends.sort().at(-1)!,
      roles: roles.map(({ title, contributions, ...dates }) => ({
        ...dates,
        title: getText(title),
        contributions: contributions.map(({ heading, description, ...facts }) => ({
          ...facts,
          heading: heading && getText(heading),
          description: getText(description),
        })),
      })).sort((a, b) => b.start.localeCompare(a.start)),
    };
  }).sort((a, b) => (b.end ?? 'present').localeCompare(a.end ?? 'present') || b.start.localeCompare(a.start));
};
