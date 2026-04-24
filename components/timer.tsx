"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface TimerProps {
  durationMinutes: number;
  onComplete: () => void;
  onReminderTriggered?: () => void;
}

function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function Timer({
  durationMinutes,
  onComplete,
  onReminderTriggered,
}: TimerProps) {
  const totalSeconds = durationMinutes * 60;
  const [remainingSeconds, setRemainingSeconds] = useState(totalSeconds);
  const [reminderShown, setReminderShown] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const onCompleteRef = useRef(onComplete);
  const onReminderTriggeredRef = useRef(onReminderTriggered);

  // Keep callback refs up to date without triggering effect re-runs
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    onReminderTriggeredRef.current = onReminderTriggered;
  }, [onReminderTriggered]);

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setRemainingSeconds((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          clearTimer();
          onCompleteRef.current();
          return 0;
        }
        return next;
      });
    }, 1000);

    return clearTimer;
  }, [clearTimer]);

  // Handle the 20% reminder trigger
  useEffect(() => {
    const threshold = totalSeconds * 0.2;
    if (remainingSeconds <= threshold && remainingSeconds > 0 && !reminderShown) {
      setReminderShown(true);
      onReminderTriggeredRef.current?.();
    }
  }, [remainingSeconds, totalSeconds, reminderShown]);

  const progressPercent = totalSeconds > 0 ? (remainingSeconds / totalSeconds) * 100 : 0;

  return (
    <Card className="w-full border-border bg-card">
      <CardContent className="flex flex-col items-center gap-4 pt-6">
        <div
          className="text-5xl font-mono font-bold tracking-wider text-primary"
          aria-live="polite"
          aria-label={`Time remaining: ${formatTime(remainingSeconds)}`}
        >
          {formatTime(remainingSeconds)}
        </div>

        <div className="w-full">
          <Progress
            value={progressPercent}
            aria-label="Session time remaining"
          />
        </div>

        {reminderShown && remainingSeconds > 0 && (
          <div
            className="w-full rounded-md border-2 border-primary bg-primary/10 px-4 py-3 text-center text-sm font-medium text-primary animate-pulse"
            role="alert"
          >
            ⏰ Session ending soon — stay focused!
          </div>
        )}
      </CardContent>
    </Card>
  );
}
