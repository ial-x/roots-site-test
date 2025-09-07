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
import { Badge } from "@/components/ui/badge";
import { SPOCSidebar } from "@/components/SPOCSidebar";

export default function SPOCUserApprovalPage() {
  const pendingUsers = [
    {
      id: 1,
      name: "Alice Wilson",
      email: "alice@company.com",
      department: "Marketing",
      registrationDate: "2024-01-10",
      status: "Pending",
    },
    {
      id: 2,
      name: "Charlie Brown",
      email: "charlie@company.com",
      department: "Sales",
      registrationDate: "2024-01-12",
      status: "Pending",
    },
  ];

  return (
    <SidebarProvider>
      <SPOCSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">User Approval</h1>
          <p className="text-muted-foreground mt-2">
            Review and approve new user registrations for your organization.
          </p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Approval Queue</CardTitle>
            <CardDescription>
              {pendingUsers.length} user{pendingUsers.length !== 1 ? "s" : ""}{" "}
              awaiting approval
            </CardDescription>
          </CardHeader>
        </Card>

        <div className="space-y-4">
          {pendingUsers.map((user) => (
            <Card key={user.id}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold">{user.name}</h3>
                      <Badge variant="secondary">{user.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {user.email}
                    </p>
                    <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                      <span>Department: {user.department}</span>
                      <span>Registered: {user.registrationDate}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-green-500 text-green-700 hover:bg-green-50"
                    >
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-red-500 text-red-700 hover:bg-red-50"
                    >
                      Reject
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {pendingUsers.length === 0 && (
            <Card>
              <CardContent className="pt-6 text-center">
                <p className="text-muted-foreground">
                  No pending approvals at this time.
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          Approval decisions will be communicated via email to the user.
        </div>
      </main>
    </SidebarProvider>
  );
}
