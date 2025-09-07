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

export default function OrganizationInsightsPage() {
  return (
    <SidebarProvider>
      <SPOCSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Organization Insights</h1>
          <p className="text-muted-foreground mt-2">
            Comprehensive analytics and insights for your organization.
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Event Participation Trends</CardTitle>
              <CardDescription>
                Participation patterns across different events
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Chart area showing event participation trends over time.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Department-wise Engagement</CardTitle>
              <CardDescription>
                Engagement metrics by department
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>
                Department analysis showing participation and completion rates.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Learning Impact Assessment</CardTitle>
              <CardDescription>
                Assessment of learning outcomes and impact
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Analysis of learning effectiveness and knowledge retention.</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
