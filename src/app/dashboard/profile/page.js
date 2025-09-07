"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { AppSidebar } from "@/components/AppSidebar";

export default function DashboardProfilePage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Profile</h1>
          <p className="text-muted-foreground mt-2">
            Manage your profile information here.
          </p>
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Enter your name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email ID</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone number</Label>
                  <Input id="phone" placeholder="Enter your phone" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="org">Org name</Label>
                  <Input id="org" placeholder="Enter organization name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Geographic location (state)</Label>
                  <Input id="location" placeholder="Enter state" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="job-title">
                    Job Title in the Organization
                  </Label>
                  <Input id="job-title" placeholder="Enter job title" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="donor">Associated donor</Label>
                <Input id="donor" placeholder="Enter associated donor" />
              </div>
              <div className="space-y-4">
                <Label>Change Password</Label>
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input id="current-password" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input id="new-password" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input id="confirm-password" type="password" />
                </div>
              </div>
              <Button>Update Profile</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="email-reminders">
                  Email reminders for upcoming events
                </Label>
                <Switch id="email-reminders" />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="event-updates">
                  Opt-in for event updates and announcements
                </Label>
                <Switch id="event-updates" />
              </div>
              <Button>Save Preferences</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
