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
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { SPOCSidebar } from "@/components/SPOCSidebar";

export default function SPOCLearningProgressPage() {
  const participantsProgress = [
    {
      id: 1,
      name: "John Doe",
      email: "john@company.com",
      eventsCompleted: 4,
      totalEvents: 5,
      coursesCompleted: 12,
      totalCourses: 15,
      certificationsEarned: 3,
      lastLogin: "2024-01-15",
      streakDays: 7,
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@company.com",
      eventsCompleted: 3,
      totalEvents: 5,
      coursesCompleted: 8,
      totalCourses: 15,
      certificationsEarned: 1,
      lastLogin: "2024-01-10",
      streakDays: 3,
    },
    {
      id: 3,
      name: "Bob Johnson",
      email: "bob@company.com",
      eventsCompleted: 1,
      totalEvents: 5,
      coursesCompleted: 2,
      totalCourses: 15,
      certificationsEarned: 0,
      lastLogin: "2023-12-05",
      streakDays: 0,
    },
  ];

  return (
    <SidebarProvider>
      <SPOCSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Learning Progress Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Monitor participant learning journey and engagement metrics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                Organization Learning Stats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">65%</div>
              <p className="text-xs text-muted-foreground">
                Overall completion rate
              </p>
              <div className="mt-2 text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground">
                Certifications earned
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                Top Performers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">
                Participants with 80%+ completion
              </p>
              <div className="mt-2 text-2xl font-bold">7</div>
              <p className="text-xs text-muted-foreground">
                Active multi-day learners
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                Engagement Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">23</div>
              <p className="text-xs text-muted-foreground">
                Total courses enrolled
              </p>
              <div className="mt-2 text-2xl font-bold">45%</div>
              <p className="text-xs text-muted-foreground">
                Average attendance rate
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Individual Progress</h2>
          {participantsProgress.map((participant) => (
            <Card key={participant.id}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold">{participant.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {participant.email}
                    </p>
                    <div className="flex gap-2 mt-2">
                      <Badge variant="secondary">
                        {participant.eventsCompleted}/{participant.totalEvents}{" "}
                        Events
                      </Badge>
                      <Badge variant="secondary">
                        {participant.certificationsEarned} Certifications
                      </Badge>
                      <Badge variant="outline">
                        {participant.streakDays} Day Streak
                      </Badge>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Course Progress</span>
                      <span>
                        {participant.coursesCompleted}/
                        {participant.totalCourses}
                      </span>
                    </div>
                    <Progress
                      value={
                        (participant.coursesCompleted /
                          participant.totalCourses) *
                        100
                      }
                      className="h-2"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Event Participation</span>
                      <span>
                        {participant.eventsCompleted}/{participant.totalEvents}
                      </span>
                    </div>
                    <Progress
                      value={
                        (participant.eventsCompleted /
                          participant.totalEvents) *
                        100
                      }
                      className="h-2"
                    />
                  </div>
                </div>

                <div className="mt-4 text-xs text-muted-foreground">
                  Last login: {participant.lastLogin}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </SidebarProvider>
  );
}
