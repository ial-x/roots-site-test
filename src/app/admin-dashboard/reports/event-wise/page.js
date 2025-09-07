"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AdminSidebar } from "@/components/AdminSidebar";

export default function EventWiseReportsPage() {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Event Wise Reports</h1>
          <p className="text-muted-foreground mt-2">
            Detailed reports on participants, attendance, and feedback per
            event.
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Participant Lists</CardTitle>
              <CardDescription>
                Name, Email, Organization, Status for each event
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>
                Comprehensive participant tracking per event with download
                functionality.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Attendance vs No-Show Statistics</CardTitle>
              <CardDescription>
                Event attendance metrics and patterns
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Analyze attendance rates and identify no-show patterns.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Feedback Survey Results</CardTitle>
              <CardDescription>Post-event feedback and ratings</CardDescription>
            </CardHeader>
            <CardContent>
              <p>
                Collected feedback and survey responses with download
                functionality.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
