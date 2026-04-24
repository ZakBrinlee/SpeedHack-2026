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
