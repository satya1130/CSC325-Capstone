# Marvel Clash — Final Capstone Submission Documentation

**CSC 325 Software Engineering | Team: Kyle, Aryan, Salih, and Satya**  
**Repository:** https://github.com/satya1130/CSC325-Capstone  
**Deployed website:** https://csc325-capstone.onrender.com/  
**Final video presentation:** https://youtu.be/U4QvSnV-7hU  
**Documentation audit:** December 5, 2026

> This document describes the **implemented Django project on `main`**, not every feature shown in early Figma concepts. It supplements the detailed [main README](../README.md), [repository map](REPOSITORY_MAP.md), [project requirements](../Project_Description.md), and dated [website status report](CURRENT_WEBSITE_STATUS_2026-11-24.md). It does not replace historical sprint records. Links to successful CI runs verify the repository build and tests, not independent production browser testing.

## 1. Project purpose and requirements

**Marvel Clash** is a fan-made character discovery and two-fighter battle simulation website. Visitors can explore the Marvel roster, inspect character descriptions/powers, search or filter, and use grounded AI-assisted summaries, recommendations and character Q&A. Registered members can log in and access the playable Brawl Arena. Staff have a restricted administration entry point.

The team's authoritative active scope includes **15 user stories in five epics**, linked to GitHub Issues and the detailed acceptance criteria in [Project_Description.md](../Project_Description.md#current-requirements--sprint-3-active-product-scope-november-13-2026):

| Epic | User stories | Implemented feature |
| --- | --- | --- |
| 1. Character Search and Discovery | US-01, US-02, US-03 | Browse the roster; search names; filter by powers and category |
| 2. Character Profiles | US-04, US-05, US-06 | Descriptions, powers, local JPG portraits |
| 3. User Accounts and Character Selection | US-07, US-08, US-09 | Username/password accounts, access restrictions, session-based character selection |
| 4. OpenAI Features | US-10, US-11, US-12 | Character summary, roster-grounded recommendation, character-specific question answering |
| 5. Brawl Engine | US-13, US-14, US-15 | Select two different fighters, simulate turns, display health and a winner |

