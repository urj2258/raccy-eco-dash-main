import { Sidebar } from "@/components/admin/Sidebar";
import { Navbar } from "@/components/admin/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Phone, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const collectors = [
  { id: 1, name: "John Smith", area: "Downtown", contact: "+1234567890", pickups: 145, rating: 4.8 },
  { id: 2, name: "Maria Garcia", area: "North Side", contact: "+1234567891", pickups: 132, rating: 4.9 },
  { id: 3, name: "Ahmed Hassan", area: "East District", contact: "+1234567892", pickups: 98, rating: 4.7 },
  { id: 4, name: "Chen Wei", area: "West End", contact: "+1234567893", pickups: 167, rating: 5.0 },
  { id: 5, name: "Sophie Laurent", area: "City Center", contact: "+1234567894", pickups: 121, rating: 4.6 },
];

const Collectors = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Navbar />
      
      <main className="ml-64 pt-16 p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Collectors</h1>
            <p className="text-muted-foreground font-medium">Manage waste collectors and their performance</p>
          </div>
          <Button className="bg-gradient-eco hover:opacity-90 shadow-md glow-effect h-11 px-6 font-semibold">
            <Plus className="w-4 h-4 mr-2" />
            Add Collector
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {collectors.map((collector) => (
            <Card key={collector.id} className="p-7 shadow-card hover-lift glass-card border-border/50 group">
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-gradient-eco shadow-md group-hover:shadow-glow transition-all duration-300" />
                  <div>
                    <h3 className="font-bold text-foreground text-lg">{collector.name}</h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground font-medium">
                      <MapPin className="w-4 h-4" />
                      {collector.area}
                    </div>
                  </div>
                </div>
                <Badge className="bg-gradient-eco text-white border-0 shadow-md font-bold px-3 py-1">{collector.rating} ★</Badge>
              </div>

              <div className="space-y-4 mb-5">
                <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium p-3 rounded-xl bg-gradient-glow">
                  <Phone className="w-4 h-4 text-primary" />
                  {collector.contact}
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-gradient-glow">
                  <span className="text-sm text-muted-foreground font-semibold">Total Pickups</span>
                  <span className="font-bold text-foreground text-lg">{collector.pickups}</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3 overflow-hidden shadow-inner">
                  <div 
                    className="bg-gradient-eco h-3 rounded-full transition-all duration-500 shadow-md" 
                    style={{ width: `${(collector.pickups / 200) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1 rounded-xl border-2 font-semibold hover:bg-sidebar-accent hover:text-primary hover:border-primary">View Details</Button>
                <Button className="flex-1 bg-gradient-eco hover:opacity-90 shadow-md glow-effect rounded-xl font-semibold">Contact</Button>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Collectors;
