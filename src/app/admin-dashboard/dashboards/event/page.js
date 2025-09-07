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

export default function EventDashboardPage() {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Event Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Live event status and comprehensive analytics.
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Live Event Status</CardTitle>
              <CardDescription>
                Current registration and capacity metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-1">
                <li>Registered vs. capacity numbers</li>
                <li>Waitlist numbers and trends</li>
                <li>Real-time participant tracking</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Upcoming Events Overview</CardTitle>
              <CardDescription>
                Registration trends and future event metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>
                Track registration patterns and growth trends for upcoming
                events.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Past Events Overview</CardTitle>
              <CardDescription>
                Historical attendance data and feedback
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-1">
                <li>Historical attendance data</li>
                <li>Participant drop-off rates</li>
                <li>Event-wise feedback ratings</li>
                <li>Download functionality available</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
