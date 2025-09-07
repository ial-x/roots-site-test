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

export default function DashboardRegisteredEventsPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">My Registered Events</h1>
          <p className="text-muted-foreground mt-2">
            Manage your registered events and access materials.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>My Registered Events</CardTitle>
              <CardDescription>All your registered events.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>This is a placeholder for the registered events page.</p>
              <p>
                Show registered events, access materials, manage registrations.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
