"use client";

import { useState } from "react";
import type { SessionConfig } from "@/lib/types";
import { studyTips } from "@/lib/mock-data";
import { Timer } from "@/components/timer";
import { StudyTip } from "@/components/study-tip";
import { AcceptableWebsites } from "@/components/acceptable-websites";
import { Button } from "@/components/ui/button";

interface StudySessionViewProps {
  config: SessionConfig;
  onSessionEnd: () => void;
  onTimerComplete?: () => void;
}

export function StudySessionView({ config, onSessionEnd, onTimerComplete }: StudySessionViewProps) {
  const [tip] = useState(
    () => studyTips[Math.floor(Math.random() * studyTips.length)]
  );

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-primary">
        Studying: {config.subject}
      </h2>

      <Timer durationMinutes={config.durationMinutes} onComplete={onTimerComplete ?? onSessionEnd} />

      <StudyTip tip={tip} />

      <AcceptableWebsites websites={config.websites} />

      <Button variant="destructive" size="lg" onClick={onSessionEnd}>
        End Session
      </Button>
    </div>
  );
}
