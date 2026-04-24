"use client";

import { useState, type FormEvent } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import type { SessionConfig } from "@/lib/types";

interface SessionFormProps {
  onStart: (config: SessionConfig) => void;
}

interface FormErrors {
  subject?: string;
  websites?: string;
  duration?: string;
}

export function SessionForm({ onStart }: SessionFormProps) {
  const [subject, setSubject] = useState("");
  const [websites, setWebsites] = useState("");
  const [duration, setDuration] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  function validate(): FormErrors {
    const newErrors: FormErrors = {};

    if (!subject.trim()) {
      newErrors.subject = "Please enter a subject name";
    }

    const parsedWebsites = websites
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    if (parsedWebsites.length === 0) {
      newErrors.websites = "Please enter at least one website";
    }

    const durationNum = Number(duration);
    if (!duration.trim() || isNaN(durationNum) || durationNum <= 0) {
      newErrors.duration = "Please enter a duration greater than 0";
    }

    return newErrors;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const parsedWebsites = websites
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    onStart({
      subject: subject.trim(),
      websites: parsedWebsites,
      durationMinutes: Number(duration),
    });
  }

  return (
    <Card className="w-full max-w-md border-border bg-card">
      <CardHeader>
        <CardTitle className="text-lg text-foreground">
          Start a Study Session
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              type="text"
              placeholder="e.g. Mathematics"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              aria-invalid={!!errors.subject}
            />
            {errors.subject && (
              <p className="text-sm text-destructive">{errors.subject}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="websites">Acceptable Websites (one per line)</Label>
            <Textarea
              id="websites"
              placeholder={"wikipedia.org\nkhanacademy.org"}
              value={websites}
              onChange={(e) => setWebsites(e.target.value)}
              aria-invalid={!!errors.websites}
            />
            {errors.websites && (
              <p className="text-sm text-destructive">{errors.websites}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="duration">Duration (minutes)</Label>
            <Input
              id="duration"
              type="number"
              min={1}
              placeholder="e.g. 25"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              aria-invalid={!!errors.duration}
            />
            {errors.duration && (
              <p className="text-sm text-destructive">{errors.duration}</p>
            )}
          </div>

          <Button type="submit" className="mt-2 w-full">
            Start Session
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
