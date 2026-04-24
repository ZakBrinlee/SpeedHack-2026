"use client";

import { useState, useEffect, useCallback } from "react";
import type { SessionConfig } from "@/lib/types";
import { SessionForm } from "@/components/session-form";
import { StudySessionView } from "@/components/study-session-view";

export function LandingPageClient() {
  const [sessionConfig, setSessionConfig] = useState<SessionConfig | null>(
    null
  );
  const [showComplete, setShowComplete] = useState(false);

  const handleStart = useCallback((config: SessionConfig) => {
    setSessionConfig(config);
  }, []);

  const handleSessionEnd = useCallback(() => {
    setSessionConfig(null);
  }, []);

  const handleTimerComplete = useCallback(() => {
    setSessionConfig(null);
    setShowComplete(true);
  }, []);

  useEffect(() => {
    if (!showComplete) return;
    const timeout = setTimeout(() => setShowComplete(false), 3000);
    return () => clearTimeout(timeout);
  }, [showComplete]);

  return (
    <div className="flex flex-col items-center gap-6 py-8">
      {showComplete && (
        <div
          role="status"
          className="rounded-md border border-primary bg-primary/10 px-6 py-3 text-center text-lg font-semibold text-primary animate-pulse"
        >
          Session Complete!
        </div>
      )}

      {sessionConfig ? (
        <StudySessionView
          config={sessionConfig}
          onSessionEnd={handleSessionEnd}
          onTimerComplete={handleTimerComplete}
        />
      ) : (
        <SessionForm onStart={handleStart} />
      )}
    </div>
  );
}
