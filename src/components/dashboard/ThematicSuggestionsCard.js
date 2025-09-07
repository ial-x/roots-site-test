import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LightbulbIcon } from "lucide-react";
import Link from "next/link";

const latestSuggestion = {
  title: "Three things to communicate well",
  description: "Enhance your communication skills with these essential tips.",
};

export function ThematicSuggestionsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <LightbulbIcon className="h-5 w-5" />
          Recommended For You
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center">
          <h3 className="font-medium text-lg mb-2">{latestSuggestion.title}</h3>
          <p className="text-sm text-muted-foreground mb-4">
            {latestSuggestion.description}
          </p>
          <Link href="/dashboard/thematic-suggestions">
            <Button>Explore Resource Hub</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
