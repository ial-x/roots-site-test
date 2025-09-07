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

export default function EventManagementPage() {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Event Management</h1>
          <p className="text-muted-foreground mt-2">
            Comprehensive event automation and management system.
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Event Automation</CardTitle>
              <CardDescription>
                Adding, Editing, Archiving, Deleting Events; Easy-to-use admin
                panel
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-1">
                <li>Updates reflect across relevant pages</li>
                <li>Automatically archive past events</li>
                <li>Ensure archived events remain accessible</li>
                <li>Streamlined admin interface for event management</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Homepage Highlights</CardTitle>
              <CardDescription>
                Highlight Upcoming Events with engaging displays
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-1">
                <li>Lightbox display for upcoming events</li>
                <li>Auto-switch mechanism for new upcoming events</li>
                <li>Visual prominence on homepage</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Event Attendance Marking</CardTitle>
              <CardDescription>
                Track and manage event participation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-1">
                <li>View Registered Participants</li>
                <li>Manually mark Attended/Absent</li>
                <li>Bulk Attendance Upload (Excel/CSV)</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Survey Management</CardTitle>
              <CardDescription>
                Create and link feedback surveys after events
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-1">
                <li>Create post-event feedback surveys</li>
                <li>Link surveys to specific events</li>
                <li>Manage survey responses and analytics</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
