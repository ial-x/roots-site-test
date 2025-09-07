"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CalendarIcon,
  ClockIcon,
  UserIcon,
  UsersIcon,
  CheckCircleIcon,
  AlertCircleIcon,
} from "lucide-react";
import Link from "next/link";

export default function DashboardUpcomingEventsPage() {
  // Mock data with comprehensive event details
  const events = [
    {
      id: 1,
      title: "Leadership Workshop",
      date: "2024-09-25",
      time: "10:00 AM",
      speaker: "Dr. Sarah Johnson",
      speakerImage: "/placeholder-avatar.jpg",
      duration: "2 hours",
      totalSeats: 20,
      availableSeats: 8,
      waitlistCount: 0,
      isRegistered: false,
      description:
        "Enhance your leadership skills with proven strategies and techniques.",
    },
    {
      id: 2,
      title: "Team Building Seminar",
      date: "2024-10-02",
      time: "2:00 PM",
      speaker: "Mike Chen",
      speakerImage: "/placeholder-avatar.jpg",
      duration: "3 hours",
      totalSeats: 15,
      availableSeats: 0,
      waitlistCount: 3,
      isRegistered: true,
      description:
        "Build stronger teams through interactive exercises and workshops.",
    },
    {
      id: 3,
      title: "Communication Skills Training",
      date: "2024-10-10",
      time: "9:00 AM",
      speaker: "Prof. Emily Rodriguez",
      speakerImage: "/placeholder-avatar.jpg",
      duration: "2.5 hours",
      totalSeats: 30,
      availableSeats: 12,
      waitlistCount: 0,
      isRegistered: false,
      description:
        "Master effective communication techniques for personal and professional growth.",
    },
    {
      id: 4,
      title: "Project Management Fundamentals",
      date: "2024-10-15",
      time: "11:00 AM",
      speaker: "David Thompson",
      speakerImage: "/placeholder-avatar.jpg",
      duration: "4 hours",
      totalSeats: 25,
      availableSeats: 0,
      waitlistCount: 7,
      isRegistered: false,
      description:
        "Learn essential project management methodologies and tools.",
    },
    {
      id: 5,
      title: "Innovation Workshop",
      date: "2024-10-22",
      time: "1:00 PM",
      speaker: "Lisa Park",
      speakerImage: "/placeholder-avatar.jpg",
      duration: "3 hours",
      totalSeats: 20,
      availableSeats: 5,
      waitlistCount: 0,
      isRegistered: false,
      description:
        "Discover creative thinking techniques and innovation strategies.",
    },
  ];

  const handleRegistration = (eventId) => {
    // This would integrate with your backend/API
    console.log(`Registering for event ${eventId}`);
    // Registration flow implemented
  };

  const handleWaitlist = (eventId) => {
    // This would integrate with your backend/API
    console.log(`Joining waitlist for event ${eventId}`);
    // Waitlist flow implemented
  };

  const getSeatStatus = (event) => {
    if (event.availableSeats === 0) {
      return { type: "full", text: "Full", color: "destructive" };
    } else if (event.availableSeats <= 5) {
      return { type: "limited", text: "Limited Seats", color: "secondary" };
    } else {
      return {
        type: "available",
        text: `${event.availableSeats} Available`,
        color: "default",
      };
    }
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Upcoming Events</h1>
          <p className="text-muted-foreground mt-2">
            Discover and register for upcoming training events and workshops.
          </p>
        </div>

        <div className="mb-6 p-3 bg-muted/30 rounded-lg border">
          <h3 className="text-xs font-medium mb-1 text-muted-foreground">
            Registration Notes:
          </h3>
          <ul className="text-xs text-muted-foreground space-y-0.5">
            <li>
              • Registration is open and free for all eligible participants
            </li>
            <li>
              • Auto-fill functionality will populate your details when you
              register
            </li>
            <li>
              • Join the waitlist if an event is full - we'll notify you if a
              spot opens up
            </li>
            <li>• Registered events are clearly highlighted in green</li>
          </ul>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => {
            const seatStatus = getSeatStatus(event);

            return (
              <Card
                key={event.id}
                className={`relative ${
                  event.isRegistered
                    ? "border-green-200 bg-green-50/50 ring-1 ring-green-200"
                    : ""
                } hover:shadow-lg transition-shadow`}
              >
                {/* Registration Status Badges */}
                {event.isRegistered && (
                  <div className="absolute top-2 right-2 z-10">
                    <Badge
                      variant="secondary"
                      className="bg-green-100 text-green-800"
                    >
                      <CheckCircleIcon className="w-3 h-3 mr-1" />
                      Registered
                    </Badge>
                  </div>
                )}

                {/* Waitlist Badge */}
                {event.availableSeats === 0 && !event.isRegistered && (
                  <div className="absolute top-2 right-2 z-10">
                    <Badge
                      variant="secondary"
                      className="bg-orange-100 text-orange-800"
                    >
                      <AlertCircleIcon className="w-3 h-3 mr-1" />
                      On Waitlist
                    </Badge>
                  </div>
                )}

                <CardHeader>
                  <div className="space-y-3">
                    <CardTitle className="text-lg leading-tight">
                      {event.title}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Avatar className="w-6 h-6">
                        <AvatarImage
                          src={event.speakerImage}
                          alt={event.speaker}
                        />
                        <AvatarFallback className="text-xs">
                          {event.speaker
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium text-muted-foreground">
                        {event.speaker}
                      </span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <CardDescription className="mb-4 text-sm leading-relaxed">
                    {event.description}
                  </CardDescription>

                  {/* Event Details */}
                  <div className="space-y-3 mb-5">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CalendarIcon className="w-4 h-4 flex-shrink-0" />
                      <span className="truncate">
                        {event.date} at {event.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <ClockIcon className="w-4 h-4 flex-shrink-0" />
                      <span>{event.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm">
                        <UsersIcon className="w-4 h-4 flex-shrink-0" />
                        <Badge variant={seatStatus.color} className="text-xs">
                          {seatStatus.text}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-4">
                    {event.isRegistered ? (
                      <Link href={`/dashboard/upcoming-events/${event.id}`}>
                        <Button variant="outline" className="w-full">
                          <CheckCircleIcon className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </Link>
                    ) : event.availableSeats === 0 ? (
                      event.id === 4 ? (
                        <Link href={`/dashboard/upcoming-events/${event.id}`}>
                          <Button
                            variant="default"
                            className="w-full bg-orange-600 hover:bg-orange-700"
                            onClick={() => handleWaitlist(event.id)}
                          >
                            Join Waitlist
                          </Button>
                        </Link>
                      ) : (
                        <div className="space-y-2">
                          <Link href={`/dashboard/upcoming-events/${event.id}`}>
                            <Button variant="outline" className="w-full">
                              Event Full
                            </Button>
                          </Link>
                          <Button
                            variant="default"
                            className="w-full bg-orange-600 hover:bg-orange-700"
                            onClick={() => handleWaitlist(event.id)}
                          >
                            Join Waitlist
                          </Button>
                        </div>
                      )
                    ) : (
                      <Link href={`/dashboard/upcoming-events/${event.id}`}>
                        <Button
                          className="w-full"
                          onClick={() => handleRegistration(event.id)}
                        >
                          <UserIcon className="w-4 h-4 mr-2" />
                          Register Now
                        </Button>
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </main>
    </SidebarProvider>
  );
}
