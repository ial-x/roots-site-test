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

export default function AdminDashboardPage() {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Overview of system administration and management.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>
                Manage users and their permissions.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Access user accounts, roles, and permissions.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Event Management</CardTitle>
              <CardDescription>
                Manage events and registrations.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Create, edit, and monitor events.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Analytics</CardTitle>
              <CardDescription>
                View system analytics and reports.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Access detailed reports and metrics.</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
