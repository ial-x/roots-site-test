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

export default function DonorWiseReportsPage() {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Donor Wise Reports</h1>
          <p className="text-muted-foreground mt-2">
            Donor-focused participation and impact reports.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Organization Participation by Donor</CardTitle>
            <CardDescription>
              Detailed donor organization participation metrics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-1">
              <li>Organization-wise participation across events</li>
              <li>Donor impact assessment</li>
              <li>Download functionality for detailed reports</li>
            </ul>
          </CardContent>
        </Card>
      </main>
    </SidebarProvider>
  );
}
