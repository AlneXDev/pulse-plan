# Pulse Plan — NEET Study Planner — AI Handoff

Read this before changing code. It contains the product rules, architecture, live infrastructure, and verification habits established so far.

## 1. What this is

A static, dependency-free (except Firebase compat SDK) NEET study planner with 80 chapters across Physics / Chemistry / Biology, automatic daily routing, shared aspirant accounts, shared notes, progress tracking, focus timer, themes, and backups.

Files:
- `index.html` — views (dashboard, plan, syllabus, progress, aspirants, notes), dialogs, sidebar, settings.
- `app.js` — syllabus data, state, Firebase sync, scheduling, rendering, event handlers.
- `styles.css` — layout, dark mode, responsive rules, settings dialog styling.
- `FIREBASE_SETUP.md` — **outdated** (describes an older local-only setup); this handoff is authoritative.
- `HANDOFF.md` — this file.

Live site: `https://alnexdev.github.io/pulse-plan/`
Repo: `https://github.com/AlneXDev/pulse-plan` (branch `main`, GitHub Pages auto-builds on push)

## 2. Non-negotiable product rules (from the user)

1. **Never delete the user's notes or completed progress.** Do not make users re-mark completed work. All verification must use simulations that restore state; only temporary test notes may be deleted, and only by their own ID.
2. **Fixed daily plan — exactly two situations:**
   - Fresh tasks are assigned for today; when all are completed, show **"Target complete. Protect the momentum."** and add nothing else.
   - Unfinished tasks carry over to the next day. While carryover is pending, do **not** assign fresh tasks. Once carryover is cleared, assign actual today's route. Once that is completed, stop and show the same "Target complete" headline. Never keep generating more tasks after completion.
3. **Chapter sequence:** `topic 1 → topic 2 → ... → topic N → that chapter's PYQs → next chapter`. A chapter's PYQ block must never appear until every topic of that chapter is actually checked complete, and no later chapter may be assigned before that chapter is finished.
4. **Subject rotation (mental breaks):** consecutive chapters must alternate subjects where available — Physics → Chemistry → Biology → Physics, or Physics → Biology → Chemistry. Never two chapters of the same subject back-to-back in the todo list if another unfinished subject exists.
5. **3-day rollover panel ("Stay ahead of the next rollover."):** badges read `NOW`, `TOMORROW`, `UP NEXT`. `NOW` must exactly match today's assigned tasks. `TOMORROW` and `UP NEXT` project the sequential route from that point, respecting daily capacity, including unlocked PYQs and chapter transitions.
6. **Settings are per aspirant:** workload level (`automatic`, `light` = 3h/day, `steady` = 5h/day, `intensive` = 7h/day, `custom` = 1–16h/day), rest days, primary focus. The monthly chapter target recalculates from daily capacity, remaining syllabus, and exam date. Saving settings rebuilds fresh tasks from the checklist but **preserves completed blocks and carryover**. The settings dialog is a popup, completely hidden (`display:none`) when closed; the X closes it without jumping scroll.
7. **Notes are shared live:** any note saved in one account/device should appear almost instantly in other accounts/devices without reloading (Firestore `onSnapshot`).
8. **Scroll must stay put** when clicking controls or switching views; no automatic jump to top or bottom.

## 3. Architecture / key code

- **Data:** `chapters` (80 entries, `id`, `subject`, `class`, `title`, `topics`), `roughHoursBySubject` assigned via `chapter.hours`, `syllabusVersion = 'chapters-v2'`, `defaultExamDate = '2027-05-02'`.
- **State:** `profiles`, `activeProfileId`, `tasks`, `chapterState`, `planSettings`, `notes`, `scheduleStartedAt`, `examDate`.
  - `chapterState[chapterId] = { complete, completedAt, pyqs, topics: { index: bool } }`.
  - `tasks` entries: `{ id, title, subject, duration, date, done, system, locked?, chapterId?, taskKind? ('topic'|'pyq'), topicIndex?, carried?, originalDate?, sv? }`.
- **Persistence:** `loadProfile()`, `persistProfiles()` (localStorage + debounced `flushCloudSave`), `flushCloudSave()` uses a Firestore transaction with `rev` and `mergeProfiles()` (dedupes by task id and `systemTaskSignature` for system tasks; OR-merges checklist state so completed work is never un-checked by a merge).
- **Auth/Firebase:** `firebaseConfig` at top of `app.js` for project `pulse-plan0`. Firebase Auth email/password derived deterministically from name + secret (`authEmail`, `authPassword`, `secretHash`), persistence `LOCAL`. `initApp()` awaits `waitForAuth()`, starts `watchNotes()` immediately, loads cloud profiles from `aspirants`. `handleAuth()` / `unlockProfile()` re-run `renderNotes()` + `watchNotes()` after login.
- **Firestore collections:**
  - `aspirants/{uid}` — `{ name, secretHash, tasks, chapterState, settings, scheduleStartedAt, rev, updatedAt }`.
  - `notes/{noteId}` — `{ id, title, html, author, authorId, updatedAt }`. Shared globally; `pulseNotes` in localStorage is a global cache (not per-user).
