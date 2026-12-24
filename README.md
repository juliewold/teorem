# Teorem

Teorem is a Norwegian-language learning platform for university courses. It
brings course material, linked notes, exam practice, flashcards, and study
progress into one workspace.

[Open Teorem](https://teorem.no/)

## Features

- Organize courses by semester and browse topics, lecture material, and resources.
- Write structured notes with mathematical notation, code blocks, and links to
  related concepts.
- Study with flashcards, past exam questions, interactive algorithm
  demonstrations, and lecture audio.
- Track personal progress, plan study sessions, and save favorites.

## Architecture

| Area | Location | Responsibility |
| --- | --- | --- |
| Web application | `src/` | React and TypeScript UI, Vite build, routes, and data access |
| Subject content | `src/subjects/` | Course settings, lectures, lessons, flashcards, exams and practice, one folder per course |
| Shared reference data | `src/data/` | Programming reference, concepts, note simulations and example graphs |
| Documentation | `docs/` | `standarder/` (standards), `fag/` (course guides) and `drift/` (operations) |
| Data and authentication | `supabase/` | Database baseline and migrations, synthetic seed, database tests, and the `delete-account` Edge Function |
| Verification | `tests/` | Node tests and browser fixtures (database tests are in `supabase/tests/`) |

The note editor uses Tiptap and KaTeX. Supabase provides authentication,
PostgreSQL, and Storage. The web application is deployed to GitHub Pages by
the workflow in `.github/workflows/deploy.yml`. See the [SEO and publishing guide](docs/drift/seo.md)
for public course pages and sitemap updates.

Teorem runs on two services: GitHub Pages serves the static web application, and
the browser talks directly to Supabase. Row Level Security in the database
decides what each user can read and change. The only server code is the
`delete-account` Edge Function. There is no separate application server and no
external language model.

Supabase backs up the database daily, but not the files in Storage. See the
[backup and restore guide](docs/drift/backup-and-restore.md).

## Local development

Use Node.js 22.15 or newer and npm. From the repository root:

```sh
npm ci
```

Create an ignored `.env.local` for a development Supabase project:

```dotenv
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-publishable-key
```

Vite exposes `VITE_*` values to the browser. Use the project's publishable
(or legacy anon) key and keep privileged credentials on the server. See the
[database guide](docs/drift/database.md) and [how to add a migration](docs/drift/database-migrations.md).

```sh
npm run dev
```

Open the root URL printed by Vite. Public landing pages have direct URLs. Application routes use hash URLs and the
ordinary sign-in flow.

## Verification

```sh
npm test
npm run build
npm run lint
python3 supabase/tests/run.py   # database, needs Docker, the Supabase CLI and psql
```

See the [test guide](tests/README.md) for browser fixtures and isolated
database tests. `npm run preview` serves the production build locally.

## Guides

Read [AGENTS.md](AGENTS.md) for repository conventions. The guides are in Norwegian.

- **Course content:** [new course](docs/fag/nytt-fag.md),
  [TDT4120 lectures](docs/fag/tdt4120-forelesninger.md),
  [structure of the course reviews](docs/standarder/pensumgjennomgang-standard.md),
  teaching standards for [TDT4109](docs/standarder/tdt4109-pedagogisk-standard.md),
  [TDT4120](docs/standarder/tdt4120-pedagogisk-standard.md) and
  [TDT4160](docs/standarder/tdt4160-pedagogisk-standard.md), and the
  [visual standard for simulations](docs/standarder/visuell-standard-simulering.md)
- **Design:** [design system](docs/standarder/design-tokens.md) and [shared teaching components](docs/standarder/undervisningskomponenter.md)
- **Operations:** [database](docs/drift/database.md),
  [migrations](docs/drift/database-migrations.md),
  [backup and restore](docs/drift/backup-and-restore.md),
  [publishing course notes](docs/drift/content-publishing.md),
  [sign-in](docs/drift/auth-setup.md),
  [account deletion](docs/drift/account-deletion.md) and [SEO](docs/drift/seo.md)
