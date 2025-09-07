"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SPOCSidebar } from "@/components/SPOCSidebar";

export default function SPOCDashboardPage() {
  return (
    <SidebarProvider>
      <SPOCSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">SPOC Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Organization-level event management and analytics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>SPOC Event Management</CardTitle>
              <CardDescription>
                Manage events for your organization.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>View and manage registration for upcoming events.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Organization Attendance</CardTitle>
              <CardDescription>
                Track participation from your organization.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Monitor attendance rates and engagement metrics.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Resources & Materials</CardTitle>
              <CardDescription>
                Access event materials and resources.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Download presentations, recordings, and other resources.</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