- **Scheduling:**
  - `chapterTopicIndexes(chapter)` — unchecked topic indexes; `[]` when `complete`.
  - `buildDailyRoute(list, budget, seen, carrying)` — iterates chapters in order, skips fully checked ones, assigns topics of the current chapter and **breaks** (so its PYQ waits for actual completion); if all topics are done and `pyqs` is false, pushes that chapter's PYQ and continues to the next chapter while budget remains.
  - `orderedRemainingChapters()` — prioritizes chapters present in today's route, then rotates subjects based on the last chapter in today's route (`Physics → Chemistry → Biology`), then started chapters, then base subject order.
  - `ensureAutomaticSchedule(forceFreshRoute)` — carryover (`date < isoToday && !done` → `date = isoToday, carried = true`), archives legacy/stale generated tasks (`sv !== 5`), enforces PYQ removal only if topics remain, auto-completes tasks for complete chapters, and generates a fresh route only when `!hasFreshTodayRoute && !hasPendingCarryover` (or `forceFreshRoute && !hasPendingCarryover`). Uses `sv: 5` on generated tasks; bump only when intentionally invalidating a stale scheduler generation.
  - `refreshAutomaticRoute()` — if no pending carryover, removes only **undone** fresh tasks and calls `ensureAutomaticSchedule(true)`; always calls `persistProfiles()`. Preserves completed blocks.
  - `renderTodayTarget()` — headline "Target complete. Protect the momentum." whenever all today's system blocks are done.
  - `renderThreeDayRoute()` — clones `chapterState` and `tasks`, projects `NOW` (exact today tasks), then `TOMORROW` and `UP NEXT` block-by-block up to `dailyCapacityHours()`, restoring state in `finally`.
- **Notes:** `renderNotes()`, `openNote()`, `newNote()`, `saveNote()`, `deleteNote()`, `watchNotes()`. `watchNotes()` is uid-keyed (resubscribes on auth change) and uses `notesPendingShare` to retry failed local-to-cloud uploads without dropping notes from the UI. `deleteNote()` only removes locally after the cloud delete succeeds.
- **Settings UI:** radio group `name="workload"` with `automatic/light/steady/intensive/custom`; `#settingHours` enabled only for `custom`; `settingsFor()` normalizes stored settings; `dailyCapacityHours()` maps presets to 3/5/7h and custom to stored hours. `.settings-dialog:not([open]) { display: none; }` is essential because `.settings-dialog` sets `display:flex`.
- **Scroll:** `body { overflow-anchor: none; }`; view-switch handler captures `window.scrollY` and restores it in `requestAnimationFrame`. Do not reintroduce `window.scrollTo({top:0})` or page-height inflation.
- **Sanitization:** `sanitizeNoteHtml()` allowlists tags/styles for pasted HTML in notes.

## 4. Firestore rules needed

Test-style rules currently in use (all reads/writes allowed for `aspirants` and `notes`). The Firebase Auth login is derived from name+secret, so these rules work across devices, but they are **not secure** and secrets are only hashed (not server-verified). Do not use for sensitive data. Permanent rules must allow read/write on both `/aspirants/{id}` and `/notes/{id}`.

## 5. Last known state & verification (as of 21 Dec 2026)

- Latest deployed commit: `2b3ede8` (built and live).
- Browser was signed in as **Sangita Shill** (`JQkuI97Jxwbcg3OSFr24bDeA7ME3`), sync status `Synced ✓`, workload `automatic`.
- Existing shared note: **"Miss You Already"** (author Alne). Do not delete it.
- Verified: carryover → fresh route → "Target complete" with no extra tasks; PYQ only after final topic; subject alternation; refresh preserves completed work; settings dialog hidden/open/close and workload presets; notes hot-sync between two tabs within 250 ms; scroll stays put; no console errors.

## 6. How to work safely

1. `node --check app.js` and `git diff --check` before committing.
2. Push to `main`; GitHub Pages rebuilds automatically. Check with:
   `gh api repos/AlneXDev/pulse-plan/pages/builds/latest --jq '.status + " " + .commit'`
3. Test **read-only simulations** by cloning `tasks` / `chapterState`, stubbing `persistProfiles = () => {}`, and restoring in `finally` before calling `render()`. Never call `save()` or `flushCloudSave()` in a simulation.
4. To test shared notes live, create a temporary note via Firestore with a unique ID, verify the second tab's DOM updates without reload, then delete **only that temporary ID**.
5. User dislikes repeated bugs; verify each behavior on the live deployed build before reporting done.
