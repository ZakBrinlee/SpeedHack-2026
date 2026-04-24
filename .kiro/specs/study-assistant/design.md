# Design Document: Study Assistant

## Overview

The Study Assistant is a client-side Next.js (App Router) proof-of-concept that helps students manage focused study sessions. It provides a session configuration form, a countdown timer with a 20%-remaining reminder, study tips, a study history page, and an achievements system — all styled with a Matrix-inspired black and green theme.

The application is entirely client-side with in-memory mock data. There is no backend, database, or authentication. Two routes exist: the landing page (`/`) and the study history page (`/history`). State is managed with React hooks within client components. The existing layout, nav component, and shadcn/ui setup are extended to fit the Matrix theme.

### Key Design Decisions

1. **Client-side state only** — All session state lives in React `useState`/`useEffect` hooks. No server actions, no API routes. This keeps the POC simple and self-contained.
2. **Mock data as a TypeScript module** — A single `lib/mock-data.ts` file exports typed arrays for history, tips, and achievements. Components import directly from it.
3. **Matrix theme via CSS custom properties** — Override the existing shadcn/ui CSS variables in `globals.css` to apply the black/green palette globally, rather than fighting Tailwind classes on every component.
4. **Reuse existing project patterns** — Keep the existing `Nav` component pattern, `cn()` utility, and shadcn/ui `Button`. Add shadcn/ui `Input`, `Card`, `Badge`, and `Progress` components as needed.
5. **Timer via `setInterval`** — A straightforward `useEffect` + `setInterval` approach for the countdown, cleaned up on unmount or session end.

## Architecture

The application follows the standard Next.js App Router structure with a clear separation between server-rendered layout shells and interactive client components.

```mermaid
graph TD
    subgraph "Next.js App Router"
        Layout["RootLayout (server)"]
        Layout --> Nav["Nav (client)"]
        Layout --> LandingPage["/ page (server shell)"]
        Layout --> HistoryPage["/history page (server shell)"]
    end

    subgraph "Landing Page Components"
        LandingPage --> SessionForm["SessionForm (client)"]
        LandingPage --> StudySessionView["StudySessionView (client)"]
        StudySessionView --> Timer["Timer (client)"]
        StudySessionView --> StudyTip["StudyTip (client)"]
        StudySessionView --> AcceptableWebsites["AcceptableWebsites (client)"]
    end

    subgraph "History Page Components"
        HistoryPage --> HistoryList["HistoryList (client)"]
        HistoryPage --> AchievementsPanel["AchievementsPanel (client)"]
    end

    subgraph "Data Layer"
        MockData["lib/mock-data.ts"]
    end

    SessionForm -.->|reads tips| MockData
    HistoryList -.->|reads history| MockData
    AchievementsPanel -.->|reads achievements| MockData
    StudyTip -.->|reads tips| MockData
```

### Page / Route Structure

| Route | File | Description |
|-------|------|-------------|
| `/` | `app/page.tsx` | Landing page — shows `SessionForm` or `StudySessionView` |
| `/history` | `app/history/page.tsx` | Study history list + achievements panel |

### State Flow

The landing page (`/`) manages a single piece of top-level state: whether a session is active. When no session is active, the `SessionForm` is displayed. On form submission, the page switches to `StudySessionView`, passing the session configuration (subject, websites, duration) as props. When the timer completes (or the student ends the session), the view switches back to the form.

```mermaid
stateDiagram-v2
    [*] --> FormVisible
    FormVisible --> SessionActive: Submit valid form
    SessionActive --> FormVisible: Timer reaches 0 / End session
    SessionActive --> SessionActive: Timer tick (every second)
    SessionActive --> ReminderShown: Timer ≤ 20% remaining
    ReminderShown --> FormVisible: Timer reaches 0 / End session
```

## Components and Interfaces

### Page Components

#### `app/page.tsx` — Landing Page

Server component shell that renders the `LandingPageClient` client component.

#### `components/landing-page-client.tsx` — Landing Page Client

```typescript
"use client";
// Manages session state: idle vs active
// Renders SessionForm when idle, StudySessionView when active

interface SessionConfig {
  subject: string;
  websites: string[];
  durationMinutes: number;
}

// State:
// - sessionConfig: SessionConfig | null
// When null → show SessionForm
// When set → show StudySessionView
```

#### `app/history/page.tsx` — History Page

Server component shell that renders `HistoryList` and `AchievementsPanel`.

### Feature Components

#### `components/session-form.tsx`

```typescript
interface SessionFormProps {
  onStart: (config: SessionConfig) => void;
}

// Fields:
// - subject: string (text input, required)
// - websites: string (textarea, one per line, at least one required)
// - durationMinutes: number (number input, must be > 0)
//
// Validation:
// - subject must be non-empty after trimming
// - websites must contain at least one non-empty line after trimming
// - duration must be a positive integer
// - On invalid submission, display inline error messages per field
```

#### `components/study-session-view.tsx`

```typescript
interface StudySessionViewProps {
  config: SessionConfig;
  onSessionEnd: () => void;
}

// Renders:
// - Subject name heading
// - StudyTip component
// - Timer component
// - AcceptableWebsites list
// - "End Session" button
```

#### `components/timer.tsx`

