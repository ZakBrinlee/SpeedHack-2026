import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AcceptableWebsitesProps {
  websites: string[];
}

export function AcceptableWebsites({ websites }: AcceptableWebsitesProps) {
  return (
    <Card className="w-full border-border bg-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-card-foreground">
          <span className="text-2xl leading-none" aria-hidden="true">
            🌐
          </span>
          Acceptable Websites
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-1">
          {websites.map((site) => (
            <li
              key={site}
              className="text-sm text-muted-foreground before:mr-2 before:content-['▸']"
            >
              {site}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
