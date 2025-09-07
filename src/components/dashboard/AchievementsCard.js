import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrophyIcon } from "lucide-react";
import Link from "next/link";

const achievements = {
  total: 5,
  recent: "Communication Champion",
};

export function AchievementsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrophyIcon className="h-5 w-5" />
          My Achievements
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center">
          <div className="text-3xl font-bold text-primary mb-2">
            {achievements.total}
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            You have earned {achievements.total} badges!
          </p>
          <div className="mb-4">
            <p className="text-xs text-muted-foreground">Latest:</p>
            <p className="font-medium">{achievements.recent}</p>
          </div>
          <Link href="/dashboard/achievements">
            <Button variant="outline">View All Badges</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
