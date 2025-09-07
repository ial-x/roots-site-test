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

export default function RegistrationSettingsPage() {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Registration Settings</h1>
          <p className="text-muted-foreground mt-2">
            Configure event registration and waitlist settings.
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Event Registration</CardTitle>
              <CardDescription>
                Configurable event registration form with autofill features
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-1">
                <li>Streamlined and configurable registration form</li>
                <li>
                  Autofill from user profile (Name, Email ID, Phone, Org name)
                </li>
                <li>Geographic location (state only)</li>
                <li>Configurable pre-questions for audience</li>
                <li>Auto-fill user details if logged in</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Registration and Waitlisting</CardTitle>
              <CardDescription>
                Manage participant caps and automated waitlists
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-1">
                <li>Configurable cap for participants</li>
                <li>Automatically stop registrations when full</li>
                <li>Users can cancel registration</li>
                <li>Automated waitlist feature</li>
                <li>Configurable cap for waitlist</li>
                <li>Automatically move waitlisted participants</li>
                <li>Notify waitlisted users when spot confirmed</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
