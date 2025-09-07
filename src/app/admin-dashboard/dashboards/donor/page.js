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

export default function DonorDashboardPage() {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Donor Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Donor-focused analytics and impact metrics.
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Donor-Wise Event Participation</CardTitle>
              <CardDescription>
                Event participation metrics by donor
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Track event participation and engagement per donor.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Donor-Wise Organization Participation</CardTitle>
              <CardDescription>
                Organization-level participation trends
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Analyze organization participation patterns across events.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Impact Metrics</CardTitle>
              <CardDescription>
                Key performance indicators and outcomes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-1">
                <li>Attendance numbers and completion rates</li>
                <li>Feedback scores and satisfaction metrics</li>
                <li>Download functionality for comprehensive reports</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
