import type { Language } from './types';

export const languageNames = {
  en: 'English',
  ja: '日本語',
} as const satisfies Record<Language, string>;

interface InterfaceText {
  languageSwitchLabel: string;
  profileLinkLabel: (parts: { profileLink: string }) => string;
  homeLinkLabel: (parts: { languageName: string }) => string;
  pageNames: { notFound: string; experience: string };
  experienceDescription: string;
  technologies: string;
  search: string;
  remove: (technology: string) => string;
  clear: string;
  noMatches: string;
  noOptions: string;
  present: string;
  product: string;
  results: (count: number) => string;
  notFoundExplanation: string;
}

export const interfaceText = {
  en: {
    languageSwitchLabel: 'Language',
    profileLinkLabel: ({ profileLink }) => `${profileLink} profile`,
    homeLinkLabel: ({ languageName }) => `${languageName} Home`,
    pageNames: { experience: 'Experience', notFound: 'Page not found' },
    experienceDescription: 'Selected software engineering contributions, outcomes and technologies by employer and role.',
    technologies: 'Technologies',
    search: 'Search technologies',
    remove: (technology) => `Remove ${technology}`,
    clear: 'Clear all',
    noMatches: 'No contributions use all the selected technologies. Remove a technology or clear all filters.',
    noOptions: 'No technologies found.',
    present: 'Present',
    product: 'View product',
    results: (count) => count === 1 ? '1 contribution' : `${count} contributions`,
    notFoundExplanation: 'The requested page could not be found.',
  },
  ja: {
    languageSwitchLabel: '言語',
    profileLinkLabel: ({ profileLink }) => `${profileLink}のプロフィール`,
    homeLinkLabel: ({ languageName }) => `${languageName}のホーム`,
    pageNames: { experience: '職歴', notFound: 'ページが見つかりません' },
    experienceDescription: 'ソフトウェア開発での主な取り組みと成果、使用技術を勤務先・役職ごとに紹介します。',
    technologies: '使用技術',
    search: '技術を検索',
    remove: (technology) => `${technology}を解除`,
    clear: 'すべて解除',
    noMatches: '選択した技術をすべて使用した実績はありません。技術を減らすか、条件をすべて解除してください。',
    noOptions: '該当する技術はありません。',
    present: '現在',
    product: '製品を見る',
    results: (count) => `該当する実績は${count}件です`,
    notFoundExplanation: 'お探しのページは見つかりませんでした。',
  },
} as const satisfies Record<Language, InterfaceText>;
