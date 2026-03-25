import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { User, Settings } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useUpdateProfile } from "@/hooks/use-users";
import { updateUserSchema, type UpdateUserRequest } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function Profile() {
  const { user } = useAuth();
  const updateProfile = useUpdateProfile();
  const { toast } = useToast();

  const form = useForm<UpdateUserRequest>({
    resolver: zodResolver(updateUserSchema),
    defaultValues: {
      bio: "",
      department: "",
      role: "student",
      availableForSocial: false,
    }
  });

  useEffect(() => {
    if (user) {
      form.reset({
        bio: user.bio || "",
        department: user.department || "",
        role: user.role || "student",
        availableForSocial: user.availableForSocial || false,
      });
    }
  }, [user, form]);

  const onSubmit = (data: UpdateUserRequest) => {
    updateProfile.mutate(data, {
      onSuccess: () => {
        toast({ title: "Profile updated successfully", variant: "default" });
      },
      onError: (err) => {
        toast({ title: "Error updating profile", description: err.message, variant: "destructive" });
      }
    });
  };

  if (!user) return null;

  return (
    <div className="max-w-3xl mx-auto py-10 px-6 w-full">
      <div className="mb-10">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <Settings className="text-primary w-8 h-8" />
          Profile Settings
        </h1>
        <p className="text-muted-foreground">Manage your identity and preferences on CampusLoop.</p>
      </div>

      <div className="bg-card rounded-3xl border border-border/50 shadow-sm overflow-hidden mb-8">
        <div className="h-32 bg-gradient-to-r from-primary/80 to-primary w-full"></div>
        <div className="px-8 pb-8 relative">
          <div className="flex justify-between items-end mb-8 -mt-16 relative z-10">
            <Avatar className="w-32 h-32 border-4 border-card shadow-lg bg-card">
              <AvatarImage src={user.profileImageUrl || undefined} />
              <AvatarFallback className="text-4xl bg-secondary text-secondary-foreground font-display font-bold">
                {user.firstName?.charAt(0)}{user.lastName?.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="text-right pb-2">
              <h2 className="text-2xl font-bold font-display">{user.firstName} {user.lastName}</h2>
              <p className="text-muted-foreground">{user.email}</p>
            </div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 max-w-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="department"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-semibold text-foreground">Department / Major</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Computer Science" className="h-12 bg-secondary/20 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-semibold text-foreground">Role</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="h-12 bg-secondary/20 rounded-xl">
                            <SelectValue placeholder="Select a role" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="student">Student</SelectItem>
                          <SelectItem value="lecturer">Lecturer</SelectItem>
                          <SelectItem value="faculty">Faculty / Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="bio"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-semibold text-foreground">Bio</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Tell the campus a bit about yourself..." 
                        className="resize-none min-h-[120px] bg-secondary/20 rounded-xl"
                        {...field} 
                      />
                    </FormControl>
                    <FormDescription>Shown on your social connect card.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="bg-secondary/30 rounded-2xl p-6 border border-border/50">
                <FormField
                  control={form.control}
                  name="availableForSocial"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg">
                      <div className="space-y-1 mr-4">
                        <FormLabel className="text-lg font-bold font-display text-foreground flex items-center gap-2">
                          <User className="w-5 h-5 text-primary" />
                          Social Connect
                        </FormLabel>
                        <FormDescription className="text-[15px]">
                          Make your profile visible in the Connect directory to meet new people.
                        </FormDescription>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="scale-125 data-[state=checked]:bg-green-500"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex justify-end pt-4 border-t border-border/50">
                <Button 
                  type="submit" 
                  size="lg" 
                  disabled={updateProfile.isPending}
                  className="rounded-xl px-8 shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all font-semibold"
                >
                  {updateProfile.isPending ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
