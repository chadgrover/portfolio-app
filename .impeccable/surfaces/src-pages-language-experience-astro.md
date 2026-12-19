---
version: 1
slug: "src-pages-language-experience-astro"
primary_target: "src/pages/[language]/experience.astro"
related_targets: []
---

# Experience / 職歴

Mode: Read (this surface only).

## Brief

A recruiter or technical hiring manager in Japan should be able to scan recent engineering contributions on a phone, understand the business impact and find work that used a particular combination of technologies. See [issue #58](https://github.com/chadgrover/portfolio-app/issues/58) for implementation and verification criteria.

Group employers and roles newest first. Show overall tenure only for employers with multiple roles. A contribution can have a project name, a descriptive heading or just a paragraph. Keep the work and outcome together. Employer websites, product links and technology lists are optional. Omit role summaries, case study links and year filtering. Use only approved public content in both languages.

The searchable Technologies control and wrapping tags select the same filters. Match every selected technology within one contribution. Keep its role and employer visible. Allow removal and reset, retain selections across language changes and share them through repeated `tech` query parameters. Announce results without a visible count. Explain an empty result and offer a way to clear it. Without JavaScript and in print, show the full history.

## Direction contract

THESIS: The work and its business impact lead. Role dates provide context without implying a promotion at every move.

OWN-WORLD: Follow DESIGN.md. Ice-white headings, slate rules, square outlined technology tags and cyan selection states sit on blue-black.

STORY: Scan the newest work, narrow it to a familiar stack, then follow a product or profile link.

FIRST VIEWPORT: Language switch at top right. The opening bar and page title occupy the left third beside Technologies. A rule introduces the employer. Role and dates align left of the larger contribution heading, text and tags. On phones the filter follows the title and each role precedes its work in one column.

FORM: B5, seed: none (pinned) “Looks good”

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
