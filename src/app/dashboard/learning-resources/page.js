"use client";

import { useState } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  XIcon,
  FileTextIcon,
  PlayIcon,
  MicIcon,
  WrenchIcon,
  ClockIcon,
} from "lucide-react";
import Image from "next/image";

const contentTypes = [
  { label: "All", icon: null, value: "all" },
  { label: "PDF/Read", icon: FileTextIcon, value: "pdf" },
  { label: "Video", icon: PlayIcon, value: "video" },
  { label: "Audio", icon: MicIcon, value: "audio" },
  { label: "Toolkit", icon: WrenchIcon, value: "toolkit" },
];

const skillFilters = [
  "ECOSYSTEM MANAGEMENT",
  "INSTITUTION BUILDING",
  "TEAM MANAGEMENT",
  "PERSONAL MASTERY",
];

const levelFilters = ["Basic", "Advanced"];
const durationFilters = [
  "0 - 5 Mins",
  "6 - 10 mins",
  "11 - 15 mins",
  "Above 15 min+",
];

const resources = [
  {
    id: 1,
    title: "Fixed vs Growth Mindset: 15 Key Differences You Need to Know",
    type: "Video",
    duration: "11 - 15 mins",
    skill: "PERSONAL MASTERY",
    level: "Advanced",
    thumbnail: "/resources/mindset.webp",
    icon: PlayIcon,
  },
  {
    id: 2,
    title: "Systems Thinking - A Way to Maximize Programme Effectiveness",
    type: "PDF/Read",
    duration: "Above 15 min+",
    skill: "ECOSYSTEM MANAGEMENT",
    level: "Basic",
    thumbnail: "/resources/systems.webp",
    icon: FileTextIcon,
  },
  {
    id: 3,
    title: "10 Minute Meditation For Stress",
    type: "Audio",
    duration: "6 - 10 mins",
    skill: "PERSONAL MASTERY",
    level: "Basic",
    thumbnail: "/resources/meditation.webp",
    icon: MicIcon,
  },
  {
    id: 4,
    title: "Team Leadership Toolkit",
    type: "Toolkit",
    duration: "Above 15 min+",
    skill: "TEAM MANAGEMENT",
    level: "Advanced",
    thumbnail: "/resources/toolkit.webp",
    icon: WrenchIcon,
  },
  {
    id: 5,
    title: "Building Effective Institutions: Step by Step Guide",
    type: "Video",
    duration: "0 - 5 Mins",
    skill: "INSTITUTION BUILDING",
    level: "Basic",
    thumbnail: "/resources/institution.webp",
    icon: PlayIcon,
  },
  {
    id: 6,
    title: "Advanced Project Management Techniques",
    type: "PDF/Read",
    duration: "11 - 15 mins",
    skill: "TEAM MANAGEMENT",
    level: "Advanced",
    thumbnail: "/resources/project.webp",
    icon: FileTextIcon,
  },
];

