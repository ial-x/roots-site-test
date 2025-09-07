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

export default function OrganizationDashboardPage() {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Organization Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Organization-wise analytics and performance metrics.
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Registrations by Organization</CardTitle>
              <CardDescription>
                Track registration numbers per organization
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>
                View registration trends and comparison between organizations.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Attendance Rate Per Organization</CardTitle>
              <CardDescription>
                Performance metrics for organization engagement
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Analyze attendance patterns and participation rates.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Repeat Participants</CardTitle>
              <CardDescription>
                Metrics for recurring participation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>
                Track individuals with multiple event participations per
                organization.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>SPOC Access</CardTitle>
              <CardDescription>
                Individual SPOC dashboard access
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-1">
                <li>Organization-specific dashboard views</li>
                <li>SPOC-only access permissions</li>
                <li>Download functionality for reports</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
