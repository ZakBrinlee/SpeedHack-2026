import { Card, CardContent } from "@/components/ui/card";

interface StudyTipProps {
  tip: string;
}

export function StudyTip({ tip }: StudyTipProps) {
  return (
    <Card className="w-full border-border bg-card">
      <CardContent className="flex items-start gap-3">
        <span className="text-2xl leading-none" aria-hidden="true">
          💡
        </span>
        <p className="text-sm text-card-foreground">{tip}</p>
      </CardContent>
    </Card>
  );
}
