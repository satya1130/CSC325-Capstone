# ⚔️ FINAL PRESENTATION EXPO — Marvel Clash | CSC 325 Week 14

> **Presentation day: December 11, 2026 · 10-minute maximum · 9:30 target · 0:30 buffer**
>
> This is the **single shared-laptop live-expo guide** for Kyle, Aryan, Salih and Satya. Use the tabs and handoffs exactly as ordered. Do not play recorded videos during the live expo.
>
> **Verification (December 10):** GitHub PRs, linked source files, Issue #6, Kyle's testing report, cited CI runs, and the code-correction commit were verified in the repository. **Render live behavior, the private GitHub Projects board, Figma access, MongoDB collection access, and YouTube playback could not be independently verified** and must be opened on the presentation laptop before class.

## 🚀 Quick-launch links — open these first

| Resource | Direct link |
| --- | --- |
| Live application | [Marvel Clash](https://csc325-capstone.onrender.com/) · [Brawl Arena](https://csc325-capstone.onrender.com/brawl/) |
| Code / docs | [GitHub repository](https://github.com/satya1130/CSC325-Capstone) · [README](https://github.com/satya1130/CSC325-Capstone/blob/main/README.md) |
| Kanban | [Sprint 3 board](https://github.com/users/satya1130/projects/2/views/1) · [GitHub Issues](https://github.com/satya1130/CSC325-Capstone/issues) |
| Design | [Figma](https://www.figma.com/design/Ofvhw6kOEZxiq2Vz9ECJ15) |
| Database | [MongoDB Atlas](https://cloud.mongodb.com/) — login portal, open your private cluster/collection manually |
| Latest verified CI | [CI/CD run — Dec 5](https://github.com/satya1130/CSC325-Capstone/actions/runs/47534967698) · [Django test run — Dec 5](https://github.com/satya1130/CSC325-Capstone/actions/runs/47534967644) |
| In this document | [Speakers](#table-of-contents) · [20-tab master list](#master-presentation-tab-list) · [All Scrum videos](#scrum-and-presentation-video-archive) · [Laptop checklist](#shared-laptop-preparation-checklist) |

**Laptop operator:** Open all 20 tabs from the master list. Repeated site tabs are intentional. Sign in privately before projecting the screen; never reveal passwords, connection strings, tokens, or private user information.

---
## Team Members

- Kyle
- Aryan
- Salih
- Satya

## Presentation Plan

- Total presentation limit: 10 minutes.
- Target presentation length: 9 minutes and 30 seconds.
- Emergency buffer: 30 seconds.
- All four members will present using one shared laptop.
- All presentation links must be opened and loaded beforehand.
- One designated team member will control the laptop and switch between tabs.
- We will demonstrate our live application, GitHub repository, Kanban board, Figma prototype, MongoDB database and GitHub Actions.
- No PowerPoint or recorded video playback.
- Do not demonstrate login, registration or other standard account functionality.
- Scrum recordings and previous presentations will be available as supporting evidence.

## Presentation Schedule

| Speaker | Start | Finish | Duration |
|---|---|---|---|
| Kyle | 0:00 | 1:45 | 1 min 45 sec |
| Aryan | 1:45 | 3:30 | 1 min 45 sec |
| Salih | 3:30 | 5:30 | 2 min |
| Satya | 5:30 | 9:00 | 3 min 30 sec |
| Kyle's Conclusion | 9:00 | 9:30 | 30 sec |
| Emergency Buffer | 9:30 | 10:00 | 30 sec |

## Table of Contents

- [Kyle](#1-kyle)
- [Aryan](#2-aryan)
- [Salih](#3-salih)
- [Satya](#4-satya)
- [Kyle's Conclusion](#5-kyles-conclusion)
- [Master Presentation Tab List](#master-presentation-tab-list)
- [Scrum and Presentation Video Archive](#scrum-and-presentation-video-archive)
- [Professor's Requirement Checklist](#professors-requirement-checklist)
- [Shared Laptop Preparation Checklist](#shared-laptop-preparation-checklist)
- [Cloud-Based Backup Plan](#cloud-based-backup-plan)

---

# 1. Kyle

**Time: 0:00 to 1:45**

**Topics:** Opening pitch, target audience, project value, character data, responsive design and independent testing.

## Tab 1: Marvel Clash Live Website

**Link:** https://csc325-capstone.onrender.com/

**What to show:**

- Homepage
- Character roster
- Character images and information

**Script:**

Hi everyone. Today, our team will be presenting Marvel Clash.

As Marvel fans, we wanted to create a website where users could explore their favorite characters, learn about their abilities and simulate battles without having to visit multiple websites.

We brought these experiences together while also introducing artificial intelligence to make character discovery more interactive.

My main contributions included collecting character descriptions, powers, abilities and images, as well as editing images and expanding our character roster.

## Tab 2: PR #62, Responsive Website Design

**Link:** https://github.com/satya1130/CSC325-Capstone/pull/62/files

**What to show:**

- Responsive design code changes
- Website layout improvements
- GitHub pull request evidence

**Script:**

Through pull request 62, I improved the responsive layout of our website so users could access Marvel Clash across different screen sizes.

## Tab 3: Independent Testing Report

**Link:** https://github.com/satya1130/CSC325-Capstone/blob/main/docs/sanity-check-kyle.md

**What to show:**

- Independent testing documentation
- 36 passing Django tests (Kyle's independent November 7, 2026 check)
- Verification of 49 character images and descriptions

**Script:**

I also independently tested our application by cloning the repository and running it on my own computer.

During my November 7 independent testing session, all 36 Django tests passed, and I verified all 49 character images and descriptions. This is a dated local result, not the current total test count.

I also contributed member accounts and permissions through pull request 105.

I'll now hand it over to Aryan to explain our character discovery features.

### Additional GitHub Evidence

Only open these if the professor asks questions.

- Accounts and permissions: https://github.com/satya1130/CSC325-Capstone/pull/105
- Independent testing PR: https://github.com/satya1130/CSC325-Capstone/pull/81
- Kyle's merged pull requests: https://github.com/satya1130/CSC325-Capstone/pulls?q=is%3Apr+is%3Amerged+author%3Awilska1-stack

---

# 2. Aryan

**Time: 1:45 to 3:30**

**Topics:** API design, combined character filtering, acceptance testing, music controls and teammate code reviews.

## Tab 4: PR #56, Character API Contract

**Link:** https://github.com/satya1130/CSC325-Capstone/pull/56

**What to show:**

- Character API contract
- Request and response structure
- Pull request contributions

**Script:**

My contributions focused on character discovery, API design and automated testing.

I helped create our character selection and character details diagrams.

Through pull request 56, I developed our API contract, which established how the frontend requests character information and how the backend returns it.

This allowed different team members to work on their features using a consistent structure.

## Tab 5: PR #65, Combined Filtering and Acceptance Tests

**Link:** https://github.com/satya1130/CSC325-Capstone/pull/65/files

**What to show:**

- Combined filtering implementation
- Automated acceptance tests
- Actual code changes

**Script:**

Through pull request 65, I implemented combined character filtering and contributed automated acceptance tests.

These tests helped verify that combining different search options returned the expected results and that new changes did not break existing functionality.

## Tab 6: Marvel Clash Live Website

**Link:** https://csc325-capstone.onrender.com/

**What to show:**

- Search for a Marvel character
- Apply category and power filters
- Show the filtered results
- Adjust the background music volume

**Script:**

Here, users can search for characters by name and narrow their results using categories and powers.

I also implemented optional background music and volume controls through pull request 116, allowing users to customize their listening experience.

## Tab 7: PR #88, Teammate Code Review

**Link:** https://github.com/satya1130/CSC325-Capstone/pull/88

**What to show:**

- Aryan's approval review
- Evidence of teammate collaboration
- Pull request discussion and merge history

**Script:**

I also reviewed teammates' pull requests, including Satya's MongoDB integration.

Additionally, I contributed to our midpoint presentation and helped explain our AI features in our Sprint 3 demonstration video.

I'll now hand it over to Salih to explain our project management and design process.

### Additional GitHub Evidence

- Music implementation: https://github.com/satya1130/CSC325-Capstone/pull/116
- Aryan's merged pull requests: https://github.com/satya1130/CSC325-Capstone/pulls?q=is%3Apr+is%3Amerged+author%3AAryanGrewal05

### Additional Video Evidence

- Midpoint Presentation: https://youtu.be/whh8x_P9Brs

---

# 3. Salih

**Time: 3:30 to 5:30**

**Topics:** Scrum leadership, Scrum meeting recordings, Kanban, epics, user stories, feature branches, Figma prototyping, Django programming, documentation and soundtrack improvements.

## Tab 8: GitHub Kanban Board

**Link:** https://github.com/users/satya1130/projects/2/views/1

**Preflight:** Sign in and verify the real Projects board columns and cards before class. Issue labels and board Status fields are separate.

**What to show:**

- Project backlog
- Epics
- Sprint assignments
- Assigned team members
- Completed user stories
- Movement of tasks across the board

**Script:**

As Scrum Master, I organized our meetings, sprints and team responsibilities.

We divided our project into five epics, 15 active user stories and nine future scope stories.

Our Kanban board helped us track tasks from the backlog through development, review and completion.

## Tab 9: Scrum Meeting Recordings and Project Documentation

> **Video shortcut:** [Jump to the Scrum and Presentation Video Archive](#scrum-and-presentation-video-archive) on this page. Display the recordings as evidence but do not play them.

**Project README:** https://github.com/satya1130/CSC325-Capstone/blob/main/README.md

**Final project documentation:** https://github.com/satya1130/CSC325-Capstone/blob/main/docs/FINAL_CAPSTONE_SUBMISSION.md

**All Scrum and project videos:** [Jump to the archive below](#scrum-and-presentation-video-archive)

**Project Hub and templates:** https://github.com/satya1130/CSC325-Capstone/pull/55

**Scrum Meeting Recordings:**

- [Scrum Meeting #1](https://youtu.be/vQpMNqUXriE)
- [Scrum Meeting #2](https://youtu.be/4vvp7mz6qYM)
- [Scrum Meeting #5](https://youtu.be/9Gbdik1vSKA)
- [Scrum Meeting #8](https://youtu.be/EOMNcpdcaQ4)
- [Scrum Meeting #10](https://youtu.be/jbD212_5zsE)
- [Scrum Meeting #12](https://youtu.be/MgadVx1ejcg)

**Additional Project Videos:**

- [Figma Design Showcase](https://youtu.be/8gb0xLyrx2o)
- [Midpoint Presentation](https://youtu.be/whh8x_P9Brs)
- [Marvel Clash Final Presentation](https://youtu.be/U4QvSnV-7hU)

**What to show:**

- Scrum meeting documentation and recording links
- Evidence of meetings held throughout the semester
- Early, middle and final stages of project development
- README and project organization

**Important:** Display the list of videos as evidence. Do not play the recordings during the live presentation.

**Script:**

I also helped organize, record, edit and document our Scrum meetings throughout the semester.

These recordings document our progress, completed tasks, challenges and upcoming sprint goals, from Scrum Meeting 1 through Scrum Meeting 12.

We also documented our Figma showcase, midpoint presentation and final project demonstration.

## Tab 10: Character Filtering User Story and Feature Branch

**User Story:** https://github.com/satya1130/CSC325-Capstone/issues/6

**Related Pull Request:** https://github.com/satya1130/CSC325-Capstone/pull/65

**What to show:**

- User story
- Acceptance criteria
- Assigned team member
- Relationship between the story and its implementation
- Feature branch and pull request evidence

**Script:**

Each user story included acceptance criteria so everyone understood what needed to be completed.

We connected our tasks to feature branches and pull requests, using teammate reviews and automated checks to verify changes before merging.

## Tab 11: Marvel Clash Figma Prototype

**Link:** https://www.figma.com/design/Ofvhw6kOEZxiq2Vz9ECJ15

**Figma Design Showcase Video:** https://youtu.be/8gb0xLyrx2o

**What to show:**

- Original homepage and navigation
- Character pages
- User personas
- Original Brawl design
- Differences between the prototype and final application

**Script:**

I also contributed to our Figma prototype, including character pages, navigation, user personas and Brawl screens.

Our prototype helped us plan the user experience before development.

For example, our original Brawl design evolved into an animated arcade experience to make battles more interactive.

## Tab 12: PR #61, Django Admin and Testing

**Link:** https://github.com/satya1130/CSC325-Capstone/pull/61/files

**What to show:**

- Django admin integration
- Character import tests
- Automated testing improvements
- Actual programming contributions

**Script:**

On the programming side, I contributed Django admin integration, character import tests and automated testing improvements through pull request 61.

I also maintained our README and project documentation.

## Tab 13: Marvel Clash Live Website

**Link:** https://csc325-capstone.onrender.com/

**Header Redesign PR:** https://github.com/satya1130/CSC325-Capstone/pull/117

**What to show:**

- Redesigned header
- Next Song button
- Now Playing information
- Music controls

**Script:**

I also helped expand our soundtrack into a randomized playlist of 10 songs, including Next Song and Now Playing controls.

Through pull request 117, I improved the header layout to better organize the navigation and music controls.

I'll now hand it over to Satya to explain our database, artificial intelligence and Fighter Arena.

### Additional GitHub Evidence

- Project Hub and templates: https://github.com/satya1130/CSC325-Capstone/pull/55
- Django admin and automated testing: https://github.com/satya1130/CSC325-Capstone/pull/61
- Repository and documentation reorganization: https://github.com/satya1130/CSC325-Capstone/pull/93
- Header redesign: https://github.com/satya1130/CSC325-Capstone/pull/117
- Project README: https://github.com/satya1130/CSC325-Capstone/blob/main/README.md
- Salih's merged pull requests: https://github.com/satya1130/CSC325-Capstone/pulls?q=is%3Apr+is%3Amerged+author%3AJustEmre12

### Salih's Scrum and Documentation Contributions

- Organized Scrum meetings.
- Helped coordinate sprint planning.
- Tracked team responsibilities and deadlines.
- Maintained the GitHub Kanban board.
- Organized epics, user stories and acceptance criteria.
- Helped record, edit and document Scrum meetings.
- Contributed to the Figma prototype.
- Maintained project documentation and README files.
- Contributed Django admin functionality.
- Contributed character import tests and automated testing improvements.
- Collaborated on music functionality.
- Improved the website header and responsive layout.

---

# 4. Satya

**Time: 5:30 to 9:00**

**Topics:** Full stack development, MongoDB Atlas, Django, system architecture, OpenAI integration, AI safeguards, golden evaluations, Fighter Arena, CI/CD and AI assisted development.

## Tab 14: MongoDB Atlas

**Link:** https://cloud.mongodb.com/ (login portal; navigate privately to the correct project, cluster and character collection)

**Related Pull Request:** https://github.com/satya1130/CSC325-Capstone/pull/88

**What to show:**

- Actual Marvel Clash database
- Character collection
- One expanded character document
- Character fields and stored information

**Preparation:** Log into MongoDB Atlas before the presentation and navigate directly to the character collection. Do not display passwords, database connection strings, API keys or private user information.

**Script:**

My contributions focused on full stack development, database integration, artificial intelligence, automated testing and our Fighter Arena.

Through pull request 88, I migrated our application from SQLite to MongoDB Atlas so we could have persistent cloud storage.

Here is our actual database. Each character contains a unique ID, name, description, powers, category and image reference.

## Tab 15: Django Character Model

**Link:** https://github.com/satya1130/CSC325-Capstone/blob/main/backend/characters/models.py

**Live API Example:** https://csc325-capstone.onrender.com/api/characters/?q=Spider-Man

**What to show:**

- Python Django Character model
- Character fields
- Connection between the frontend, backend and database

**Script:**

Our backend uses Python and Django to connect our frontend with MongoDB.

This model defines our character information. Django retrieves that information through our API and returns it in JSON format.

This allows us to manage character information without manually updating individual website pages.

## Tab 16: Marvel Clash AI Features

**Link:** https://csc325-capstone.onrender.com/

**What to show:**

- Open Spider-Man's character profile.
- Generate an AI character summary.
- Show AI recommendations.
- Ask a character specific question.

**Example Question:**

What are Spider-Man's main abilities?

**Script:**

I integrated OpenAI into our Django application and implemented three AI features: character summaries, recommendations and character specific questions.

Our backend provides existing character information to OpenAI through structured prompts to reduce unsupported responses.

I also implemented fallback responses so our application can continue providing information if the AI service fails or times out.

To test these features, I created automated tests and 15 golden evaluation cases that check expected behavior using controlled responses.

### Related GitHub Evidence

- AI integration: https://github.com/satya1130/CSC325-Capstone/pull/94
- Additional AI development: https://github.com/satya1130/CSC325-Capstone/pull/95
- AI features: https://github.com/satya1130/CSC325-Capstone/pull/97
- AI features: https://github.com/satya1130/CSC325-Capstone/pull/98
- AI features: https://github.com/satya1130/CSC325-Capstone/pull/99
- Golden evaluation cases: https://github.com/satya1130/CSC325-Capstone/pull/100/files
- AI model validation: https://github.com/satya1130/CSC325-Capstone/pull/101/files

## Tab 17: Live Fighter Arena

**Link:** https://csc325-capstone.onrender.com/brawl/

**What to show:**

- Select Iron Man.
- Select Captain America.
- Start the battle.
- Show animated attacks.
- Show health bars.
- Show the winner announcement.

**Preparation:** Have the fighters selected if possible. Speak while the battle animation runs instead of silently waiting.

**Script:**

Another major contribution was developing our Fighter Arena.

Users can select two Marvel characters and watch them compete in a simulated battle.

Our Python backend calculates the results, while the frontend displays animated attacks, health bars and the winner.

Through pull request 110, I upgraded our original Brawl feature into this 2D arcade experience.

### Related Pull Requests

- Battle engine: https://github.com/satya1130/CSC325-Capstone/pull/103
- Arcade Fighter Arena: https://github.com/satya1130/CSC325-Capstone/pull/110

## Tab 18: Python Battle Engine

**Link:** https://github.com/satya1130/CSC325-Capstone/blob/main/backend/characters/brawl.py

**What to show:**

- Starting health
- Damage calculations
- Combat rules
- Winner determination

**Script:**

Here is the actual Python code behind our battle engine.

Both fighters start with 100 health points. The backend calculates damage, updates their health and determines the winner using our own combat rules rather than artificial intelligence.

Separating the combat calculations from the animations made the system easier to test and maintain.

## Tab 19: GitHub Actions CI/CD Pipeline

> **Presenter note:** These links point to verified successful December 5 runs. Check [Actions](https://github.com/satya1130/CSC325-Capstone/actions) for newer runs on presentation day.

**Link:** https://github.com/satya1130/CSC325-Capstone/actions/runs/47534967698

**Additional Django Testing Workflow:** https://github.com/satya1130/CSC325-Capstone/actions/runs/47534967644

**AI Model Validation PR:** https://github.com/satya1130/CSC325-Capstone/pull/101/files

**What to show:**

- Successful workflow stages
- Automated testing
- AI golden evaluations
- Deployment workflow
- Model validation as an example of enforcing the Definition of Done

**Script:**

Here is our GitHub Actions pipeline. It installs dependencies, runs automated tests, evaluates our AI features and triggers deployment to Render.

One example of enforcing our Definition of Done was implementing checks that detect unapproved AI model changes.

This prevents those changes from passing our evaluation process without meeting our established requirements.

## Tab 20: Actual AI Assisted Code Correction

**Link:** https://github.com/satya1130/CSC325-Capstone/commit/30b1dd24b4767748b97fb810fdf388ef3efc00bf

**Related Pull Request:** https://github.com/satya1130/CSC325-Capstone/pull/66

**What to show:**

- Actual GitHub commit
- Static file storage configuration
- WhiteNoise configuration correction
- How the configuration was adjusted for testing and production

**Script:**

During development, I used ChatGPT to assist with coding.

One correction involved static file storage causing problems during automated testing. I adjusted the configuration to use manifest storage only in production, allowing our CI tests to pass.

This taught me why AI generated code still needs human review and testing.

I'll now hand it back to Kyle for our conclusion.

### Additional GitHub Evidence

- MongoDB integration: https://github.com/satya1130/CSC325-Capstone/pull/88
- Database persistence: https://github.com/satya1130/CSC325-Capstone/pull/96
- Account improvements: https://github.com/satya1130/CSC325-Capstone/pull/114
- Final documentation: https://github.com/satya1130/CSC325-Capstone/pull/115
- Final submission updates: https://github.com/satya1130/CSC325-Capstone/pull/118
- Satya's merged pull requests: https://github.com/satya1130/CSC325-Capstone/pulls?q=is%3Apr+is%3Amerged+author%3Asatya1130

---

# 5. Kyle's Conclusion

**Time: 9:00 to 9:30**

## Return to Tab 1: Marvel Clash Homepage

**Link:** https://csc325-capstone.onrender.com/

**What to show:**

- Return to the homepage.
- Face the audience.
- Finish confidently.

**Script:**

Overall, Marvel Clash started as an idea and developed into a working application with character discovery, artificial intelligence and interactive battles.

Throughout this semester, we learned how to collaborate, review code, solve technical problems and develop an application as a team.

In the future, we would like to expand our character roster and introduce more advanced battle mechanics.

Thank you for listening. We'd be happy to answer any questions.

---

# Master Presentation Tab List

Open these 20 tabs in this exact order on the shared presentation laptop.

Repeated website tabs are intentional so each team member can have their demonstration prepared independently.

For Tab 9, display the [Scrum video archive in this document](#scrum-and-presentation-video-archive). Do not open nine separate YouTube tabs.

| Tab | Speaker | Page | Link |
|---|---|---|---|
| 1 | Kyle | Marvel Clash Website | [Open](https://csc325-capstone.onrender.com/) |
| 2 | Kyle | Responsive Design PR #62 | [Open](https://github.com/satya1130/CSC325-Capstone/pull/62/files) |
| 3 | Kyle | Independent Testing Report | [Open](https://github.com/satya1130/CSC325-Capstone/blob/main/docs/sanity-check-kyle.md) |
| 4 | Aryan | API Contract PR #56 | [Open](https://github.com/satya1130/CSC325-Capstone/pull/56) |
| 5 | Aryan | Combined Filtering PR #65 | [Open](https://github.com/satya1130/CSC325-Capstone/pull/65/files) |
| 6 | Aryan | Live Search and Filtering | [Open](https://csc325-capstone.onrender.com/) |
| 7 | Aryan | Code Review PR #88 | [Open](https://github.com/satya1130/CSC325-Capstone/pull/88) |
| 8 | Salih | GitHub Kanban Board | [Open](https://github.com/users/satya1130/projects/2/views/1) |
| 9 | Salih | Scrum Recording Archive | [Open Video Archive](#scrum-and-presentation-video-archive) |
| 10 | Salih | User Story Issue #6 | [Open](https://github.com/satya1130/CSC325-Capstone/issues/6) |
| 11 | Salih | Figma Prototype | [Open](https://www.figma.com/design/Ofvhw6kOEZxiq2Vz9ECJ15) |
| 12 | Salih | Django Admin and Testing PR #61 | [Open](https://github.com/satya1130/CSC325-Capstone/pull/61/files) |
| 13 | Salih | Header and Music Controls | [Open](https://csc325-capstone.onrender.com/) |
| 14 | Satya | MongoDB Atlas | [Open](https://cloud.mongodb.com/) |
| 15 | Satya | Django Character Model | [Open](https://github.com/satya1130/CSC325-Capstone/blob/main/backend/characters/models.py) |
| 16 | Satya | Live AI Features | [Open](https://csc325-capstone.onrender.com/) |
| 17 | Satya | Live Fighter Arena | [Open](https://csc325-capstone.onrender.com/brawl/) |
| 18 | Satya | Python Battle Engine | [Open](https://github.com/satya1130/CSC325-Capstone/blob/main/backend/characters/brawl.py) |
| 19 | Satya | GitHub Actions Pipeline | [Open](https://github.com/satya1130/CSC325-Capstone/actions/runs/47534967698) |
| 20 | Satya | AI Assisted Code Correction | [Open](https://github.com/satya1130/CSC325-Capstone/commit/30b1dd24b4767748b97fb810fdf388ef3efc00bf) |
| Return to 1 | Kyle | Closing | [Open](https://csc325-capstone.onrender.com/) |

## Chrome Tab Groups

| Group | Tabs | Number of Tabs |
|---|---|---|
| Kyle | 1 to 3 | 3 |
| Aryan | 4 to 7 | 4 |
| Salih | 8 to 13 | 6 |
| Satya | 14 to 20 | 7 |
| Total | 1 to 20 | 20 |

---

# Scrum and Presentation Video Archive

These recordings provide supporting evidence of our Scrum process, team collaboration, prototyping and project development throughout the semester.

## Scrum Meeting Recordings

| Recording | YouTube Link |
|---|---|
| Scrum Meeting #1 | [Watch Recording](https://youtu.be/vQpMNqUXriE) |
| Scrum Meeting #2 | [Watch Recording](https://youtu.be/4vvp7mz6qYM) |
| Scrum Meeting #5 | [Watch Recording](https://youtu.be/9Gbdik1vSKA) |
| Scrum Meeting #8 | [Watch Recording](https://youtu.be/EOMNcpdcaQ4) |
| Scrum Meeting #10 | [Watch Recording](https://youtu.be/jbD212_5zsE) |
| Scrum Meeting #12 | [Watch Recording](https://youtu.be/MgadVx1ejcg) |

## Project Showcase and Presentation Recordings

| Recording | YouTube Link |
|---|---|
| Figma Design Showcase | [Watch Recording](https://youtu.be/8gb0xLyrx2o) |
| Midpoint Presentation | [Watch Recording](https://youtu.be/whh8x_P9Brs) |
| Marvel Clash Final Presentation | [Watch Recording](https://youtu.be/U4QvSnV-7hU) |

## Purpose of the Video Archive

The Scrum recordings provide a record of our team's communication and development progress throughout the semester.

They are intended to demonstrate our project management process, sprint discussions, task assignments, collaboration and progress toward completing the final application.

The Figma Design Showcase, Midpoint Presentation and Final Presentation provide additional evidence of how Marvel Clash evolved from its original design into a working application.

These videos are supporting documentation. Our Week 14 presentation will focus on live demonstrations and individual technical contributions rather than recorded video playback.

---

## Link and technical verification notes (not a speaking section)

- The referenced GitHub pull requests, code-correction commit, Issue #6 (US-03), Django Character model, Brawl engine, README, final submission guide, and Kyle's sanity-check report exist in this repository.
- **Kyle's 36 passing tests** occurred during his November 7 independent testing session; it is historical evidence, not the current suite count.
- **Brawl** uses a Python deterministic combat engine; each fighter starts with 100 health. The winner is calculated from game rules, not generated by OpenAI.
- **AI evaluation** covers 15 controlled offline golden cases and does not independently prove live provider responses.
- **Manual browser checks required:** the Render roster/AI/Brawl features, private Kanban view, Figma prototype, MongoDB collection, and all nine YouTube videos. URLs are retained from the team-supplied script and repository references, but access/playback could not be independently tested here.
- **Authorship:** Aryan introduced background audio in PR #116; Salih extended shuffle, track controls and tests within that PR, then authored header-layout PR #117. Other contributions should be attributed to their actual authors.
- If a demo is slow, move to the next prepared tab. Keep the 9:30 target and 30-second buffer.

---
# Professor's Requirement Checklist

| Requirement | Speaker | Evidence |
|---|---|---|
| Opening pitch | Kyle | Live homepage |
| Problem and target audience | Kyle | Opening explanation |
| Product value | Kyle | Character discovery and battles |
| Individual technical contributions | Everyone | GitHub pull requests |
| Real data and live application | Everyone | Deployed website |
| Responsive design | Kyle | PR #62 |
| Independent testing | Kyle | Testing report |
| Key APIs | Aryan | PR #56 |
| Combined filtering | Aryan | PR #65 and live website |
| Acceptance testing | Aryan | PR #65 |
| Teammate code reviews | Aryan | PR #88 |
| Kanban and backlog | Salih | GitHub Projects |
| Sprint management | Salih | GitHub Projects |
| Scrum meetings | Salih | Six Scrum meeting recordings |
| Team collaboration | Salih | Scrum recordings and Kanban board |
| Project documentation | Salih | README and Project Hub |
| Epics and user stories | Salih | Kanban board and GitHub issue |
| Feature branches and pull requests | Salih and Aryan | GitHub issue and PR |
| Figma prototyping | Salih | Figma prototype and showcase video |
| Design evolution | Salih | Figma and final website |
| Django programming | Salih and Satya | GitHub code |
| Architecture and data model | Satya | MongoDB Atlas and Django |
| AI integration | Satya | Live AI features |
| AI safeguards and fallbacks | Satya | AI implementation |
| AI evaluation | Satya | 15 golden evaluation cases |
| GitHub Actions CI/CD | Satya | Successful Actions run |
| Definition of Done | Satya | AI model validation |
| AI generated code correction | Satya | Actual GitHub commit |
| Core feature demonstration | Satya | Fighter Arena |
| Lessons learned | Kyle | Closing |
| Future improvements | Kyle | Closing |
| Professional delivery | Everyone | Live presentation |
| Cloud-based backup | Everyone | GitHub, Render and Figma |

---

# Shared Laptop Preparation Checklist

## General Setup

- [ ] Choose the person responsible for controlling the laptop.
- [ ] Open the presentation script on GitHub.
- [ ] Open all 20 presentation tabs.
- [ ] Organize tabs into four groups named Kyle, Aryan, Salih and Satya.
- [ ] Log into GitHub.
- [ ] Log into Figma.
- [ ] Log into MongoDB Atlas.
- [ ] Log into Marvel Clash if required.
- [ ] Connect the laptop charger.
- [ ] Disable desktop notifications.
- [ ] Close unrelated applications.

## GitHub and Documentation

- [ ] Locate the relevant code sections in every GitHub pull request.
- [ ] Locate Aryan's approval review in PR #88.
- [ ] Locate the appropriate Kanban board view.
- [ ] Confirm the user story and feature branch relationship.
- [ ] Confirm all Scrum video links are accessible.
- [ ] Open the Scrum video archive.
- [ ] Prepare the Figma screens.
- [ ] Open the GitHub Actions workflow.
- [ ] Locate the actual AI assisted code correction.

## Live Application

- [ ] Confirm the Render website is running.
- [ ] Open MongoDB's character collection.
- [ ] Test combined character filtering.
- [ ] Test background music and volume.
- [ ] Test Next Song and Now Playing.
- [ ] Test AI summaries.
- [ ] Test AI recommendations.
- [ ] Test AI character questions.
- [ ] Test Fighter Arena.
- [ ] Prepare selected fighters.

## Classroom Preparation

- [ ] Test the classroom internet connection.
- [ ] Test the classroom display and adapter.
- [ ] Rehearse the full presentation twice with a timer.
- [ ] Confirm the backup plan works from another laptop.
- [ ] Submit the presentation links to Brightspace.
- [ ] Arrive early.
- [ ] Dress professionally.
- [ ] Be ready before the assigned presentation slot.

---

# Cloud-Based Backup Plan

If the main laptop fails, another team member can open the GitHub repository and access this presentation document from their laptop or the classroom computer.

The application is deployed on Render, the repository and project management board are hosted on GitHub, the design is hosted on Figma, the database is hosted on MongoDB Atlas, and our Scrum recordings and project presentations are available on YouTube.

All team members should confirm they have the appropriate access before class.

## Essential Project Links

**Main GitHub Repository:**

https://github.com/satya1130/CSC325-Capstone

**Live Application:**

https://csc325-capstone.onrender.com/

**Fighter Arena:**

https://csc325-capstone.onrender.com/brawl/

**Kanban Board:**

https://github.com/users/satya1130/projects/2/views/1

**Figma Prototype:**

https://www.figma.com/design/Ofvhw6kOEZxiq2Vz9ECJ15

**MongoDB Atlas:**

https://cloud.mongodb.com/

**GitHub Actions:**

https://github.com/satya1130/CSC325-Capstone/actions

**Project README:**

https://github.com/satya1130/CSC325-Capstone/blob/main/README.md

**Final Capstone Documentation:**

https://github.com/satya1130/CSC325-Capstone/blob/main/docs/FINAL_CAPSTONE_SUBMISSION.md

**Figma Design Showcase:**

https://youtu.be/8gb0xLyrx2o

**Midpoint Presentation:**

https://youtu.be/whh8x_P9Brs

**Final Recorded Demonstration:**

https://youtu.be/U4QvSnV-7hU

Screenshots and recorded demonstrations are backup materials, not replacements for the planned live demonstration.

---

# Presentation Rules

1. Stay within the strict 10-minute time limit.
2. Each person presents their own technical contributions.
3. Explain why technical decisions were made.
4. Show actual code, pull requests, tests and live features.
5. Do not spend time demonstrating login or registration.
6. Do not open unrelated pages.
7. Do not wait silently for AI responses or battle animations.
8. Do not play Scrum recordings during the presentation.
9. Speak clearly and face the audience.
10. Use this document as a reference rather than reading continuously from the screen.
11. Only open additional evidence if the professor asks a question.
12. If a demonstration fails, explain the feature briefly and move on.
13. Finish the presentation confidently.

# Final Verification Before Class

The presentation timings are targets and must be confirmed through timed rehearsals.

Verify every link, repository file path, project board address, Figma address, YouTube recording and live feature before presenting.

Confirm that Issue #6 corresponds to the filtering implementation being presented.

The linked December 5 GitHub Actions runs were verified as successful; check for newer runs immediately before presenting. CI and a Render deploy trigger do not prove live browser behavior.

Satya should confirm that the AI assisted static file storage correction accurately reflects his development experience. The GitHub commit documents the correction, but does not preserve the original AI prompt.

Salih should confirm that the descriptions of his Scrum recording, editing and documentation contributions accurately reflect his responsibilities.

Keep the presentation focused on verified contributions and avoid claiming work that another team member completed.

**Target finish: 9 minutes and 30 seconds.**

**Absolute time limit: 10 minutes.**
