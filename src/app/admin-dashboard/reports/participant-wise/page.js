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

export default function ParticipantWiseReportsPage() {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Participant Wise Reports</h1>
          <p className="text-muted-foreground mt-2">
            Individual participant tracking and attendance analytics.
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Event Participation Report</CardTitle>
              <CardDescription>
                Per participant event-wise attendance tracking
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Detailed participant activity across multiple events.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Registered vs Attendance Report</CardTitle>
              <CardDescription>
                Comparison metrics for individual participants
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>
                Track registration to attendance conversion per participant.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
