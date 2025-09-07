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
import { Input } from "@/components/ui/input";
import { SPOCSidebar } from "@/components/SPOCSidebar";
import { CheckCircleIcon, AlertTriangleIcon, ShieldIcon } from "lucide-react";

export default function SPOCUserValidationPage() {
  const validationStats = {
    totalValidated: 120,
    adminCoordination: 15,
    pendingReviews: 8,
    rejectedUsers: 3,
  };

  const recentValidations = [
    {
      id: 1,
      name: "David Chen",
      email: "david@company.com",
      action: "Validated",
      timestamp: "2024-01-15 14:30",
      coordinated: true,
    },
    {
      id: 2,
      name: "Emma Davis",
      email: "emma@company.com",
      action: "Pending Admin Review",
      timestamp: "2024-01-15 13:45",
      coordinated: true,
    },
  ];

  return (
    <SidebarProvider>
      <SPOCSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">User Validation & Coordination</h1>
          <p className="text-muted-foreground mt-2">
            Validate user IDs and coordinate between SPOC and admin roles.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <CheckCircleIcon className="h-4 w-4 text-green-600" />
                <div>
                  <div className="text-2xl font-bold text-green-600">
                    {validationStats.totalValidated}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Validated Users
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <ShieldIcon className="h-4 w-4 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {validationStats.adminCoordination}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Admin Coordinated
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <AlertTriangleIcon className="h-4 w-4 text-yellow-600" />
                <div>
                  <div className="text-2xl font-bold text-yellow-600">
                    {validationStats.pendingReviews}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Pending Reviews
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <AlertTriangleIcon className="h-4 w-4 text-red-600" />
                <div>
                  <div className="text-2xl font-bold text-red-600">
                    {validationStats.rejectedUsers}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Rejected Users
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bulk Validation Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Bulk User ID Validation</CardTitle>
            <CardDescription>
              Validate multiple user IDs from uploaded participant lists
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Input
                placeholder="Enter user ID or email to validate..."
                className="flex-1"
              />
              <Button>Validate</Button>
              <Button variant="outline">Validate Bulk</Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Validation Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Validation Activity</CardTitle>
            <CardDescription>
              Latest user validation and coordination actions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentValidations.map((validation) => (
                <div
                  key={validation.id}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{validation.name}</h4>
                      {validation.coordinated && (
                        <Badge variant="secondary" className="text-xs">
                          Admin Coordinated
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {validation.email}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {validation.timestamp}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{validation.action}</p>
                    <Button size="sm" variant="outline" className="mt-1">
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* SPOC-Admin Integration Note */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>SPOC-Admin Integration:</strong> SPOC role can be combined
            with admin capabilities for streamlined validation and data
            management. All coordination activities are tracked and communicated
            between SPOC and admin interfaces.
          </p>
        </div>
      </main>
    </SidebarProvider>
  );
}
