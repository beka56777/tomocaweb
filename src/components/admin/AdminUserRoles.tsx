 import { useState, useEffect } from "react";
 import { supabase } from "@/integrations/supabase/client";
 import { Button } from "@/components/ui/button";
 import { Input } from "@/components/ui/input";
 import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
 import { Badge } from "@/components/ui/badge";
 import { useToast } from "@/hooks/use-toast";
 import { Shield, UserPlus, Trash2, Search, Users } from "lucide-react";
 import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
 } from "@/components/ui/select";
 import {
   AlertDialog,
   AlertDialogAction,
   AlertDialogCancel,
   AlertDialogContent,
   AlertDialogDescription,
   AlertDialogFooter,
   AlertDialogHeader,
   AlertDialogTitle,
   AlertDialogTrigger,
 } from "@/components/ui/alert-dialog";
 
 interface UserWithRole {
   id: string;
   user_id: string;
   role: "admin" | "moderator" | "user";
   created_at: string;
   email?: string;
   display_name?: string;
 }
 
 export function AdminUserRoles() {
   const [users, setUsers] = useState<UserWithRole[]>([]);
   const [loading, setLoading] = useState(true);
   const [newUserEmail, setNewUserEmail] = useState("");
   const [newUserRole, setNewUserRole] = useState<"admin" | "moderator" | "user">("user");
   const [searchQuery, setSearchQuery] = useState("");
   const [isAdding, setIsAdding] = useState(false);
   const { toast } = useToast();
 
   useEffect(() => {
     fetchUsers();
   }, []);
 
   const fetchUsers = async () => {
     setLoading(true);
     
     // Get all user roles
     const { data: rolesData, error: rolesError } = await supabase
       .from("user_roles")
       .select("*")
       .order("created_at", { ascending: false });
 
     if (rolesError) {
       console.error("Error fetching roles:", rolesError);
       setLoading(false);
       return;
     }
 
     // Get profiles for display names
     const { data: profilesData } = await supabase
       .from("profiles")
       .select("user_id, display_name");
 
     const profilesMap = new Map(
       profilesData?.map((p) => [p.user_id, p.display_name]) || []
     );
 
     const usersWithInfo = rolesData.map((role) => ({
       ...role,
       display_name: profilesMap.get(role.user_id) || "Unknown User",
     }));
 
     setUsers(usersWithInfo);
     setLoading(false);
   };
 
   const handleAddUserRole = async () => {
     if (!newUserEmail.trim()) {
       toast({
         title: "Error",
         description: "Please enter a user email",
         variant: "destructive",
       });
       return;
     }
 
     setIsAdding(true);
 
     // Note: We can't directly query auth.users, so we need to find the user through profiles
     // The user must already exist in the system (have signed up)
     const { data: profile, error: profileError } = await supabase
       .from("profiles")
       .select("user_id, display_name")
       .ilike("display_name", newUserEmail)
       .maybeSingle();
 
     if (!profile) {
       // Try to add by checking if user exists via their display_name (email often used)
       toast({
         title: "User not found",
         description: "The user must sign up first before being assigned a role. The email/display name was not found.",
         variant: "destructive",
       });
       setIsAdding(false);
       return;
     }
 
     // Check if user already has this role
     const existingRole = users.find(
       (u) => u.user_id === profile.user_id && u.role === newUserRole
     );
 
     if (existingRole) {
       toast({
         title: "Role exists",
         description: "This user already has this role",
         variant: "destructive",
       });
       setIsAdding(false);
       return;
     }
 
     const { error } = await supabase.from("user_roles").insert({
       user_id: profile.user_id,
       role: newUserRole,
     });
 
     if (error) {
       toast({
         title: "Error",
         description: error.message,
         variant: "destructive",
       });
     } else {
       toast({
         title: "Success",
         description: `Added ${newUserRole} role to user`,
       });
       setNewUserEmail("");
       fetchUsers();
     }
 
     setIsAdding(false);
   };
 
   const handleRemoveRole = async (roleId: string) => {
     const { error } = await supabase
       .from("user_roles")
       .delete()
       .eq("id", roleId);
 
     if (error) {
       toast({
         title: "Error",
         description: error.message,
         variant: "destructive",
       });
     } else {
       toast({
         title: "Success",
         description: "Role removed successfully",
       });
       fetchUsers();
     }
   };
 
   const filteredUsers = users.filter(
     (user) =>
       user.display_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
       user.role.toLowerCase().includes(searchQuery.toLowerCase())
   );
 
   const getRoleBadgeVariant = (role: string) => {
     switch (role) {
       case "admin":
         return "destructive";
       case "moderator":
         return "default";
       default:
         return "secondary";
     }
   };
 
   return (
     <div className="space-y-6">
       {/* Add New Role */}
       <Card className="bg-card/50 border-border">
         <CardHeader>
           <CardTitle className="flex items-center gap-2">
             <UserPlus className="w-5 h-5 text-primary" />
             Add User Role
           </CardTitle>
           <CardDescription>
             Assign admin or moderator roles to existing users. Users must have signed up first.
           </CardDescription>
         </CardHeader>
         <CardContent>
           <div className="flex flex-col sm:flex-row gap-4">
             <Input
               placeholder="User display name or email..."
               value={newUserEmail}
               onChange={(e) => setNewUserEmail(e.target.value)}
               className="flex-1"
             />
             <Select
               value={newUserRole}
               onValueChange={(value: "admin" | "moderator" | "user") =>
                 setNewUserRole(value)
               }
             >
               <SelectTrigger className="w-full sm:w-40">
                 <SelectValue />
               </SelectTrigger>
               <SelectContent>
                 <SelectItem value="admin">Admin</SelectItem>
                 <SelectItem value="moderator">Moderator</SelectItem>
                 <SelectItem value="user">User</SelectItem>
               </SelectContent>
             </Select>
             <Button onClick={handleAddUserRole} disabled={isAdding}>
               {isAdding ? "Adding..." : "Add Role"}
             </Button>
           </div>
         </CardContent>
       </Card>
 
       {/* User Roles List */}
       <Card className="bg-card/50 border-border">
         <CardHeader>
           <div className="flex flex-col sm:flex-row justify-between gap-4">
             <div>
               <CardTitle className="flex items-center gap-2">
                 <Shield className="w-5 h-5 text-primary" />
                 User Roles
               </CardTitle>
               <CardDescription>
                 Manage user permissions and access levels
               </CardDescription>
             </div>
             <div className="relative w-full sm:w-64">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
               <Input
                 placeholder="Search users..."
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="pl-9"
               />
             </div>
           </div>
         </CardHeader>
         <CardContent>
           {loading ? (
             <div className="space-y-4">
               {[...Array(3)].map((_, i) => (
                 <div
                   key={i}
                   className="h-16 bg-secondary/30 rounded-lg animate-pulse"
                 />
               ))}
             </div>
           ) : filteredUsers.length === 0 ? (
             <div className="text-center py-12">
               <Users className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
               <h3 className="font-medium mb-2">No users found</h3>
               <p className="text-sm text-muted-foreground">
                 {searchQuery
                   ? "Try a different search term"
                   : "No user roles have been assigned yet"}
               </p>
             </div>
           ) : (
             <div className="space-y-3">
               {filteredUsers.map((user) => (
                 <div
                   key={user.id}
                   className="flex items-center justify-between p-4 bg-secondary/20 rounded-lg border border-border/50"
                 >
                   <div className="flex items-center gap-4">
                     <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                       <Shield className="w-5 h-5 text-primary" />
                     </div>
                     <div>
                       <p className="font-medium">{user.display_name}</p>
                       <p className="text-xs text-muted-foreground">
                         Added {new Date(user.created_at).toLocaleDateString()}
                       </p>
                     </div>
                   </div>
                   <div className="flex items-center gap-3">
                     <Badge variant={getRoleBadgeVariant(user.role)}>
                       {user.role}
                     </Badge>
                     <AlertDialog>
                       <AlertDialogTrigger asChild>
                         <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                           <Trash2 className="w-4 h-4" />
                         </Button>
                       </AlertDialogTrigger>
                       <AlertDialogContent>
                         <AlertDialogHeader>
                           <AlertDialogTitle>Remove Role</AlertDialogTitle>
                           <AlertDialogDescription>
                             Are you sure you want to remove the {user.role} role from this user? 
                             This action cannot be undone.
                           </AlertDialogDescription>
                         </AlertDialogHeader>
                         <AlertDialogFooter>
                           <AlertDialogCancel>Cancel</AlertDialogCancel>
                           <AlertDialogAction
                             onClick={() => handleRemoveRole(user.id)}
                             className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                           >
                             Remove
                           </AlertDialogAction>
                         </AlertDialogFooter>
                       </AlertDialogContent>
                     </AlertDialog>
                   </div>
                 </div>
               ))}
             </div>
           )}
         </CardContent>
       </Card>
     </div>
   );
 }