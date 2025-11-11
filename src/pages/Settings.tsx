import { Sidebar } from "@/components/admin/Sidebar";
import { Navbar } from "@/components/admin/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LogOut, Save } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Settings = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Navbar />
      
      <main className="ml-64 pt-16 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Settings</h1>
          <p className="text-muted-foreground font-medium">Manage your account and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-7 shadow-card glass-card border-border/50">
            <h3 className="text-lg font-bold mb-6 text-foreground">Profile Information</h3>
            <div className="space-y-5">
              <div className="flex justify-center mb-6">
                <div className="w-28 h-28 rounded-full bg-gradient-eco shadow-glow" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="name" className="font-semibold">Full Name</Label>
                <Input id="name" defaultValue="Admin User" className="h-11 border-2 rounded-xl" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="font-semibold">Email</Label>
                <Input id="email" type="email" defaultValue="admin@raccy.com" className="h-11 border-2 rounded-xl" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role" className="font-semibold">Role</Label>
                <Input id="role" defaultValue="Administrator" disabled className="h-11 border-2 rounded-xl" />
              </div>

              <Button className="w-full bg-gradient-eco hover:opacity-90 h-11 shadow-md glow-effect font-semibold rounded-xl">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </Card>

          <div className="space-y-6">
            <Card className="p-7 shadow-card glass-card border-border/50">
              <h3 className="text-lg font-bold mb-6 text-foreground">Security</h3>
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="current-password" className="font-semibold">Current Password</Label>
                  <Input id="current-password" type="password" className="h-11 border-2 rounded-xl" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="new-password" className="font-semibold">New Password</Label>
                  <Input id="new-password" type="password" className="h-11 border-2 rounded-xl" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirm-password" className="font-semibold">Confirm Password</Label>
                  <Input id="confirm-password" type="password" className="h-11 border-2 rounded-xl" />
                </div>

                <Button className="w-full bg-gradient-eco hover:opacity-90 h-11 shadow-md glow-effect font-semibold rounded-xl">
                  Update Password
                </Button>
              </div>
            </Card>

            <Card className="p-7 shadow-card glass-card border-border/50">
              <h3 className="text-lg font-bold mb-6 text-foreground">Preferences</h3>
              <div className="space-y-5">
                <div className="flex items-center justify-between p-4 rounded-xl hover:bg-gradient-glow transition-all duration-300">
                  <div>
                    <p className="font-semibold text-foreground">Email Notifications</p>
                    <p className="text-sm text-muted-foreground font-medium">Receive updates via email</p>
                  </div>
                  <Button variant="outline" size="sm" className="rounded-xl border-2 font-semibold">Enable</Button>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl hover:bg-gradient-glow transition-all duration-300">
                  <div>
                    <p className="font-semibold text-foreground">Theme</p>
                    <p className="text-sm text-muted-foreground font-medium">Current: Light Mode</p>
                  </div>
                  <Button variant="outline" size="sm" className="rounded-xl border-2 font-semibold">Toggle</Button>
                </div>
              </div>
            </Card>

            <Card className="p-7 shadow-card glass-card border-destructive/50 bg-destructive/5">
              <h3 className="text-lg font-bold mb-4 text-foreground">Danger Zone</h3>
              <Button 
                variant="destructive" 
                className="w-full h-11 shadow-md font-semibold rounded-xl"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;