**Implemented versus planned:** The deterministic Brawl is **not** a real-time multiplayer fighting game. Its arcade-style animations visualize a server-generated battle. Favorites, match history/replay, AI-generated combat actions, character comparison, and several UX extensions remain deferred; see [Future Scope in the main README](../README.md#future-scope-nine-deferred-stories). The original Figma demo's four persona screens are **not** four distinct production authentication roles.

## 2. System specifications and software stack

| Layer | Actual implementation |
| --- | --- |
| Language | Python 3.14 in CI, JavaScript, HTML, CSS |
| Web framework | Django 6.1.2 |
| Database | MongoDB via `django-mongodb-backend==6.1.0`; MongoDB Atlas for hosted deployment |
| Frontend | Server-rendered Django templates and static JavaScript/CSS |
| Authentication | Django authentication, password validators/hashing, sessions, CSRF and `login_required` |
| AI integrations | OpenAI Python client with versioned prompts, input limits and deterministic fallback |
| Game mechanics | Python deterministic turn simulator (`characters/brawl.py`), with client-side arcade animations |
| Hosting | Render, Gunicorn, WhiteNoise for production static assets |
| CI/CD | GitHub Actions, MongoDB 7 service for tests, Python 3.14, Node.js 22 for frontend tests |
| Data source | `backend/characters/data/marvel_characters.csv` with 49 imported records and local portraits |

For dependency versions use the root [requirements.txt](../requirements.txt), which is what CI installs. The older standalone [frontend/roster](../frontend/roster/) and historical README sections are not the live Django frontend.

### Access levels

- **Guest:** roster, profiles, filters, public AI features, and session-scoped character selection.
- **Authenticated member:** guest capabilities plus `/brawl/` and `POST /api/brawl/start/`.
- **Staff:** member capabilities plus staff-restricted `/accounts/admin-control/`; full Django admin permissions are checked separately by Django.

**Current authentication (merged PR [#114](https://github.com/satya1130/CSC325-Capstone/pull/114)):** Signup collects **username, password, confirm password**; it does **not** require email. Login collects **username and password**. Signup signs the user in and redirects to `/brawl/`; logout is POST only. Earlier README statements that email is required describe the pre-PR-114 implementation.

### Final soundtrack and shared navigation

The December 1 release includes optional background music ([PR #116](https://github.com/satya1130/CSC325-Capstone/pull/116)): ten chapter-defined tracks in shuffle-bag order, Music On/Off, Next, Now Playing, volume (15% initial setting), and browser-local saved preferences and playback position. It uses one MP3 with virtual track boundaries; browser autoplay restrictions may require a user gesture. [PR #117](https://github.com/satya1130/CSC325-Capstone/pull/117) adds a responsive shared header with compact music controls beside the logo and right-aligned account/navigation links. Neither feature changes authentication, AI, character data or combat rules. See [soundtrack documentation](https://github.com/satya1130/CSC325-Capstone/blob/main/docs/BACKGROUND_MUSIC_SHUFFLE.md). Confirm real-browser playback and audio reuse permissions separately.

## 3. System architecture

The web browser fetches Django pages and JavaScript, then makes JSON API calls. Django checks authentication and CSRF where required, reads/writes MongoDB data, and may call the OpenAI provider for bounded character-related operations. If the provider is unavailable or returns unusable content, the AI feature uses a stored-data fallback. The game engine does not require an OpenAI call.

```mermaid
flowchart TD
    G[Guest / registered member / staff] --> B[Browser: Django templates, JS, CSS]
    B --> D[Django routes and views]
    D --> A[Accounts: auth, sessions, permissions]
    D --> C[Characters: roster, profile, search, filters]
    D --> S[Selection: Django session]
    D --> L[AI summary / recommend / Q&A]
    D --> F[Brawl API and deterministic simulator]
    C --> M[(MongoDB: Character documents)]
    L --> M
    L --> O[OpenAI API, optional]
    L --> X[Local grounded fallback]
    F --> M
    A --> M
    D --> W[Render / Gunicorn / WhiteNoise deployment]
```

**Source references:** [Django project settings](../backend/marvelclash/settings.py), [root URL routing](../backend/marvelclash/urls.py), [characters app](../backend/characters/), [accounts app](../backend/accounts/), [AI implementations](../backend/characters/ai_summary.py), and [battle engine](../backend/characters/brawl.py).

### Principal endpoints

| Method and route | Behavior |
| --- | --- |
| `GET /` | Public roster |
| `GET /api/characters/` | JSON list with optional `q`, `powers`, `category` filters |
| `GET /api/characters/<id>/` | Character details, or JSON 404 |
| `GET /api/characters/<id>/summary/` | AI-assisted summary / stored-data fallback |
| `GET /api/characters/<id>/recommendations/` | Grounded recommendations |
| `POST /api/characters/<id>/ask/` | Character Q&A |
| `GET/POST/DELETE /api/selection/` | Session-scoped selection |
| `GET/POST /accounts/signup/` | Registration |
| `GET/POST /accounts/login/` | Login |
| `POST /accounts/logout/` | Logout |
| `GET /brawl/` | Member-only arena |
| `POST /api/brawl/start/` | Member-only simulation with two distinct fighter IDs |
| `GET /accounts/admin-control/` | Staff-restricted control room |

For endpoint payloads and filtering behavior, consult [CHARACTER_API_CONTRACT.md](CHARACTER_API_CONTRACT.md) and the view source.

## 4. UML diagrams

These UML-style diagrams represent actual components, data objects and request flows from the current project. **They are an as-built documentation view**, not a claim that all these diagrams existed during initial design.

### Use-case diagram

```mermaid
flowchart LR
    Guest([Guest]) --> Browse[Browse / search / filter characters]
    Guest --> Profiles[View profile and powers]
    Guest --> AI[Use public character AI]
    Guest --> Select[Select character in session]
    Guest --> Register[Register or sign in]
    Member([Authenticated member]) --> Browse
    Member --> AI
    Member --> Brawl[Choose two fighters and play Brawl]
    Staff([Staff member]) --> Brawl
    Staff --> Admin[Open staff control room]
```

### Class / data-object diagram

```mermaid
classDiagram
    class Character {
      +ObjectId id
      +string name
      +text description
      +text powers
      +string image_ref
      +string category
    }
    class DjangoUser {
      +id
      +string username
      +string password_hash
      +boolean is_staff
    }
    class SessionSelection {
      +string character_id
    }
    class BrawlSimulator {
      +MAX_HEALTH = 100
      +simulate(first, second)
    }
    class BrawlResult {
      +list fighters
      +list turns
      +object winner
      +string rules_version
    }
    DjangoUser ..> SessionSelection : browser session
    BrawlSimulator ..> Character : fighter IDs / names
    BrawlSimulator --> BrawlResult : produces
```

*Interpretation:* `Character` is a Django model. `DjangoUser` uses Django's built-in auth model rather than a custom MarvelFan model. `SessionSelection` and `BrawlResult` are conceptual data structures, **not additional MongoDB models or collections**.

### Brawl request sequence

```mermaid
sequenceDiagram
    actor Member
    participant UI as Brawl page (JS)
    participant Django as Django brawl_views
    participant DB as MongoDB Character
    participant Engine as brawl.py
    Member->>UI: Select two different fighters
    UI->>Django: POST /api/brawl/start/ (JSON + CSRF)
    Django->>Django: Require authenticated session
    Django->>Django: Validate IDs and distinct fighters
    Django->>DB: Load both Character records
    DB-->>Django: Two character records
    Django->>Engine: simulate(first, second)
    Engine-->>Django: Turn history, HP, winner
    Django-->>UI: JSON result
    UI-->>Member: Animate rounds / show winner
```

## 5. Database design

**Active database name:** `marvelclash` in Django configuration. Production uses MongoDB Atlas; CI uses a temporary MongoDB 7 service container. MongoDB document IDs are represented by `ObjectId` through the backend's `ObjectIdAutoField` configuration.

### Character document schema (as built)

| Field | Type | Rule |
| --- | --- | --- |
| `id` / `_id` | MongoDB ObjectId | Primary key managed by backend |
| `name` | String, max 100 | Unique; required |
| `description` | Text | Character description |
| `powers` | Text | Powers and abilities |
| `image_ref` | String, max 255 | Optional local portrait reference |
| `category` | String, max 100 | Optional category: Hero, Villain, Antihero in the imported source |

Django's built-in auth, sessions and permission infrastructure uses the configured database backend. There are **no persisted favorites, selected-character relationships, or Brawl match records** in this implementation. The selected character is session-scoped; Brawl outcomes are returned as JSON.

The repeatable importer at [import_characters.py](../backend/characters/management/commands/import_characters.py) uses `update_or_create(name=...)`, avoiding duplicate character records on re-import. Its source is [marvel_characters.csv](../backend/characters/data/marvel_characters.csv). Tests verify the 49-row import and repeatability.

## 6. Setup and run locally

**Prerequisites:** Python 3.14, Git, working MongoDB Atlas/local MongoDB connection, and optionally Node.js 22 to run JS tests. Python dependencies are installed from the root requirements file.

```bash
git clone https://github.com/satya1130/CSC325-Capstone.git
cd CSC325-Capstone
python -m venv .venv
```

Activate the environment using your shell:
- Windows PowerShell: `.venv\Scripts\Activate.ps1`
- macOS/Linux: `source .venv/bin/activate`

```bash
python -m pip install -r requirements.txt
```

Copy [backend/.env.example](../backend/.env.example) to **`backend/.env`** and set `MONGODB_URI` to your MongoDB connection string. For local development, `DJANGO_DEBUG=true` is the default, but a dedicated secret is preferable. Do not commit `.env`, API keys or passwords.

For an ordinary local run, execute commands from `backend/`:

```bash
cd backend
python manage.py check
python manage.py migrate
python manage.py import_characters
python manage.py runserver
```

Open `http://127.0.0.1:8000/` (roster). Use `/accounts/signup/` to register and `/brawl/` after authentication. The importer populates/updates 49 character records.

**Optional live AI:** Set `OPENAI_API_KEY` in the environment (never in Git). Without an available provider, AI features use their documented bounded fallback. AI test and eval stages deliberately use mocks and do not call OpenAI.

**Production settings:** provide `MONGODB_URI`, `DJANGO_SECRET_KEY`, `DJANGO_DEBUG=false` and `DJANGO_ALLOWED_HOSTS` on Render. Use the root dependencies, apply migrations and import data as needed, and run Django with Gunicorn. Static assets are collected with `collectstatic` and served through WhiteNoise. Do not use the local debug secret for production.

## 7. Figma prototypes and design traceability

- [Original Marvel Clash Figma board](https://www.figma.com/design/Ofvhw6kOEZxiq2Vz9ECJ15)
- [System context diagram](https://www.figma.com/design/Ofvhw6kOEZxiq2Vz9ECJ15?node-id=324-2)
- [Personas: Jordan and Alex](https://www.figma.com/design/Ofvhw6kOEZxiq2Vz9ECJ15?node-id=42-20)
- [Primary journey: Discover → Roster → Profile → Brawl → Result](https://www.figma.com/design/Ofvhw6kOEZxiq2Vz9ECJ15?node-id=42-66)
- [Earlier prototype walkthrough](https://youtu.be/8gb0xLyrx2o)

Figma shows the intended design evolution; the implemented site is authoritative for final feature claims. In particular, prototype-specific hidden admin entry points and extra roles do not exist as live login methods.

## 8. Tests, CI/CD and evaluation evidence

**Latest verified application revision:** `a0f7c24e19322a322ecc3f6eb485565c7db7bc5b` (December 1, 2026), including merged [PR #116](https://github.com/satya1130/CSC325-Capstone/pull/116) and [PR #117](https://github.com/satya1130/CSC325-Capstone/pull/117). Both main-branch workflows and their job/step results were checked on December 5:

| Evidence | Verified result |
| --- | --- |
| [Marvel Clash CI/CD run 46724784959](https://github.com/satya1130/CSC325-Capstone/actions/runs/46724784959) | Setup, dependencies, Django/API test job, AI Eval job and Render **deploy-trigger** job all succeeded; roster/music shuffle tests and soundtrack duration validation passed |
| [Django tests run 46724785017](https://github.com/satya1130/CSC325-Capstone/actions/runs/46724785017) | Django checks, MongoDB migrations, 49-character import, repeat import, frontend roster tests and Django tests succeeded |
| [CI workflow configuration](../.github/workflows/marvel-clash-cicd.yml) | Runs MongoDB 7 test service, Django tests, Node roster/music tests, soundtrack duration validation and 15-case mocked AI evaluation |
| [Golden evaluation inputs](../evals/golden_set.json) | 15 saved cases |
| [Evaluation runner](../evals/run_evals.py) | Offline quality/grounding/consistency checks; configured thresholds fail CI if violated |

**Reproduce tests locally** with MongoDB configured:

```bash
cd backend
python manage.py test --verbosity 2
python -m unittest characters.test_ai_summary characters.test_ai_recommendations characters.test_ai_questions -v
cd ..
python evals/run_evals.py
node --test frontend/roster/roster.test.cjs
node --test backend/characters/static/characters/roster-powers-dropdown.test.cjs
node --test backend/characters/static/characters/background-music.test.cjs
```

These commands are instructions, **not a claim that the entire suite was also executed manually for this document**. GitHub Actions success is valid CI evidence, but the deploy-trigger job succeeding only shows that the configured Render hook request succeeded; it does **not** prove every public interaction on Render was independently tested. Live OpenAI usage, signup, roster, Brawl, administration access, image loading and responsive layout should be shown in the final team demo or recorded as separate manual acceptance results. The AI tests evaluate mocked responses, not live provider accuracy.

## 9. Version control, meaningful commit history and teamwork

All source files, workflows, prompt versions, tests, data and documentation reside in GitHub. The project has a visible Git commit and reviewed PR history covering roster/search, MongoDB migration, OpenAI features, member accounts, Brawl and later UI improvements. Representative evidence:

- [PR #88 — MongoDB integration](https://github.com/satya1130/CSC325-Capstone/pull/88)
- [PRs #94–#101 — AI features and evaluation](https://github.com/satya1130/CSC325-Capstone/pulls?q=is%3Apr+is%3Amerged)
- [PR #103 — Deterministic Brawl](https://github.com/satya1130/CSC325-Capstone/pull/103)
- [PR #105 — Accounts, permissions, character selection](https://github.com/satya1130/CSC325-Capstone/pull/105)
- [PR #110 — Arcade presentation](https://github.com/satya1130/CSC325-Capstone/pull/110)
- [PR #114 — Username-only signup](https://github.com/satya1130/CSC325-Capstone/pull/114)
- [Commit history](https://github.com/satya1130/CSC325-Capstone/commits/main/) and [GitHub Projects Kanban](https://github.com/users/satya1130/projects/2/views/1)

| Team member | Main contributions and evidence |
| --- | --- |
| Kyle (`wilska1-stack`) | Character data, descriptions and images (team-reported); responsive layout [#62](https://github.com/satya1130/CSC325-Capstone/pull/62); [independent testing](https://github.com/satya1130/CSC325-Capstone/blob/main/docs/sanity-check-kyle.md) ([#81](https://github.com/satya1130/CSC325-Capstone/pull/81), 36 tests at that historical checkpoint); accounts, permissions and selection [#105](https://github.com/satya1130/CSC325-Capstone/pull/105). |
| Aryan (`AryanGrewal05`) | Character selection/details diagrams and midpoint/LLM presentation support (team-reported); API contract [#56](https://github.com/satya1130/CSC325-Capstone/pull/56); combined filtering and acceptance tests [#65](https://github.com/satya1130/CSC325-Capstone/pull/65); teammate reviews including [#88](https://github.com/satya1130/CSC325-Capstone/pull/88); original music controls and shared soundtrack work [#116](https://github.com/satya1130/CSC325-Capstone/pull/116). |
| Salih (`JustEmre12`) | Scrum coordination, sprint records, Figma design and usability (team-reported); project hub/templates [#55](https://github.com/satya1130/CSC325-Capstone/pull/55); Django admin, import tests and CI [#61](https://github.com/satya1130/CSC325-Capstone/pull/61); active scope organization [#93](https://github.com/satya1130/CSC325-Capstone/pull/93); shared soundtrack enhancements (team-reported) and responsive header [#117](https://github.com/satya1130/CSC325-Capstone/pull/117). |
| Satya (`satya1130`) | Django roster development, production fixes [#66](https://github.com/satya1130/CSC325-Capstone/pull/66), MongoDB integration [#88](https://github.com/satya1130/CSC325-Capstone/pull/88), OpenAI features and evaluation [#94](https://github.com/satya1130/CSC325-Capstone/pull/94), [#97](https://github.com/satya1130/CSC325-Capstone/pull/97), [#98](https://github.com/satya1130/CSC325-Capstone/pull/98), [#99](https://github.com/satya1130/CSC325-Capstone/pull/99), [#100](https://github.com/satya1130/CSC325-Capstone/pull/100), [#101](https://github.com/satya1130/CSC325-Capstone/pull/101), deterministic combat [#103](https://github.com/satya1130/CSC325-Capstone/pull/103), arcade UI [#110](https://github.com/satya1130/CSC325-Capstone/pull/110), username-only signup [#114](https://github.com/satya1130/CSC325-Capstone/pull/114), and final submission documentation. |

This summary combines team-reported contributions with linked repository evidence. Shared work is not attributed exclusively to one person; individual peer evaluations remain separate.

## 10. Submission and final manual verification checklist

- [x] Complete Python/Django source and meaningful commit/PR history on GitHub
- [x] README and final guide cover setup, requirements, specifications, architecture, UML, database, Figma and test evidence
- [x] December 1 main-branch CI/CD and Django tests verified successful
- [x] Final team presentation URL supplied and documented
- [x] Team contribution summary and soundtrack/header release notes documented
- [ ] Review and merge this documentation update; verify checks on the resulting main revision
- [ ] Verify the final video opens without special permissions, runs approximately 10 minutes, and has clear audio and screen recording
- [ ] Verify Figma access and rendered documentation/diagram links
- [ ] Verify hosted roster, filters, images, profiles, signup/login/logout, AI responses/fallbacks, Brawl result, responsive header and music playback
- [ ] Confirm soundtrack reuse rights and attribution
- [ ] Confirm team contribution descriptions and review the course rubric
- [ ] Group Manager checks Brightspace deadline and submits one complete package containing repository and final video links (latest submission is graded)
- [ ] Each student independently submits their peer evaluation

**Submission repository URL:** https://github.com/satya1130/CSC325-Capstone

**Final presentation video:** https://youtu.be/U4QvSnV-7hU

*Disclaimer: Marvel Clash is an unofficial educational fan project; in-game simulations are fictional and are not claims about Marvel canon.*
