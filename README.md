# Camino al B2: Spanish from A1 to B2

A complete, self-contained Spanish course for English speakers that runs locally in your browser.
It takes a learner from zero to upper-intermediate (B2), following the CEFR and the Instituto Cervantes curriculum.

## How to start (locally)
- **Easiest:** double-click `start.bat`. It starts a small local server (Python) and opens http://localhost:8765.
- **Alternative:** open `index.html` directly in Chrome or Edge. Most features work from `file://`.
- Use **Chrome or Edge** for the best Spanish voices and for speech recognition (shadowing with 🎤).
- For good audio on Windows, install a Spanish voice: *Settings → Time & language → Speech → Add voices → Español*.

## What's inside
- **48 units** (12 per level: A1, A2, B1, B2), each designed as one week of study (8–16 h)
- **2,700+ vocabulary items** with audio, flashcards and quizzes, plus a **spaced-repetition review deck**
- **~145 grammar lessons** with tables and audio examples, and **3,500+ exercises** (fill-in, multiple choice, translation, word order, error correction)
- **48 graded readings** with tap-to-translate and comprehension questions
- **48 listening dialogues** (text-to-speech) with questions, dictation and shadowing
- **48 writing & speaking tasks** with model answers and self-check lists
- Auto-generated **unit tests** (80% unlocks the next unit), **level exams** (75% unlocks the next level) and a **placement check**
- **Word forms** (top menu): type any verb, noun or adjective to see its English translation and every form of it, each with an English equivalent:
  - verbs: all indicative, subjunctive and imperative tenses (including compound and literary ones), every person, *vos* forms, gerund, participle, reflexive forms; irregular forms are highlighted
  - nouns: gender, articles, plural, the other-gender form, diminutive and augmentative
  - adjectives: the four agreement forms, comparatives, superlatives (*-ísimo*), the adverb (*-mente*)
  - you can also type an inflected form (*tuviera, lápices, altas*) to find its dictionary form. Reading pop-ups and the dictionary link straight to it
- **Typing help** in every Spanish answer field: a row of special characters (á é í ó ú ü ñ ¿ ¡ « » …), accent suggestions
  after a, e, i, o, u, n, ? and !, and **spelling suggestions** (`js/spell.js`): after each word, a word the course does not
  know gets a bar with the closest real words (*amarilo → amarillo, el paragua → el paraguas, porfavor → por favor,
  bentana → ventana*). Press Tab or click to apply. The word list is built from all the course text plus every form the
  conjugator knows; typical learner mistakes (b/v, c/z/s, g/j, y/ll, silent h, double letters) rank first. Spelling
  suggestions are never shown in unit tests, level exams or the placement check, and both helpers can be turned off in Settings
- Dashboard with a daily plan, streaks, study-time tracking, progress statistics, a grammar reference and a course dictionary
- Progress is saved in your browser. With an account (optional), it syncs to the cloud and across devices. **Settings → Backup** exports a copy.

Realistic time to B2: about 11–12 months at 1.5–2 hours a day (about 550–650 hours).

## Deployment (GitHub → Vercel + Supabase)
The site is static: no framework and no dependencies. The only build step (`npm run build`) copies the site into `dist/` and
writes `dist/js/config.js` with the public Supabase settings. Without Supabase variables the site still works: accounts
are simply hidden and progress stays in the browser.

1. **Supabase**: create a project. In **SQL Editor**, run `database/000_init.sql` once, then any later migrations
   (`database/001_*.sql`, `002_*.sql`, …) in order. The `database/` folder is git-ignored, so keep a private copy.
   See `database/README.md` for conventions.
2. **Supabase → Authentication → URL Configuration**: set *Site URL* to the Vercel production URL. Add your preview
   URLs and `http://localhost:8765` as redirect URLs.
3. **GitHub**: push this folder. `.gitignore` excludes `database/`, `dist/`, `js/config.js`, `.env*` and local tool folders.
4. **Vercel**: import the repo. Settings come from `vercel.json` (build `npm run build`, output `dist`, security headers).
   Add the environment variables `SUPABASE_URL` and `SUPABASE_ANON_KEY` (the public anon or publishable key), or connect
   the Supabase integration, which sets them automatically. The build **fails on purpose** if it receives a
   service_role or secret key.
5. Redeploy. The ☁ icon in the header shows the sync status. Accounts are managed in **Settings → Account & sync**.

6. **AI writing feedback (optional)**: see below.

### AI writing feedback (Claude Sonnet 5.5)
In each unit's *Write & Speak* section, signed-in users can press **✨ Check my writing with AI**. The Supabase Edge
Function `supabase/functions/writing-feedback` sends the task and the text to Claude (`claude-sonnet-5-5`) and returns a
score, whether the text makes sense and answers the task, every error with its correction and explanation (highlighted in
the text), a corrected version, strengths and next steps. Each result is stored in `writing_feedback`, so the page shows
the last feedback again later. Rows are deleted together with the account.

Setup, once:
1. Run `database/001_writing_feedback.sql` in the Supabase SQL Editor.
2. Get an Anthropic API key at console.anthropic.com (Settings → API keys) and set the secrets. Either use the
   Supabase Dashboard → Edge Functions → Secrets, or the CLI:
   ```
   supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
   supabase secrets set ALLOWED_ORIGINS=https://your-app.vercel.app,http://localhost:8765
   supabase secrets set DAILY_LIMIT=10
   ```
   The API key lives only in Supabase. Never put it in Vercel or in the website.
