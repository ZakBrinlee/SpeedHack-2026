import type { StudyHistoryEntry, Achievement } from "./types";

export const studyHistory: StudyHistoryEntry[] = [
  {
    id: "sh-1",
    subject: "Linear Algebra",
    durationMinutes: 45,
    date: "2025-01-15T14:30:00Z",
  },
  {
    id: "sh-2",
    subject: "Organic Chemistry",
    durationMinutes: 60,
    date: "2025-01-14T10:00:00Z",
  },
  {
    id: "sh-3",
    subject: "World History",
    durationMinutes: 30,
    date: "2025-01-13T16:45:00Z",
  },
  {
    id: "sh-4",
    subject: "Data Structures",
    durationMinutes: 50,
    date: "2025-01-12T09:15:00Z",
  },
  {
    id: "sh-5",
    subject: "Spanish Literature",
    durationMinutes: 25,
    date: "2025-01-11T13:00:00Z",
  },
  {
    id: "sh-6",
    subject: "Physics",
    durationMinutes: 40,
    date: "2025-01-10T11:30:00Z",
  },
  {
    id: "sh-7",
    subject: "Microeconomics",
    durationMinutes: 35,
    date: "2025-01-09T15:00:00Z",
  },
];

export const studyTips: string[] = [
  "Use the Pomodoro technique: study for 25 minutes, then take a 5-minute break.",
  "Teach what you learn to someone else — it's the best way to retain information.",
  "Break large topics into smaller chunks and tackle them one at a time.",
  "Review your notes within 24 hours to move information into long-term memory.",
  "Stay hydrated and take short walks between study sessions to stay sharp.",
  "Use active recall: close your notes and try to remember key concepts from memory.",
  "Create mind maps to visualize connections between ideas.",
  "Set specific goals for each study session instead of vague plans like 'study math'.",
  "Eliminate distractions by putting your phone in another room while studying.",
  "Get enough sleep — your brain consolidates memories while you rest.",
];

export const achievements: Achievement[] = [
  {
    id: "first-session",
    name: "First Steps",
    description: "Complete your first study session",
    earned: true,
  },
  {
    id: "five-sessions",
    name: "Getting Serious",
    description: "Complete 5 study sessions",
    earned: true,
  },
  {
    id: "ten-sessions",
    name: "Dedicated Learner",
    description: "Complete 10 study sessions",
    earned: false,
  },
  {
    id: "one-hour",
    name: "Hour Power",
    description: "Study for a total of 1 hour",
    earned: true,
  },
  {
    id: "five-hours",
    name: "Marathon Mind",
    description: "Study for a total of 5 hours",
    earned: false,
  },
];
