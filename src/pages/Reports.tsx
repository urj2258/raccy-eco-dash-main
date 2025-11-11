import { Sidebar } from "@/components/admin/Sidebar";
import { Navbar } from "@/components/admin/Navbar";
import { Card } from "@/components/ui/card";
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Recycle, TrendingUp } from "lucide-react";

const monthlyWaste = [
  { month: "Jan", amount: 120 },
  { month: "Feb", amount: 150 },
  { month: "Mar", amount: 180 },
  { month: "Apr", amount: 220 },
  { month: "May", amount: 280 },
  { month: "Jun", amount: 350 },
];

const materialTypes = [
  { name: "Plastic", value: 35 },
  { name: "Paper", value: 25 },
  { name: "Metal", value: 20 },
  { name: "Glass", value: 15 },
  { name: "Other", value: 5 },
];

const topCollectors = [
  { name: "Chen Wei", pickups: 167 },
  { name: "John Smith", pickups: 145 },
  { name: "Maria Garcia", pickups: 132 },
  { name: "Sophie Laurent", pickups: 121 },
  { name: "Ahmed Hassan", pickups: 98 },
];

const COLORS = ['hsl(var(--primary))', 'hsl(var(--secondary))', '#f39c12', '#e74c3c', '#95a5a6'];

const Reports = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Navbar />
      
      <main className="ml-64 pt-16 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Reports & Analytics</h1>
          <p className="text-muted-foreground font-medium">View detailed statistics and insights</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card className="p-7 shadow-card hover-lift glass-card border-border/50">
            <h3 className="text-lg font-bold mb-6 text-foreground flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-eco flex items-center justify-center shadow-md">
                <Recycle className="w-5 h-5 text-white" />
              </div>
              Monthly Waste Collection (kg)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyWaste}>
                <defs>
                  <linearGradient id="wasteBarGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={1}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.6}/>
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
                <Bar dataKey="amount" fill="url(#wasteBarGradient)" radius={[12, 12, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-7 shadow-card hover-lift glass-card border-border/50">
            <h3 className="text-lg font-bold mb-6 text-foreground flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-eco flex items-center justify-center shadow-md">
                <PieChart className="w-5 h-5 text-white" />
              </div>
              Material Types Distribution (%)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={materialTypes}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={110}
                  fill="#8884d8"
                  dataKey="value"
                  style={{ fontWeight: 600 }}
                >
                  {materialTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ 
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "12px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                }} />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <Card className="p-7 shadow-card hover-lift glass-card border-border/50">
          <h3 className="text-lg font-bold mb-6 text-foreground flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-eco flex items-center justify-center shadow-md">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            Top Collectors Performance
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topCollectors} layout="vertical">
              <defs>
                <linearGradient id="collectorsGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.6}/>
                  <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px', fontWeight: 600 }} />
              <YAxis dataKey="name" type="category" stroke="hsl(var(--muted-foreground))" width={120} style={{ fontSize: '12px', fontWeight: 600 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "12px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                }}
              />
              <Bar dataKey="pickups" fill="url(#collectorsGradient)" radius={[0, 12, 12, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </main>
    </div>
  );
};

export default Reports;
