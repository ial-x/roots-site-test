import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CalendarIcon } from "lucide-react";
import Link from "next/link";

const registeredEvents = [
  {
    id: 1,
    title: "Advanced Project Management",
    date: "2024-09-15",
    action: "Access Materials",
  },
  {
    id: 2,
    title: "Data Analysis Workshop",
    date: "2024-09-20",
    action: "Manage Registration",
  },
];

export function RegisteredEventsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Registered Events</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {registeredEvents.map((event) => (
            <div
              key={event.id}
              className="flex items-center justify-between p-4 border rounded-lg"
            >
              <div className="flex-1">
                <h4 className="font-medium">{event.title}</h4>
                <div className="flex items-center gap-1 mt-1 text-sm text-muted-foreground">
                  <CalendarIcon className="h-3 w-3" />
                  {event.date}
                </div>
              </div>
              <Button size="sm" variant="outline">
                {event.action}
              </Button>
            </div>
          ))}
          <Link href="/dashboard/registered-events">
            <Button variant="link" className="w-full mt-3 text-primary">
              View All My Registered Events
            </Button>
          </Link>
          {registeredEvents.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">
              No registered events yet.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
