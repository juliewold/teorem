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
| Documentation | `docs/` | Standards, control reports, subject guide, and operations guides (see `docs/README.md`) |
| Data and authentication | `database/`, `supabase/` | Supabase migrations, operational guides, and Edge Functions |
| AI-assisted features | `backend/` | Django endpoints for supported note and concept workflows |
| Verification | `tests/` | Node tests, browser fixtures, and isolated SQL and Supabase tests |

The note editor uses Tiptap and KaTeX. Supabase provides authentication,
PostgreSQL, and Storage. The web application is deployed to GitHub Pages by
the workflow in `.github/workflows/deploy.yml`. See the [SEO and publishing guide](docs/drift/seo.md)
for public course pages and sitemap updates.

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
[database guide](database/README.md) for setup and migrations.

```sh
npm run dev
```

Open the root URL printed by Vite. Public landing pages have direct URLs. Application routes use hash URLs and the
ordinary sign-in flow.

The Django backend is needed for AI-assisted workflows. Its dependencies
are in `backend/requirements.txt`. See the
[backend authentication guide](backend/AI_AUTH.md) for configuration and
local verification.

## Verification

```sh
npm test
npm run build
npm run lint
```

For Django tests, install the backend dependencies in a Python virtual
environment, then run:

```sh
cd backend
DJANGO_DEBUG=1 python manage.py test config ai concepts
```

Set `DJANGO_DEBUG=1` in `backend/.env` for local development. Production settings
are described in the [backend authentication guide](backend/AI_AUTH.md#production-settings).

See the [test guide](tests/README.md) for browser fixtures and isolated
database tests. `npm run preview` serves the production build locally.

## Contributing

Read [AGENTS.md](AGENTS.md) for repository conventions. For updates to
course material, consult the [TDT4120 module overview](docs/fag/tdt4120-forelesninger.md)
and its [pedagogical standard](docs/standarder/tdt4120-pedagogisk-standard.md).
