"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { UpcomingEventsCard } from "@/components/dashboard/UpcomingEventsCard";
import { RegisteredEventsCard } from "@/components/dashboard/RegisteredEventsCard";
import { LearningResourcesCard } from "@/components/dashboard/LearningResourcesCard";
import { ThematicSuggestionsCard } from "@/components/dashboard/ThematicSuggestionsCard";
import { AchievementsCard } from "@/components/dashboard/AchievementsCard";

export default function DashboardHomePage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Dashboard Home</h1>
          <p className="text-muted-foreground mt-2">
            Welcome to your dashboard. Choose an option from the sidebar.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <UpcomingEventsCard />
          <RegisteredEventsCard />
          <LearningResourcesCard />
          <ThematicSuggestionsCard />
          <AchievementsCard />
        </div>
      </main>
    </SidebarProvider>
  );
}
