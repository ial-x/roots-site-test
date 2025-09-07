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

export default function PerformanceMetricsPage() {
  return (
    <SidebarProvider>
      <SPOCSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Performance Metrics</h1>
          <p className="text-muted-foreground mt-2">
            Key performance indicators and organizational metrics dashboard.
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>KPI Dashboard</CardTitle>
              <CardDescription>
                Key performance indicators for your organization
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">87%</div>
                  <p className="text-sm text-muted-foreground">
                    Completion Rate
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">4.2</div>
                  <p className="text-sm text-muted-foreground">Avg Rating</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">156</div>
                  <p className="text-sm text-muted-foreground">
                    Total Participants
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">73%</div>
                  <p className="text-sm text-muted-foreground">
                    Engagement Rate
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Learning Outcomes</CardTitle>
              <CardDescription>
                Effectiveness of learning programs and courses
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>
                Metrics showing learning effectiveness, knowledge retention, and
                skill development.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Attendance Trends</CardTitle>
              <CardDescription>
                Participation patterns and attendance analytics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Detailed analysis of attendance patterns over time.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Investment ROI</CardTitle>
              <CardDescription>
                Return on investment for training programs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>LMS provides insights into training effectiveness and ROI.</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
