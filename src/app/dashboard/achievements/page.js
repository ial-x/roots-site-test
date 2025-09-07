"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function DashboardAchievementsPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">My Achievements</h1>
          <p className="text-muted-foreground mt-2">
            View your certification badges and achievements.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Achievements</CardTitle>
              <CardDescription>
                All your badges and certifications.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>This is a placeholder for the achievements page.</p>
              <p>Display badges, leaderboard, etc.</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