```typescript
interface TimerProps {
  durationMinutes: number;
  onComplete: () => void;
  onReminderTriggered?: () => void;
}

// Internal state:
// - remainingSeconds: number (counts down from durationMinutes * 60)
// - reminderShown: boolean
//
// Behavior:
// - useEffect with setInterval(1000ms) to decrement remainingSeconds
// - When remainingSeconds <= durationMinutes * 60 * 0.20 and !reminderShown:
//     set reminderShown = true, call onReminderTriggered
// - When remainingSeconds reaches 0: call onComplete, clear interval
// - Display format: MM:SS
// - Visual: green progress ring or bar showing time remaining
// - Reminder: inline banner below timer with pulsing green border
```

#### `components/study-tip.tsx`

```typescript
interface StudyTipProps {
  tip: string;
}

// Renders a styled card with a lightbulb icon and the tip text
// Tip is selected randomly from mock data by the parent component
```

#### `components/acceptable-websites.tsx`

```typescript
interface AcceptableWebsitesProps {
  websites: string[];
}

// Renders a list of website names in a styled card
```

#### `components/history-list.tsx`

```typescript
// Reads mock history data, sorts by date descending, renders a table/list
// Each row: subject, duration (formatted), date (formatted)
```

#### `components/achievements-panel.tsx`

```typescript
// Reads mock achievements data
// Renders a grid of achievement cards
// Earned achievements: bright green with a check icon
// Unearned achievements: dimmed/muted with a lock icon
// Each card: name, description, earned status
```

### Updated Components

#### `components/nav.tsx`

Update the existing nav to:
- Change brand name from "SpeedHack" to "Study Assistant"
- Update links to `["/", "Home"]` and `["/history", "History"]`
- Remove the `/explore` link
- Apply Matrix theme styling (green text on black background)

## Data Models

### TypeScript Interfaces

```typescript
// lib/types.ts

export interface SessionConfig {
  subject: string;
  websites: string[];
  durationMinutes: number;
}

export interface StudyHistoryEntry {
  id: string;
  subject: string;
  durationMinutes: number;
  date: string; // ISO 8601 date string
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  earned: boolean;
}
```

### Mock Data Store

```typescript
// lib/mock-data.ts

export const studyHistory: StudyHistoryEntry[] = [
  // 6-8 pre-populated entries with varied subjects, durations, and dates
  // Sorted by date descending
];

export const studyTips: string[] = [
  // 8-10 study tips, e.g.:
  // "Use the Pomodoro technique: study for 25 minutes, then take a 5-minute break."
  // "Teach what you learn to someone else — it's the best way to retain information."
  // etc.
];

export const achievements: Achievement[] = [
  // At least 5 achievements, mix of earned and unearned:
  // { id: "first-session", name: "First Steps", description: "Complete your first study session", earned: true }
  // { id: "five-sessions", name: "Getting Serious", description: "Complete 5 study sessions", earned: true }
  // { id: "ten-sessions", name: "Dedicated Learner", description: "Complete 10 study sessions", earned: false }
  // { id: "one-hour", name: "Hour Power", description: "Study for a total of 1 hour", earned: true }
  // { id: "five-hours", name: "Marathon Mind", description: "Study for a total of 5 hours", earned: false }
];
```

## Error Handling

Since this is a client-side POC with mock data, error handling is minimal and focused on user input validation:

| Scenario | Handling |
|----------|----------|
| Empty subject field | Inline error message: "Please enter a subject name" |
| No acceptable websites entered | Inline error message: "Please enter at least one website" |
| Duration is zero, negative, or non-numeric | Inline error message: "Please enter a duration greater than 0" |
| Timer reaches zero | Display "Session Complete!" notification, auto-return to form |
| Browser tab loses focus during timer | Timer continues running (standard `setInterval` behavior) |
| Navigation during active session | Session state is lost (acceptable for POC — no persistence) |

No try/catch blocks or error boundaries are needed since all data is static mock data with no async operations or network calls.

## Testing Strategy

**No automated tests are included in this POC**, as specified in the project constraints. The feature is a simple UI-focused proof of concept with mock data and no complex business logic.

**Why property-based testing does not apply:**
- The feature consists of UI rendering (React components), form validation with specific rules, a browser timer (side-effect), and static mock data display.
- There are no pure functions with meaningful input variation, no serialization/parsing, and no algorithmic logic that would benefit from randomized input testing.
- All acceptance criteria are either UI behavior (visual rendering, navigation) or specific example-based scenarios (form validation rules, timer thresholds).

**Manual verification approach:**
1. Verify the landing page renders the session form with all required fields
2. Submit the form with valid data and confirm the study session view appears
3. Submit with invalid data (empty fields, zero duration) and confirm validation messages
4. Watch the timer count down and verify the 20% reminder appears at the correct time
5. Verify the timer completion notification displays when time runs out
6. Confirm a study tip is shown at session start
7. Navigate to `/history` and verify mock sessions display in reverse chronological order
8. Verify achievements display with correct earned/unearned visual distinction
9. Verify the Matrix black and green theme is applied consistently across all pages
10. Verify navigation links work without full page reloads

### shadcn/ui Components to Add

The following shadcn/ui components should be installed before implementation:

- `input` — for form text fields
- `card` — for tip cards, achievement cards, history entries
- `badge` — for achievement earned/unearned status
- `progress` — for timer visual progress indicator (optional)
- `label` — for form field labels
- `textarea` — for the acceptable websites multi-line input
