# Teorem repository instructions

- For local design approval, use the regular Teorem application and its normal sign-in flow. Do not use simulated test pages for design approval.
- Write all branch names, commit messages, pull request titles, and pull request descriptions in English.
- Use Conventional Commits for commit messages.
- Keep the user interface in Norwegian.
- Always create a dedicated branch for changes. Never merge without approval.
- Store private work notes, personal instructions, chat exports, and unpublished reference material outside the Git checkout. Keep repository documentation focused on reproducible project work and neutral source attribution.
- Keep credentials in ignored local environment files or an approved secrets store. Use placeholders in tracked examples.
- Before staging, review new and changed files for private details, personal paths, internal inspiration notes, and secrets. Inspect attachment contents and metadata as well as text. Keep sensitive details out of commits, pull requests, and their descriptions.

## Design system

- Follow [docs/standarder/design-tokens.md](docs/standarder/design-tokens.md) for every page, component and new subject.
- Use the tokens in `src/styles/tokens.css` for colours, text sizes, spacing, corners, shadows and layers. Do not write hex values in components.
- Use the shared components in `src/components/ui/` for buttons, dialogs, form fields, choices and messages.
- Keep teaching colours and teaching content sizes separate from the product interface.
- The limits in `tests/design-debt.test.mjs` may only be lowered.

## Teaching content

- Follow [docs/standarder/undervisningskomponenter.md](docs/standarder/undervisningskomponenter.md) for the names, form and appearance of teaching content in every subject. It takes precedence over the subject standards.
- Knowledge tags follow the exam format and the permitted aids of the subject. A fold or a deep dive never means that content is outside the curriculum.

## TDT4160 lecture content

- Follow the pedagogical standard in [docs/standarder/tdt4160-pedagogisk-standard.md](docs/standarder/tdt4160-pedagogisk-standard.md) for every TDT4160 lecture: exam-driven order, the topic structure, the three knowledge types and the reference-card rules.
