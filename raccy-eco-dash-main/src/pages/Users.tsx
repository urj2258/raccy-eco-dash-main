import { Sidebar } from "@/components/admin/Sidebar";
import { Navbar } from "@/components/admin/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Edit, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const users = [
  { id: 1, name: "Sarah Johnson", email: "sarah@email.com", type: "Household", status: "Active" },
  { id: 2, name: "Mike Chen", email: "mike@email.com", type: "Seller", status: "Active" },
  { id: 3, name: "Emma Wilson", email: "emma@email.com", type: "Household", status: "Active" },
  { id: 4, name: "David Kumar", email: "david@email.com", type: "Seller", status: "Inactive" },
  { id: 5, name: "Lisa Anderson", email: "lisa@email.com", type: "Household", status: "Active" },
];

const Users = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Navbar />
      
      <main className="ml-64 pt-16 p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Users</h1>
            <p className="text-muted-foreground font-medium">Manage platform users</p>
          </div>
          <Button className="bg-gradient-eco hover:opacity-90 shadow-md glow-effect h-11 px-6 font-semibold">
            <Plus className="w-4 h-4 mr-2" />
            Add User
          </Button>
        </div>

        <Card className="p-7 shadow-card glass-card border-border/50">
          <div className="mb-6 flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input placeholder="Search users..." className="pl-11 h-11 border-2 focus:border-primary rounded-xl" />
            </div>
            <select className="px-4 py-2.5 h-11 border-2 border-border rounded-xl bg-background text-foreground font-medium focus:border-primary outline-none transition-all">
              <option>All Types</option>
              <option>Household</option>
              <option>Seller</option>
            </select>
            <select className="px-4 py-2.5 h-11 border-2 border-border rounded-xl bg-background text-foreground font-medium focus:border-primary outline-none transition-all">
              <option>All Status</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="text-left py-4 px-4 font-bold text-foreground">Name</th>
                  <th className="text-left py-4 px-4 font-bold text-foreground">Email</th>
                  <th className="text-left py-4 px-4 font-bold text-foreground">Type</th>
                  <th className="text-left py-4 px-4 font-bold text-foreground">Status</th>
                  <th className="text-left py-4 px-4 font-bold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-border hover:bg-gradient-glow transition-all duration-300 group">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-full bg-gradient-eco shadow-md group-hover:shadow-glow transition-all duration-300" />
                        <span className="font-semibold text-foreground">{user.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-muted-foreground font-medium">{user.email}</td>
                    <td className="py-4 px-4">
                      <Badge variant="outline" className="font-semibold">{user.type}</Badge>
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant={user.status === "Active" ? "default" : "secondary"} className="font-semibold">
                        {user.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="rounded-xl hover:bg-primary/10 hover:text-primary">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="rounded-xl hover:bg-destructive/10 hover:text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Users;
