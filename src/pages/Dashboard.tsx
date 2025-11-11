import { Sidebar } from "@/components/admin/Sidebar";
import { Navbar } from "@/components/admin/Navbar";
import { StatCard } from "@/components/admin/StatCard";
import { Users, Truck, Recycle, Award, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const monthlyData = [
  { month: "Jan", waste: 120, users: 45 },
  { month: "Feb", waste: 150, users: 52 },
  { month: "Mar", waste: 180, users: 68 },
  { month: "Apr", waste: 220, users: 78 },
  { month: "May", waste: 280, users: 95 },
  { month: "Jun", waste: 350, users: 112 },
];

const recentActivities = [
  { user: "Sarah Johnson", action: "Registered as new user", time: "2 mins ago" },
  { user: "Mike Chen", action: "Collected 50kg of plastic", time: "15 mins ago" },
  { user: "Emma Wilson", action: "Redeemed 500 EcoPoints", time: "1 hour ago" },
  { user: "David Kumar", action: "Added new collector", time: "2 hours ago" },
];

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Navbar />
      
      <main className="ml-64 pt-16 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground font-medium">Welcome back! Here's what's happening today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Users" value="1,234" icon={Users} trend="+12% from last month" trendUp />
          <StatCard title="Total Collectors" value="89" icon={Truck} trend="+5% from last month" trendUp />
          <StatCard title="Waste Collected" value="350 kg" icon={Recycle} trend="+28% from last month" trendUp />
          <StatCard title="EcoPoints Issued" value="45,678" icon={Award} trend="+15% from last month" trendUp />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="p-7 shadow-card hover-lift glass-card border-border/50">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-foreground">
              <div className="w-10 h-10 rounded-xl bg-gradient-eco flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              Monthly Waste Collection
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={monthlyData}>
                <defs>
                  <linearGradient id="wasteGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px', fontWeight: 600 }} />
                <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px', fontWeight: 600 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "12px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                  }}
                />
                <Line type="monotone" dataKey="waste" stroke="hsl(var(--primary))" strokeWidth={3} fill="url(#wasteGradient)" dot={{ r: 4, fill: "hsl(var(--primary))" }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-7 shadow-card hover-lift glass-card border-border/50">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-foreground">
              <div className="w-10 h-10 rounded-xl bg-gradient-eco flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              User Growth
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthlyData}>
                <defs>
                  <linearGradient id="userGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={1}/>
                    <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0.6}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px', fontWeight: 600 }} />
                <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px', fontWeight: 600 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "12px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                  }}
                />
                <Bar dataKey="users" fill="url(#userGradient)" radius={[12, 12, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <Card className="p-7 shadow-card glass-card border-border/50">
          <h3 className="text-lg font-bold mb-6 text-foreground">Recent Activities</h3>
          <div className="space-y-3">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center gap-4 p-4 rounded-xl hover:bg-gradient-glow hover-lift cursor-pointer border border-transparent hover:border-border/50 transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-gradient-eco flex-shrink-0 shadow-md" />
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{activity.user}</p>
                  <p className="text-sm text-muted-foreground">{activity.action}</p>
                </div>
                <span className="text-xs text-muted-foreground font-medium">{activity.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Dashboard;
