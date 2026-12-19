import { cpSync, readFileSync, writeFileSync } from 'node:fs';
import { build } from 'astro';

const root = '.temp/experience';
cpSync('src', `${root}/src`, { recursive: true });
const directory = `${root}/src/content/portfolio`;
const technologies = ['HTML', 'CSS', 'C++', 'Node.js', 'React', 'TypeScript', 'PostgreSQL', 'Playwright', 'Docker', 'GraphQL', 'GitHub Actions'];
const employers = [
  { name: 'first', roles: [
    { title: 'junior', start: '2018-01', end: '2019-01', contributions: [{ description: 'plain' }] },
  ] },
  { name: 'second', website: 'https://example.org/', roles: [
    { title: 'junior', start: '2020-02', end: '2021-09', contributions: [{ description: 'plain', technologies: ['Java'] }] },
    { title: 'senior', start: '2021-10', end: null, contributions: [
      { heading: 'project', description: 'work', technologies, product: 'https://example.org/product' },
      { heading: 'heading', description: 'plain', technologies: ['CSS', 'Vue'] },
    ] },
  ] },
];
const translations = {
  en: { first: 'Test employer A', second: 'Test employer B', junior: 'Test role A', senior: 'Test role B', project: 'Test project', heading: 'Test improvement', work: 'This is a fictional contribution used only to verify how the page displays work and outcomes.', plain: 'Test contribution without a product link.' },
  ja: { first: '架空の勤務先A', second: '架空の勤務先B', junior: 'テスト職種A', senior: 'テスト職種B', project: 'テストプロジェクト', heading: '改善のテスト', work: '業務内容とその成果の表示を確認するための架空の実績です。', plain: '製品リンクのないテスト用の実績です。' },
};
writeFileSync(`${directory}/experience.json`, JSON.stringify(employers));
for (const [language, experience] of Object.entries(translations)) {
  const file = `${directory}/${language}.json`;
  writeFileSync(file, JSON.stringify({ ...JSON.parse(readFileSync(file, 'utf8')), experience }));
}
await build({ root, site: 'https://site.invalid', trailingSlash: 'always' });
