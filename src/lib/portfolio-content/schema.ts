import { z } from 'astro/zod';

const text = z.string().trim().min(1);

export const portfolioContentSchema = z.object({
  experience: z.record(text, text).default({}),
  homePage: z.object({
    displayName: text,
    role: text,
    introduction: text,
  }),
});

export const profileLinkIds = ['linkedin', 'github'] as const;

export type ProfileLinkId = (typeof profileLinkIds)[number];

const publicUrl = z.url({ protocol: /^https$/ }).refine(
  (url) => { const parsed = URL.parse(url); return !parsed?.username && !parsed?.password; },
  'A public URL must not carry user info',
);

export const profileLinkSchema = z.object({
  id: z.enum(profileLinkIds),
  name: text,
  url: publicUrl,
});

export const profileLinksSchema = z.array(profileLinkSchema).superRefine((profileLinks, context) => {
  profileLinks.forEach(({ id }, index) => {
    if (profileLinks.findIndex((profileLink) => profileLink.id === id) < index) {
      context.addIssue({ code: 'custom', message: `Profile link "${id}" appears twice`, path: [index, 'id'] });
    }
  });
});

export interface PortfolioContent {
  homePage: z.infer<typeof portfolioContentSchema>['homePage'];
  latinScriptName: string;
  profileLinks: z.infer<typeof profileLinksSchema>;
}

const month = text.refine((value) => z.iso.date().safeParse(`${value}-01`).success);
const contribution = z.strictObject({
  heading: text.optional(),
  description: text,
  technologies: z.array(text).default([]),
  product: publicUrl.optional(),
});

const role = z.strictObject({
  title: text,
  start: month,
  end: month.nullable(),
  contributions: z.array(contribution).min(1),
}).refine(({ start, end }) => !end || start <= end, 'Role ends before it starts');

export const experienceSchema = z.array(z.strictObject({
  name: text,
  website: publicUrl.optional(),
  roles: z.array(role).min(1),
}));
