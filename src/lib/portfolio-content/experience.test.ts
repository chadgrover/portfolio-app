import { expect, test } from 'vitest';
import { createExperience } from './experience';
import { experienceSchema } from './schema';

const role = { title: 'role', start: '2024-03', end: null, contributions: [{ description: 'work' }] };
const employer = { name: 'company', roles: [role] };

test.each([
  { start: '2024-13' },
  { end: '2024-02' },
  { contributions: [] },
  { contributions: [{ description: ' ' }] },
  { contributions: [{ description: 'work', product: 'javascript:void(0)' }] },
])('rejects invalid role content %j', (fields) => {
  expect(experienceSchema.safeParse([{ ...employer, roles: [{ ...role, ...fields }] }]).success).toBe(false);
});

test('requires every referenced translation in the page language', () => {
  const experience = experienceSchema.parse([employer]);
  expect(() => createExperience(experience, { company: '勤務先', role: '職種' })).toThrow('Missing experience text: work');
});
