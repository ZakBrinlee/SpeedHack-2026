# Implementation Plan: Study Assistant

## Overview

Build a Matrix-themed study assistant POC using Next.js App Router, shadcn/ui, and Tailwind CSS. All data is in-memory mock data. Implementation proceeds incrementally: theme and data layer first, then the landing page with session form and timer, then the history and achievements page, and finally wiring navigation together.

## Tasks

- [x] 1. Apply Matrix theme and set up shared data layer
  - [x] 1.1 Override CSS custom properties in `app/globals.css` to apply the Matrix black and green color scheme
    - Replace the `:root` and `.dark` CSS variable blocks with Matrix-themed values (black backgrounds, green accents/text)
    - Ensure the `body` and `html` base styles use the new theme
    - _Requirements: 6.1, 6.2, 6.3, 6.4_

  - [x] 1.2 Create shared TypeScript interfaces in `lib/types.ts`
    - Define `SessionConfig`, `StudyHistoryEntry`, and `Achievement` interfaces as specified in the design
    - _Requirements: 8.1, 8.2, 8.3_

  - [x] 1.3 Create the mock data store in `lib/mock-data.ts`
    - Export `studyHistory` array with 6–8 pre-populated entries (subject, durationMinutes, date) sorted by date descending
    - Export `studyTips` array with 8–10 study tip strings
    - Export `achievements` array with at least 5 achievements (mix of earned and unearned)
    - _Requirements: 8.1, 8.2, 8.3, 8.4_

  - [x] 1.4 Install required shadcn/ui components
    - Install `input`, `card`, `badge`, `progress`, `label`, and `textarea` via the shadcn CLI
    - _Requirements: (supports all UI requirements)_

- [x] 2. Update navigation for Study Assistant
  - [x] 2.1 Update `components/nav.tsx` with Matrix styling and correct links
    - Change brand name from "SpeedHack" to "Study Assistant"
    - Update links to `["/", "Home"]` and `["/history", "History"]`
    - Remove the `/explore` link
    - Apply Matrix theme classes: green text, black background, green accent on active link
    - _Requirements: 7.1, 7.2, 6.3_

- [x] 3. Build the landing page with session form and study session view
  - [x] 3.1 Create `components/session-form.tsx`
    - Build a client component with fields for subject (text input), acceptable websites (textarea, one per line), and duration in minutes (number input)
    - Implement validation: subject non-empty, at least one website, duration > 0
    - Display inline error messages per field on invalid submission
    - Call `onStart(config)` prop with a `SessionConfig` object on valid submission
    - Style with Matrix theme (green borders, green focus rings, black backgrounds)
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6_

  - [x] 3.2 Create `components/timer.tsx`
    - Build a client component that counts down from `durationMinutes * 60` seconds using `useEffect` + `setInterval`
    - Display remaining time in `MM:SS` format
    - Show a progress bar (shadcn `Progress`) indicating time remaining
    - When remaining time ≤ 20% of original duration, display a pulsing green reminder banner and call `onReminderTriggered`
    - When remaining time reaches 0, call `onComplete` and clear the interval
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

  - [x] 3.3 Create `components/study-tip.tsx`
    - Build a component that renders a styled card with a lightbulb icon and the provided tip text
    - _Requirements: 3.1, 3.3_

  - [x] 3.4 Create `components/acceptable-websites.tsx`
    - Build a component that renders the list of acceptable website names in a styled card
    - _Requirements: 2.5_

  - [x] 3.5 Create `components/study-session-view.tsx`
    - Build a client component that composes `Timer`, `StudyTip`, and `AcceptableWebsites`
    - Display the subject name as a heading
    - Select a random study tip from the mock data store on mount
    - Include an "End Session" button that calls `onSessionEnd`
    - _Requirements: 2.1, 2.5, 3.1, 3.2, 3.3_

  - [x] 3.6 Create `components/landing-page-client.tsx` and update `app/page.tsx`
    - Build a client component that manages `sessionConfig` state (null = form visible, set = session active)
    - Render `SessionForm` when no session is active, `StudySessionView` when active
    - On session end or timer complete, reset state back to form
    - Display a "Session Complete!" notification when the timer finishes
    - Update `app/page.tsx` to render `LandingPageClient`
    - _Requirements: 1.1, 1.5, 2.4_

- [x] 4. Checkpoint
  - Ensure the app builds without errors (`pnpm build`). Verify the landing page renders the form, starts a session, shows the timer counting down, displays the study tip and acceptable websites, shows the 20% reminder, and returns to the form on completion. Ask the user if questions arise.

- [x] 5. Build the history and achievements page
  - [x] 5.1 Create `components/history-list.tsx`
    - Build a client component that reads `studyHistory` from the mock data store
    - Sort entries by date descending (most recent first)
    - Render each entry showing subject, formatted duration, and formatted date
    - Use shadcn `Card` for each entry or a styled table
    - _Requirements: 4.1, 4.2, 4.3_

  - [x] 5.2 Create `components/achievements-panel.tsx`
    - Build a client component that reads `achievements` from the mock data store
    - Render a grid of achievement cards
    - Earned achievements: bright green with a check icon
    - Unearned achievements: dimmed/muted with a lock icon
    - Each card displays name, description, and earned status
    - _Requirements: 5.1, 5.2, 5.3, 5.4_

  - [x] 5.3 Create `app/history/page.tsx`
    - Create the history route page as a server component shell
    - Render `HistoryList` and `AchievementsPanel` components
    - Apply Matrix theme styling
    - _Requirements: 4.1, 5.2, 6.3_

- [x] 6. Clean up and final integration
  - [x] 6.1 Remove the unused `/explore` route
    - Delete `app/explore/page.tsx` (or the `app/explore` directory)
    - _Requirements: 7.1_

  - [x] 6.2 Update `app/layout.tsx` metadata
    - Change the page title and description to reflect "Study Assistant"
    - Ensure the `dark` class is applied to `<html>` so the Matrix theme activates
    - _Requirements: 6.3_

- [x] 7. Final checkpoint
  - Ensure the full app builds without errors (`pnpm build`). Verify navigation between Home and History works without full page reloads. Verify the Matrix theme is consistent across all pages. Verify history displays in reverse chronological order and achievements show earned/unearned distinction. Ask the user if questions arise.

## Notes

- No automated tests are included per project constraints — this is a UI-focused POC with mock data.
- All data is in-memory; navigating away from an active session will lose session state (acceptable for POC).
- The Matrix theme is applied globally via CSS custom properties so all shadcn/ui components inherit it automatically.
- Each task references specific requirement clauses for traceability.
