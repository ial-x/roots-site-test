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

export default function OrganizationWiseReportsPage() {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Organization Wise Reports</h1>
          <p className="text-muted-foreground mt-2">
            Organization-level participation and performance analytics.
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Participation Trends</CardTitle>
              <CardDescription>
                Organization participation across multiple events
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Track participation patterns and trends per organization.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Attendance Metrics</CardTitle>
              <CardDescription>
                Detailed attendance data per organization and event
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>
                Analyze registered vs attended participation with download
                functionality.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