export default function DashboardLearningResourcesPage() {
  const [selectedContentType, setSelectedContentType] = useState("all");
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [selectedDurations, setSelectedDurations] = useState([]);

  const clearAllFilters = () => {
    setSelectedSkills([]);
    setSelectedLevels([]);
    setSelectedDurations([]);
  };

  const toggleSkill = (skill) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const toggleLevel = (level) => {
    setSelectedLevels((prev) =>
      prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]
    );
  };

  const toggleDuration = (duration) => {
    setSelectedDurations((prev) =>
      prev.includes(duration)
        ? prev.filter((d) => d !== duration)
        : [...prev, duration]
    );
  };

  const filteredResources = resources.filter((resource) => {
    if (
      selectedContentType !== "all" &&
      resource.type.toLowerCase().replace("/", "").replace("/read", "") !==
        selectedContentType
    ) {
      return false;
    }
    if (selectedSkills.length > 0 && !selectedSkills.includes(resource.skill)) {
      return false;
    }
    if (selectedLevels.length > 0 && !selectedLevels.includes(resource.level)) {
      return false;
    }
    if (
      selectedDurations.length > 0 &&
      !selectedDurations.includes(resource.duration)
    ) {
      return false;
    }
    return true;
  });

  return (
    <SidebarProvider>
      <AppSidebar />
      <div className="flex h-screen">
        {/* Fixed Left Sidebar - Filters */}
        <aside className="w-80 border-r bg-gray-50/50 p-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Filter</h2>
            <Button variant="link" size="sm" onClick={clearAllFilters}>
              Clear All
            </Button>
          </div>

          {/* Skill Filters */}
          <div className="mb-6">
            <h3 className="font-medium mb-3 text-sm text-gray-600 uppercase tracking-wide">
              Skill Filters
            </h3>
            <div className="flex flex-wrap gap-2">
              {skillFilters.map((skill) => (
                <Button
                  key={skill}
                  variant={
                    selectedSkills.includes(skill) ? "default" : "outline"
                  }
                  size="sm"
                  onClick={() => toggleSkill(skill)}
                  className="text-xs"
                >
                  {skill}
                </Button>
              ))}
            </div>
          </div>

          {/* Level Filters */}
          <div className="mb-6">
            <h3 className="font-medium mb-3 text-sm text-gray-600 uppercase tracking-wide">
              Level Filters
            </h3>
            <div className="space-y-3">
              {levelFilters.map((level) => (
                <div key={level} className="flex items-center space-x-2">
                  <Checkbox
                    id={`level-${level}`}
                    checked={selectedLevels.includes(level)}
                    onCheckedChange={() => toggleLevel(level)}
                  />
                  <label
                    htmlFor={`level-${level}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {level}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Duration Filters */}
          <div className="mb-6">
            <h3 className="font-medium mb-3 text-sm text-gray-600 uppercase tracking-wide">
              Duration Filters
            </h3>
            <div className="space-y-3">
              {durationFilters.map((duration) => (
                <div key={duration} className="flex items-center space-x-2">
                  <Checkbox
                    id={`duration-${duration}`}
                    checked={selectedDurations.includes(duration)}
                    onCheckedChange={() => toggleDuration(duration)}
                  />
                  <label
                    htmlFor={`duration-${duration}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {duration}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold">My Learning Resources</h1>
            <p className="text-muted-foreground mt-2">
              Access materials from events you've attended.
            </p>
          </div>

          {/* Content Type Tabs */}
          <div className="flex gap-2 mb-6 border-b">
            {contentTypes.map((type) => (
              <Button
                key={type.value}
                variant={
                  selectedContentType === type.value ? "default" : "ghost"
                }
                size="sm"
                onClick={() => setSelectedContentType(type.value)}
                className="flex items-center gap-2"
              >
                {type.icon && <type.icon className="h-4 w-4" />}
                {type.label}
              </Button>
            ))}
          </div>

          {/* Resources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((resource) => (
              <div
                key={resource.id}
                className="bg-white rounded-lg shadow-sm border overflow-hidden hover:shadow-md transition-shadow"
              >
                {/* Image Thumbnail */}
                <div className="relative h-48 bg-gray-200">
                  <Image
                    src={resource.thumbnail}
                    alt={resource.title}
                    fill
                    className="object-cover"
                    onError={(e) => {
                      e.target.src = "/resources/placeholder.webp";
                    }}
                  />
                  <div className="absolute top-3 left-3">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                      <resource.icon className="h-4 w-4" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-semibold text-sm mb-2 line-clamp-2">
                    {resource.title}
                  </h3>

                  <div className="flex items-center gap-3 mb-3">
                    <Badge variant="secondary" className="text-xs">
                      {resource.skill}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {resource.level}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <ClockIcon className="h-3 w-3" />
                      {resource.duration}
                    </div>
                    <Button size="sm" variant="outline">
                      Access
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredResources.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No resources found matching your filters.
              </p>
              <Button
                variant="outline"
                onClick={clearAllFilters}
                className="mt-4"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </main>
      </div>
    </SidebarProvider>
  );
}
