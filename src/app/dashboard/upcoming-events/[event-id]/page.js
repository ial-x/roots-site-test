"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  CalendarIcon,
  ClockIcon,
  UserIcon,
  UsersIcon,
  CheckCircleIcon,
  AlertCircleIcon,
  ArrowLeftIcon,
  CopyIcon,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function EventDetailPage() {
  const params = useParams();
  const eventId = parseInt(params["event-id"]);

  // Mock data - same as in upcoming-events page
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
      zoomLink: "https://zoom.us/j/123456789",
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

  const event = events.find((e) => e.id === eventId);

  if (!event) {
    return (
      <SidebarProvider>
        <AppSidebar />
        <main className="flex-1 p-6">
          <h1 className="text-2xl font-bold">Event Not Found</h1>
        </main>
      </SidebarProvider>
    );
  }

  const handleRegistration = () => {
    console.log(`Registering for event ${eventId}`);
    // Registration flow implemented
  };

  const handleWaitlist = () => {
    console.log(`Joining waitlist for event ${eventId}`);
    // Waitlist flow implemented
  };

  const getSeatStatus = () => {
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

  const seatStatus = getSeatStatus();

  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1 p-6">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/dashboard/upcoming-events">
            <Button variant="outline" className="flex items-center gap-2">
              <ArrowLeftIcon className="w-4 h-4" />
              Back to Events
            </Button>
          </Link>
        </div>

        {/* Event Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold">{event.title}</h1>
          <p className="text-muted-foreground mt-2">
            Event Details - {event.description}
          </p>
        </div>

        {/* Event Details Card */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-4">
              <Avatar className="w-12 h-12">
                <AvatarImage src={event.speakerImage} alt={event.speaker} />
                <AvatarFallback>
                  {event.speaker
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-xl">{event.speaker}</CardTitle>
                <CardDescription>Speaker</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5 text-muted-foreground" />
                  <span>
                    {event.date} at {event.time}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <ClockIcon className="w-5 h-5 text-muted-foreground" />
                  <span>{event.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <UsersIcon className="w-5 h-5 text-muted-foreground" />
                  <Badge variant={seatStatus.color}>
                    {event.totalSeats - event.availableSeats} /{" "}
                    {event.totalSeats} Registered
                  </Badge>
                </div>
                {event.waitlistCount > 0 && (
                  <div className="flex items-center gap-2">
                    <AlertCircleIcon className="w-5 h-5 text-orange-600" />
                    <span className="text-orange-600">
                      {event.waitlistCount} on Waitlist
                    </span>
                  </div>
                )}
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold">Event Summary</h3>
                <p className="text-sm text-muted-foreground">
                  {event.description}
                </p>
                <div className="flex gap-2">
                  {event.isRegistered && (
                    <Badge className="bg-green-100 text-green-800">
                      <CheckCircleIcon className="w-3 h-3 mr-1" />
                      You are Registered
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {event.isRegistered && event.zoomLink && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-semibold text-lg mb-2">Meeting Link</h3>
            <div className="flex items-center gap-2">
              <span className="text-sm bg-white px-2 py-1 rounded border flex-1">
                {event.zoomLink}
              </span>
              <Button
                size="sm"
                onClick={() => navigator.clipboard.writeText(event.zoomLink)}
              >
                <CopyIcon className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Action Section */}
        <div className="flex gap-4">
          {event.isRegistered ? (
            <Button
              variant="outline"
              disabled
              className="flex items-center gap-2"
            >
              <CheckCircleIcon className="w-4 h-4" />
              You Are Registered
            </Button>
          ) : event.availableSeats === 0 ? (
            <div className="flex gap-2">
              <Button variant="outline" disabled>
                Event Full
              </Button>
              <Button
                variant="default"
                className="bg-orange-600 hover:bg-orange-700"
                onClick={handleWaitlist}
              >
                Join Waitlist
              </Button>
            </div>
          ) : (
            <Button
              onClick={handleRegistration}
              className="flex items-center gap-2"
            >
              <UserIcon className="w-4 h-4" />
              Register Now
            </Button>
          )}
        </div>
      </main>
    </SidebarProvider>
  );
}
