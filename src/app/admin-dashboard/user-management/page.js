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

export default function UserManagementPage() {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">User Management</h1>
          <p className="text-muted-foreground mt-2">
            Manage user authentication, profiles, and master database.
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>User Login and Validation</CardTitle>
              <CardDescription>
                Secure authentication system with email validation and OTP
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-1">
                <li>Login authentication with predefined email list</li>
                <li>Email verification process</li>
                <li>OTP verification step</li>
                <li>Successful login redirection</li>
                <li>Forgot password option</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>User Profiles</CardTitle>
              <CardDescription>
                Management of user profile information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>
                Manage user profile details including Name, Email ID, and other
                personal information.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Master User Database</CardTitle>
              <CardDescription>
                Central management and view of the master database
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-1">
                <li>View master database of unique users</li>
                <li>Search and filter user records</li>
                <li>Export and import user data</li>
                <li>User account management and permissions</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
