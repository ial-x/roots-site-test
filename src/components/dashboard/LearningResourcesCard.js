import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BookOpenIcon,
  FileTextIcon,
  PlayIcon,
  DownloadIcon,
} from "lucide-react";
import Link from "next/link";

const learningResources = [
  {
    id: 1,
    title: "Leadership Presentation Slides",
    event: "Leadership Workshop",
    type: "PDF",
    icon: FileTextIcon,
  },
  {
    id: 2,
    title: "Team Building Session Recording",
    event: "Team Building Seminar",
    type: "Video",
    icon: PlayIcon,
  },
  {
    id: 3,
    title: "Communication Guide",
    event: "Communication Skills Training",
    type: "PDF",
    icon: FileTextIcon,
  },
];

export function LearningResourcesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpenIcon className="h-5 w-5" />
          My Learning Resources
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {learningResources.map((resource) => (
            <div
              key={resource.id}
              className="flex items-center justify-between p-4 border rounded-lg"
            >
              <div className="flex items-center gap-3 flex-1">
                <resource.icon className="h-5 w-5 text-muted-foreground" />
                <div>
                  <h4 className="font-medium text-sm">{resource.title}</h4>
                  <p className="text-xs text-muted-foreground">
                    {resource.event} • {resource.type}
                  </p>
                </div>
              </div>
              <Button size="sm" variant="outline">
                {resource.type === "Video" ? (
                  <>
                    <PlayIcon className="h-3 w-3 mr-1" />
                    Watch
                  </>
                ) : (
                  <>
                    <DownloadIcon className="h-3 w-3 mr-1" />
                    Download
                  </>
                )}
              </Button>
            </div>
          ))}
          <Link href="/dashboard/learning-resources">
            <Button variant="link" className="w-full mt-3">
              View All Resources
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
