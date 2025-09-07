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
import { Badge } from "@/components/ui/badge";
import { SPOCSidebar } from "@/components/SPOCSidebar";
import {
  UploadIcon,
  DownloadIcon,
  CheckCircleIcon,
  AlertTriangleIcon,
} from "lucide-react";

export default function SPOCBulkManagementPage() {
  const uploadStatus = {
    total: 50,
    successful: 45,
    duplicates: 3,
    invalid: 2,
    message: "Upload completed with 3 duplicate emails detected and removed.",
  };

  return (
    <SidebarProvider>
      <SPOCSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Bulk Management</h1>
          <p className="text-muted-foreground mt-2">
            Upload participant lists and manage bulk operations.
          </p>
        </div>

        <div className="space-y-6">
          {/* Upload Section */}
          <Card>
            <CardHeader>
              <CardTitle>Bulk Participant Upload</CardTitle>
              <CardDescription>
                Upload approved participant email addresses via Excel or Google
                Sheet
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <UploadIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <div className="space-y-4">
                  <div>
                    <p className="text-lg font-medium">
                      Drag and drop your file here
                    </p>
                    <p className="text-sm text-muted-foreground">
                      or click to browse (Excel, CSV, Google Sheets compatible)
                    </p>
                  </div>
                  <Button variant="outline" className="mr-2">
                    <DownloadIcon className="h-4 w-4 mr-2" />
                    Download Template
                  </Button>
                  <Button>Browse Files</Button>
                </div>
              </div>

              <div className="mt-4">
                <h4 className="font-medium mb-2">Template Format:</h4>
                <p className="text-sm text-muted-foreground">
                  Required columns: Name, Email ID, Phone number, Org name,
                  Geographic location (state), Job Title, Associated donor
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Upload Status */}
          {uploadStatus && (
            <Card>
              <CardHeader>
                <CardTitle>Last Upload Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 mb-4">
                  <Badge className="bg-green-100 text-green-800">
                    <CheckCircleIcon className="h-3 w-3 mr-1" />
                    {uploadStatus.successful} Successful
                  </Badge>
                  <Badge className="bg-yellow-100 text-yellow-800">
                    <AlertTriangleIcon className="h-3 w-3 mr-1" />
                    {uploadStatus.duplicates} Duplicates
                  </Badge>
                  <Badge className="bg-red-100 text-red-800">
                    <AlertTriangleIcon className="h-3 w-3 mr-1" />
                    {uploadStatus.invalid} Invalid
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {uploadStatus.message}
                </p>
                <div className="mt-4 p-3 bg-blue-50 rounded">
                  <p className="text-sm text-blue-800">
                    <strong>Auto-check:</strong> Duplicate email entries were
                    detected and automatically removed. Invalid entries were
                    flagged for review.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Recent Uploads */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Uploads</CardTitle>
              <CardDescription>
                History of bulk participant uploads
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 border rounded">
                  <div>
                    <p className="font-medium">Q1 2024 Participant List</p>
                    <p className="text-sm text-muted-foreground">
                      Uploaded: Jan 15, 2024
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="secondary">150 users</Badge>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 border rounded">
                  <div>
                    <p className="font-medium">Marketing Team Update</p>
                    <p className="text-sm text-muted-foreground">
                      Uploaded: Dec 20, 2023
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="secondary">45 users</Badge>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}
