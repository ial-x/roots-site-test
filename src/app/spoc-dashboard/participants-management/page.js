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
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SPOCSidebar } from "@/components/SPOCSidebar";

export default function SPOCParticipantsManagementPage() {
  const participants = [
    {
      id: 1,
      name: "John Doe",
      email: "john@company.com",
      status: "Active",
      eventsRegistered: 5,
      lastActivity: "2024-01-15",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@company.com",
      status: "Active",
      eventsRegistered: 3,
      lastActivity: "2024-01-10",
    },
    {
      id: 3,
      name: "Bob Johnson",
      email: "bob@company.com",
      status: "Inactive",
      eventsRegistered: 1,
      lastActivity: "2023-12-05",
    },
  ];

  return (
    <SidebarProvider>
      <SPOCSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Participants Management</h1>
          <p className="text-muted-foreground mt-2">
            View and manage all participants from your organization.
          </p>
        </div>

        <div className="mb-6 flex gap-4">
          <Input placeholder="Search participants..." className="max-w-sm" />
          <Select>
            <SelectTrigger className="max-w-xs">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">Export List</Button>
        </div>

        <div className="space-y-4">
          {participants.map((participant) => (
            <Card key={participant.id}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">{participant.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {participant.email}
                    </p>
                    <div className="flex gap-4 mt-2 text-xs">
                      <span>
                        Status:{" "}
                        <span
                          className={`px-2 py-1 rounded text-xs ${
                            participant.status === "Active"
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {participant.status}
                        </span>
                      </span>
                      <span>Events: {participant.eventsRegistered}</span>
                      <span>Last Activity: {participant.lastActivity}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                    <Button size="sm" variant="outline">
                      Contact
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          Showing {participants.length} participants. All access levels
          validated.
        </div>
      </main>
    </SidebarProvider>
  );
}
