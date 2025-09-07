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

export default function EmailNotificationsPage() {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Email Notifications</h1>
          <p className="text-muted-foreground mt-2">
            Manage automated email notifications for events and registrations.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Email Notification System</CardTitle>
            <CardDescription>
              Comprehensive email notification management
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">
                  Registration Confirmations
                </h3>
                <p className="text-muted-foreground">
                  Automatic registration confirmation emails
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg">
                  Waitlist Notifications
                </h3>
                <p className="text-muted-foreground">
                  Notifications for waitlist status updates
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg">Event Reminders</h3>
                <p className="text-muted-foreground">
                  Automated event reminder emails before scheduled events
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg">
                  Event Updates & Cancellations
                </h3>
                <p className="text-muted-foreground">
                  Notify participants of event changes or cancellations
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg">Waitlist Movement</h3>
                <p className="text-muted-foreground">
                  Notify waitlisted participants when moved to confirmed list
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </SidebarProvider>
  );
}
