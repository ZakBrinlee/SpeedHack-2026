"use client";

import { studyHistory } from "@/lib/mock-data";
import type { StudyHistoryEntry } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function formatDuration(minutes: number): string {
  return `${minutes} min`;
}

function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function HistoryList() {
  const sortedHistory: StudyHistoryEntry[] = [...studyHistory].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <section>
      <h2 className="mb-4 text-xl font-bold text-primary">Study History</h2>

      {sortedHistory.length === 0 ? (
        <p className="text-muted-foreground">No study sessions recorded yet.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {sortedHistory.map((entry) => (
            <Card key={entry.id} className="border border-border bg-card">
              <CardHeader className="pb-0">
                <CardTitle className="text-primary">{entry.subject}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{formatDuration(entry.durationMinutes)}</span>
                  <span>{formatDate(entry.date)}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
