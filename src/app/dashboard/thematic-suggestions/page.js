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

export default function DashboardThematicSuggestionsPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Thematic Suggestions</h1>
          <p className="text-muted-foreground mt-2">
            Explore recommended content and topics.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Thematic Suggestions</CardTitle>
              <CardDescription>Latest recommendations for you.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>This is a placeholder for the thematic suggestions page.</p>
              <p>Access resource hub, view suggestions, etc.</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
