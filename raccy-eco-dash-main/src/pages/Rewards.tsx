import { Sidebar } from "@/components/admin/Sidebar";
import { Navbar } from "@/components/admin/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X } from "lucide-react";

const rewards = [
  { id: 1, user: "Sarah Johnson", earned: 1200, redeemed: 500, pending: 0, status: "Active" },
  { id: 2, user: "Mike Chen", earned: 2500, redeemed: 1000, pending: 500, status: "Pending" },
  { id: 3, user: "Emma Wilson", earned: 800, redeemed: 300, pending: 0, status: "Active" },
  { id: 4, user: "David Kumar", earned: 3200, redeemed: 2000, pending: 800, status: "Pending" },
  { id: 5, user: "Lisa Anderson", earned: 1500, redeemed: 600, pending: 0, status: "Active" },
];

const Rewards = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Navbar />
      
      <main className="ml-64 pt-16 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">EcoPoints & Rewards</h1>
          <p className="text-muted-foreground font-medium">Manage user rewards and redemptions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-7 shadow-card hover-lift glass-card border-border/50 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <p className="text-sm text-muted-foreground mb-2 font-semibold relative z-10">Total Points Issued</p>
            <p className="text-4xl font-bold text-foreground relative z-10">45,678</p>
          </Card>
          <Card className="p-7 shadow-card hover-lift glass-card border-border/50 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <p className="text-sm text-muted-foreground mb-2 font-semibold relative z-10">Points Redeemed</p>
            <p className="text-4xl font-bold text-foreground relative z-10">12,450</p>
          </Card>
          <Card className="p-7 shadow-card hover-lift glass-card border-border/50 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <p className="text-sm text-muted-foreground mb-2 font-semibold relative z-10">Pending Approvals</p>
            <p className="text-4xl font-bold text-foreground relative z-10">1,300</p>
          </Card>
        </div>

        <Card className="p-7 shadow-card glass-card border-border/50">
          <h3 className="text-lg font-bold mb-6 text-foreground">Transactions</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="text-left py-4 px-4 font-bold text-foreground">User</th>
                  <th className="text-left py-4 px-4 font-bold text-foreground">Earned</th>
                  <th className="text-left py-4 px-4 font-bold text-foreground">Redeemed</th>
                  <th className="text-left py-4 px-4 font-bold text-foreground">Pending</th>
                  <th className="text-left py-4 px-4 font-bold text-foreground">Status</th>
                  <th className="text-left py-4 px-4 font-bold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rewards.map((reward) => (
                  <tr key={reward.id} className="border-b border-border hover:bg-gradient-glow transition-all duration-300 group">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-full bg-gradient-eco shadow-md group-hover:shadow-glow transition-all duration-300" />
                        <span className="font-semibold text-foreground">{reward.user}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-foreground font-bold text-lg">{reward.earned}</td>
                    <td className="py-4 px-4 text-muted-foreground font-semibold">{reward.redeemed}</td>
                    <td className="py-4 px-4 text-foreground font-bold text-lg">{reward.pending}</td>
                    <td className="py-4 px-4">
                      <Badge variant={reward.status === "Active" ? "default" : "secondary"} className="font-semibold">
                        {reward.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      {reward.status === "Pending" ? (
                        <div className="flex items-center gap-2">
                          <Button size="sm" className="bg-gradient-eco hover:opacity-90 shadow-md glow-effect font-semibold rounded-xl">
                            <Check className="w-4 h-4 mr-1" />
                            Approve
                          </Button>
                          <Button size="sm" variant="destructive" className="font-semibold rounded-xl">
                            <X className="w-4 h-4 mr-1" />
                            Reject
                          </Button>
                        </div>
                      ) : (
                        <span className="text-sm text-muted-foreground font-medium">No action needed</span>
                      )}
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

export default Rewards;