3. Deploy the function: `supabase login`, `supabase link --project-ref <your-ref>`, `supabase functions deploy writing-feedback`.
   You can also paste `index.ts` into Dashboard → Edge Functions → Deploy a new function → name `writing-feedback`.

Limits and cost: `DAILY_LIMIT` checks per user per UTC day (default 10). Texts are capped at 6,000 characters. Sonnet 5.5
costs $2 / $10 per million input/output tokens, so one check costs a few cents (about $0.02–0.05). Server-side refusal fallback
(`fallbacks: "default"`) is enabled, so a rare false refusal is retried on another model in the same call.

**Giving users more AI checks (admins).** Run `database/002_ai_quota.sql`, then make yourself an admin in the SQL editor
(the `insert into public.app_admins …` line at the top of that script, with your e-mail), and deploy the second function:
`supabase functions deploy ai-admin`. Admins then see **Settings → Admin: AI writing checks**: look up any user by e-mail
(or press *Me*), see how many checks they used today, set their own **daily limit** (empty = the default) and add or
remove **extra checks**. Extra checks are used only after the day's limit is reached, never expire, and a failed check is
given back. Admin rights can only be granted in the SQL editor, never from the app.

Local development with the cloud: copy `.env.example` to `.env`, fill it in, and run `npm run config:local` (or `start.bat`).

### Sign-in, install and themes
- **Sign-in is required** when Supabase is configured: until the user logs in, only the sign-in screen is shown (every
  address, including `#/settings`, shows it). The screen has Log in, Register and Forgot your password. Progress made on a
  device before signing in is merged into the account. Without Supabase settings (plain local copy) there is no sign-in.
  A user who signed in before keeps working offline: the saved session is used when the sync library cannot load.
- **Install as an app (PWA)**: `manifest.webmanifest`, `icons/` (drawn by `node tools/make-icons.js`) and `sw.js` (service
  worker; the build stamps it with the version and the list of files to keep offline). Android/Chrome/Edge show an
  **Install app** button on the sign-in screen and in Settings; on iPhone/iPad: Share → Add to Home Screen. The service
  worker is not registered on localhost unless you open `/?sw=1`.
- **Light / dark mode**: the round ☾/☀ button (header and sign-in screen) or Settings → Appearance (Same as my device /
  Light / Dark). Stored per device in `localStorage` (`caminoB2.theme`), applied by `js/theme.js` before the page paints.

### How sync works
- Each user has one row in `user_progress` with the whole progress document (`state` jsonb) and a `revision` counter.
- The app saves locally at once and syncs in the background (about 45 s after a change, when the tab is hidden, and when coming back online).
- Every sync reads the cloud copy, **merges** it with the local one (best scores, passed tests, the newest review of each
  flashcard, the highest study time per day, the longest writing text), then writes it back only if the revision hasn't changed.
  Otherwise it retries, so two devices never overwrite each other.
- Progress made before signing up is merged into the new account. A device holding another user's progress is never mixed in.
- Users can delete their own account (`delete_my_account()`), which also deletes their cloud data.

## Project structure
```
index.html            app shell
css/style.css         styles (light/dark)
js/core.js            storage, parsers, text-to-speech, mini-markdown, dictionary lookup
js/exercises.js       exercise runner
js/study.js           SRS, unlocking logic, test generators
js/morph.js           Spanish morphology engine (conjugation, plurals, agreement, form → lemma)
js/spell.js           spelling suggestions while typing (word list from the course + all conjugated forms)
js/forms.js           Word forms page
js/english.js         English inflection ("(if) I had", plurals, comparatives) for translations
data/dictionary.js    supplementary offline Spanish→English dictionary (~800 frequent words)
js/views.js           all pages and router
js/app.js             loads the units listed in data/manifest.js
js/cloud.js           Supabase accounts, sign-in gate and progress sync (merge + optimistic concurrency)
js/theme.js           light / dark / system theme (loaded in <head>)
sw.js, manifest.webmanifest, icons/   installable app + offline cache (tools/make-icons.js draws the icons)
js/config.js          generated by tools/build.js (git-ignored)
data/syllabus.js      level descriptions, unit titles, guide, core lexicon
data/manifest.js      list of unit files
data/a1..b2/uNN.js    unit content
docs/CURRICULUM.md    syllabus and design rationale
docs/CONTENT_FORMAT.md  how to write or edit units
docs/PROGRESS.md      build log (read this first when continuing development)
tools/validate.js     content checker: `node tools/validate.js`
tools/check-coverage.js  every Spanish word used in texts and exercises must be in the dictionary: `npm run coverage`
tools/build.js        deployment build → dist/ (+ config from environment variables)
tools/test-morph.js   184 conjugation/inflection/English tests: `node tools/test-morph.js`
supabase/functions/writing-feedback/index.ts  Edge Function: AI writing feedback (Claude Sonnet 5.5)
supabase/functions/ai-admin/index.ts          Edge Function: admins change a user's AI-check allowance
vercel.json           Vercel build settings and security headers
package.json          npm scripts: build, config:local, test
.env.example          the environment variables the build reads
```

Private (git-ignored): `database/` contains the Supabase SQL (`000_init.sql` and numbered migrations).
