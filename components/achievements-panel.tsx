"use client";

import { achievements } from "@/lib/mock-data";
import type { Achievement } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AchievementsPanel() {
  return (
    <section>
      <h2 className="mb-4 text-xl font-bold text-primary">Achievements</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((achievement) => (
          <AchievementCard key={achievement.id} achievement={achievement} />
        ))}
      </div>
    </section>
  );
}

function AchievementCard({ achievement }: { achievement: Achievement }) {
  const earned = achievement.earned;

  return (
    <Card
      className={
        earned
          ? "border border-green-500 bg-green-950/30"
          : "border border-border bg-card opacity-60"
      }
    >
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className={earned ? "text-green-400" : "text-muted-foreground"}>
            <span className="mr-2 inline-block text-lg">{earned ? "✅" : "🔒"}</span>
            {achievement.name}
          </CardTitle>
          <Badge variant={earned ? "default" : "secondary"}>
            {earned ? "Earned" : "Locked"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className={earned ? "text-sm text-green-300/80" : "text-sm text-muted-foreground"}>
          {achievement.description}
        </p>
      </CardContent>
    </Card>
  );
}
