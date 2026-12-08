# Build progress: read this first when resuming

**How to resume:** tell Claude: *"Continue building the Spanish app from docs/PROGRESS.md."*
Claude should read `docs/PROGRESS.md`, `docs/CONTENT_FORMAT.md` and one finished unit (e.g. `data/a1/u01.js`)
for style, then write the next missing unit files, add them to `data/manifest.js`, and tick them off below.

## Engine: DONE
- `index.html`, `css/style.css`, `js/core.js` (storage, parsers, TTS, markdown), `js/exercises.js` (runner),
  `js/study.js` (SRS, unlocking, test generators), `js/views.js` (all pages), `js/app.js` (loader)
- `data/syllabus.js`: level descriptions, unit titles, guide text, core lexicon
- Features: dashboard + daily plan, unit tabs, vocab list/flashcards/quiz, grammar lessons + exercises, reading with tap-to-translate,
  listening with TTS/transcript/dictation/shadowing (speech recognition), writing with autosave + model answer,
  auto-generated unit tests (80% to unlock next), level exams (75%), placement check, SRS review (SM-2),
  grammar reference search, dictionary, progress stats, settings (voice, speed, dialect, strict accents, free nav, backup)

## Content status (unit files in data/<level>/uNN.js)
Legend: [x] written & in manifest · [ ] to do

### A1 (complete: 750 words, 924 exercises; tools/validate.js passes)
- [x] u01 ¡Hola!
- [x] u02 ¿De dónde eres?
- [x] u03 Mi clase, mis cosas
- [x] u04 La familia
- [x] u05 Mi casa, mi barrio
- [x] u06 Un día normal
- [x] u07 Mis hábitos
- [x] u08 ¡A comer!
- [x] u09 De compras
- [x] u10 Tiempo libre
- [x] u11 Por la ciudad
- [x] u12 Ahora mismo

### A2 (complete: 12 units; validated)
- [x] u01–u12

### B1 (complete: 12 units; validated)
- [x] u01–u12

### B2 (complete: 12 units; validated)
- [x] u01–u12

## Status: COURSE COMPLETE (2026-12-04)
48 units · 2,711 vocabulary items · 3,588 exercises · ~10,800 words of reading · 48 dialogues.
`node tools/validate.js` → 0 errors. All 386 unit sections were render-tested in the browser.

## Word forms tool: DONE
`js/morph.js` (engine) and `js/forms.js` (page, route `#/forms/<word>`). This is a rule-based conjugator with irregular, stem-change,
spelling-change and family tables (IRR, STEM, ACC_BOOT, FAMILIES). It also builds noun plurals and gender, and adjective agreement and
superlatives. It builds a reverse index from forms to lemmas using the course vocabulary. Tests: `node tools/test-morph.js` (184 pass).
Translations: meanings come from the course vocabulary, then data/dictionary.js (offline). js/english.js conjugates the
English gloss for every tense and person. Unknown words show links to WordReference and SpanishDict. To add meanings, append
`es = en` lines to data/dictionary.js.
To fix a wrong form, add or adjust an entry in IRR/STEM/FAMILIES and add a test case.

## Deployment setup: DONE
- Vercel: `vercel.json` (build `npm run build` → `dist/`, security headers including CSP), `package.json`, `tools/build.js`
  (writes `js/config.js` from `SUPABASE_URL` / `SUPABASE_ANON_KEY` and refuses secret keys).
- Supabase: `database/000_init.sql` (git-ignored folder): `profiles`, `user_progress` (jsonb + revision), RLS, triggers,
  `delete_my_account()`, `schema_migrations`. **New DB changes = new file `database/NNN_name.sql`, run in order after 000.**
- App: `js/cloud.js` (auth UI in Settings, merge-based sync with optimistic concurrency, ☁ status icon in the header).

## AI writing feedback: DONE (2026-12-08)
- `database/001_writing_feedback.sql`: table `writing_feedback` (history, owner can only read, service role writes, cascade delete).
- `supabase/functions/writing-feedback/index.ts`: verifies the user's JWT, CORS (`ALLOWED_ORIGINS`), quota (`DAILY_LIMIT`,
  default 10/UTC day; a pending row reserves the slot), calls `claude-sonnet-5-5` with structured outputs (JSON schema),
  effort `medium`, `fallbacks: "default"` (beta `server-side-fallback-2026-07-01`), handles refusal / max_tokens / API errors.
  Type-checked against @anthropic-ai/sdk 1.18.
- `js/cloud.js`: `SP.cloud.requestFeedback()`, `SP.cloud.latestFeedback()`. `js/views.js` `production()` → `aiFeedback()` /
  `renderFeedback()` (score, verdict pills, criteria table, highlighted errors, corrected text). CSS `.ai-*`.
- Needs: run 001 in Supabase, set the `ANTHROPIC_API_KEY` secret, deploy the function.

## Sign-in gate, installable app, themes: DONE (2026-12-08)
- `js/cloud.js`: `init()` resolves after `getSession()`; `SP.route` is wrapped: `C.gated()` → `renderGate()` (round, minimal
  screen: email, password + eye, Log in (yellow), Register (red), Forgot your password (red); light = white/grey, dark =
  black with yellow outlines). `body.gated` / `body.booting` hide header and footer. Offline with a saved session → allowed.
- `js/app.js`: waits for units + session before the first route; registers `sw.js` (not on localhost unless `?sw=1`).
- `js/core.js`: `SP.installUI(button, iosHint)` (beforeinstallprompt / iOS instructions).
- `js/theme.js` + `:root[data-theme="dark"]` palette; header ☾/☀ button; Settings → Appearance.
- `manifest.webmanifest`, `icons/*.png` (`node tools/make-icons.js`), `sw.js` (precache list stamped by tools/build.js),
  vercel.json: CSP `manifest-src`, `worker-src`, `connect-src cdn.jsdelivr.net`; no-cache for sw.js and the manifest.

## Ideas for later (after all content exists)
- Extra graded readers per level (optional "Library" section)
- Conjugation trainer drills (quiz mode on top of js/morph.js)
- Audio export / pre-recorded audio files
