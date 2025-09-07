"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SPOCSidebar } from "@/components/SPOCSidebar";
import { DownloadIcon, FileTextIcon } from "lucide-react";

export default function ReportsPage() {
  const reports = [
    {
      id: 1,
      title: "Monthly Participation Report",
      description:
        "Comprehensive participation statistics for the current month",
      type: "Monthly",
      lastGenerated: "2024-01-15",
    },
    {
      id: 2,
      title: "Department-wise Performance",
      description: "Performance metrics broken down by department",
      type: "Quarterly",
      lastGenerated: "2024-01-01",
    },
    {
      id: 3,
      title: "Learning Completion Analytics",
      description: "Detailed analysis of course completion rates",
      type: "Weekly",
      lastGenerated: "2024-01-12",
    },
    {
      id: 4,
      title: "Custom Report Builder",
      description: "Create custom reports based on your requirements",
      type: "Custom",
      lastGenerated: "N/A",
    },
  ];

  return (
    <SidebarProvider>
      <SPOCSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Organization Reports</h1>
          <p className="text-muted-foreground mt-2">
            Access comprehensive reports and analytics for your organization.
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Available Reports</CardTitle>
              <CardDescription>
                Download organizational reports and analytics
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="space-y-4">
            {reports.map((report) => (
              <Card key={report.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <FileTextIcon className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{report.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {report.description}
                        </p>
                        <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                          <span>Type: {report.type}</span>
                          <span>Last Generated: {report.lastGenerated}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline">
                      <DownloadIcon className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Report Generation</CardTitle>
              <CardDescription>
                Generate custom reports on-demand
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>
                Create customized reports with specific date ranges,
                departments, or event categories.
              </p>
              <Button className="mt-4">Generate Custom Report</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Automated Reports</CardTitle>
              <CardDescription>
                Set up automatic report generation and delivery
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>
                Configure automated report generation and email delivery
                schedules.
              </p>
              <Button variant="outline" className="mt-4">
                Schedule Reports
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
