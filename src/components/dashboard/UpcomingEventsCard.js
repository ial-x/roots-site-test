import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CalendarIcon, UsersIcon, ClockIcon } from "lucide-react";
import Link from "next/link";

const upcomingEvents = [
  {
    id: 1,
    title: "Leadership Workshop",
    date: "2024-09-25",
    time: "10:00 AM",
    seats: 20,
    registered: false,
  },
  {
    id: 2,
    title: "Team Building Seminar",
    date: "2024-10-02",
    time: "2:00 PM",
    seats: 15,
    registered: true,
  },
  {
    id: 3,
    title: "Communication Skills Training",
    date: "2024-10-10",
    time: "9:00 AM",
    seats: 30,
    registered: false,
  },
];

export function UpcomingEventsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarIcon className="h-5 w-5" />
          Upcoming Events
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="flex items-center justify-between p-4 border rounded-lg"
            >
              <div className="flex-1">
                <h4 className="font-medium">{event.title}</h4>
                <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <CalendarIcon className="h-3 w-3" />
                    {event.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <ClockIcon className="h-3 w-3" />
                    {event.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <UsersIcon className="h-3 w-3" />
                    {event.seats} seats
                  </span>
                </div>
                {event.registered && (
                  <span className="text-xs text-green-600 mt-1 inline-block">
                    Registered
                  </span>
                )}
              </div>
              <Button size="sm">
                {event.registered ? "View Details" : "Register"}
              </Button>
            </div>
          ))}
          <Link href="/dashboard/upcoming-events">
            <Button variant="link" className="w-full mt-3 text-primary">
              View All Upcoming Events
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
