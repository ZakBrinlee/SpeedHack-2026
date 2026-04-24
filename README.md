# 🔒 LockDown *(name WIP)*

A Matrix-themed study assistant web app that helps students stay focused while studying for their classes.

## About

LockDown was built as part of the **Slalom SpeedHack** (*Think IT, Build IT, Pitch IT*) event for individuals ages 16–18. Participants were tasked with identifying a common everyday problem that could be solved with software, then designing, building, and pitching their application to a panel of "Sharks."

**The problem:** Students struggle to stay focused during study sessions, losing track of time and getting distracted by non-study websites.

**The solution:** LockDown gives students a structured study session with a countdown timer, approved website list, study tips, and achievements to keep them motivated.

This is a proof-of-concept (POC) using mock data — no backend or database required.

## Key Features

- **Study Session Scheduler** — Input a subject, list of approved study websites, and a time duration to start a focused session
- **Countdown Timer** — Visual timer with MM:SS display and a progress bar tracking remaining time
- **Study Break Reminder** — Alert at 55 minutes of direct study time so students remember to take breaks
- **Study Tips** — A helpful study tip displayed at the start of every session
- **Study History** — View past study sessions with subject, duration, and date
- **Achievements** — Earn milestones for study activity (first session, total sessions, total hours)
- **Matrix Theme** — Black and green "The Matrix" inspired color scheme throughout

## Screenshots

### Home — Study Session Form

![Home page with study session form](public/screenshots/home.png)

### History — Study Sessions & Achievements

![History page with study sessions and achievements](public/screenshots/history.png)

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [pnpm](https://pnpm.io) (package manager)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (v18 or later)
- [pnpm](https://pnpm.io/installation) (v9 or later)

### Install dependencies

```bash
pnpm install
```

### Run the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
pnpm build
pnpm start
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with the study session form. Start a session to see the timer, study tip, and approved websites. |
| `/history` | View past study sessions and achievements. |

## Future Roadmap

- **Time in / time out tracker** — Log exactly when students start and stop studying
- **Browser integration** — Color alerts if the user browses a site that is not "study session approved"
- **Study session summaries** — Post-session reports with stats and insights

## Built With Kiro

This application was designed and built using [Kiro](https://kiro.dev), an AI-powered development environment. The spec-driven workflow helped go from idea to working POC quickly — requirements, design, and implementation tasks were all managed through Kiro's spec system.
