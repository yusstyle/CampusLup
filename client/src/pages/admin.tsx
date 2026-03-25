import { useState } from "react";
import { Plus, Users, Building2, BookOpen, Shield } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Admin() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("universities");

  // Check if user is admin
  if (user?.role !== "admin") {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-12 h-12 text-destructive/50 mx-auto mb-4" />
          <h1 className="text-2xl font-bold font-display">Access Denied</h1>
          <p className="text-muted-foreground mt-2">You do not have permission to access the admin dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-6 w-full">
      <div className="mb-8">
        <h1 className="text-4xl font-display font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">Manage institutions, users, and platform settings</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 mb-8 w-full">
          <TabsTrigger value="universities" className="flex items-center gap-2">
            <Building2 className="w-4 h-4" />
            <span className="hidden sm:inline">Universities</span>
          </TabsTrigger>
          <TabsTrigger value="faculties" className="flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">Faculties</span>
          </TabsTrigger>
          <TabsTrigger value="departments" className="flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">Departments</span>
          </TabsTrigger>
          <TabsTrigger value="users" className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">Users</span>
          </TabsTrigger>
          <TabsTrigger value="verification" className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            <span className="hidden sm:inline">Verify</span>
          </TabsTrigger>
        </TabsList>

        {/* Universities Tab */}
        <TabsContent value="universities" className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <h2 className="text-2xl font-bold font-display">Universities</h2>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="rounded-xl">
                  <Plus className="w-4 h-4 mr-2" /> Add University
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add University</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label>Name *</Label>
                    <Input placeholder="University name" />
                  </div>
                  <div className="grid gap-2">
                    <Label>Description</Label>
                    <Input placeholder="Brief description" />
                  </div>
                  <Button className="mt-2 rounded-xl">Add University</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>University of Lagos</CardTitle>
                <CardDescription>Nigeria</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Premier research institution</p>
                <Button variant="outline" size="sm" className="rounded-lg">
                  Edit
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Faculties Tab */}
        <TabsContent value="faculties" className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <h2 className="text-2xl font-bold font-display">Faculties</h2>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="rounded-xl">
                  <Plus className="w-4 h-4 mr-2" /> Add Faculty
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Faculty</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label>University</Label>
                    <select className="border rounded-lg px-3 py-2">
                      <option>Select University</option>
                    </select>
                  </div>
                  <div className="grid gap-2">
                    <Label>Name *</Label>
                    <Input placeholder="Faculty name" />
                  </div>
                  <Button className="mt-2 rounded-xl">Add Faculty</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Faculty of Science</CardTitle>
              <CardDescription>University of Lagos</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" size="sm" className="rounded-lg">
                Manage Departments
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Departments Tab */}
        <TabsContent value="departments" className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <h2 className="text-2xl font-bold font-display">Departments</h2>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="rounded-xl">
                  <Plus className="w-4 h-4 mr-2" /> Add Department
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Department</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label>Faculty</Label>
                    <select className="border rounded-lg px-3 py-2">
                      <option>Select Faculty</option>
                    </select>
                  </div>
                  <div className="grid gap-2">
                    <Label>Name *</Label>
                    <Input placeholder="Department name" />
                  </div>
                  <Button className="mt-2 rounded-xl">Add Department</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Computer Science</CardTitle>
              <CardDescription>Faculty of Science</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Edit or manage this department</p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-4">
          <h2 className="text-2xl font-bold font-display mb-4">User Management</h2>
          <div className="overflow-x-auto w-full">
            <table className="min-w-full text-xs sm:text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3 font-semibold">Name</th>
                  <th className="text-left p-3 font-semibold">Email</th>
                  <th className="text-left p-3 font-semibold">Role</th>
                  <th className="text-left p-3 font-semibold">Institution</th>
                  <th className="text-left p-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="p-3">Yusuf Hussaini</td>
                  <td className="p-3">yusufhussaini0904@gmail.com</td>
                  <td className="p-3">
                    <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">Student</span>
                  </td>
                  <td className="p-3">University of Lagos</td>
                  <td className="p-3">
                    <Button variant="outline" size="sm" className="rounded-lg">
                      Edit
                    </Button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* Verification Tab */}
        <TabsContent value="verification" className="space-y-4">
          <h2 className="text-2xl font-bold font-display mb-4">Pending Verifications</h2>
          <Card>
            <CardHeader>
              <CardTitle>No pending verifications</CardTitle>
              <CardDescription>All users are verified</CardDescription>
            </CardHeader>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
