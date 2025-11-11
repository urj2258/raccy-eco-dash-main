import { Sidebar } from "@/components/admin/Sidebar";
import { Navbar } from "@/components/admin/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Check } from "lucide-react";

const feedbacks = [
  { id: 1, user: "Sarah Johnson", message: "Great service! The collector was very professional.", date: "2024-01-15", status: "Resolved" },
  { id: 2, user: "Mike Chen", message: "Late pickup but good communication.", date: "2024-01-14", status: "Pending" },
  { id: 3, user: "Emma Wilson", message: "Very satisfied with the EcoPoints system!", date: "2024-01-13", status: "Resolved" },
  { id: 4, user: "David Kumar", message: "Need more pickup locations in my area.", date: "2024-01-12", status: "Pending" },
  { id: 5, user: "Lisa Anderson", message: "Excellent platform for recycling awareness!", date: "2024-01-11", status: "Resolved" },
];

const Feedback = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Navbar />
      
      <main className="ml-64 pt-16 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Feedback</h1>
          <p className="text-muted-foreground font-medium">View and manage user feedback</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="p-7 shadow-card hover-lift glass-card border-border/50 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <p className="text-sm text-muted-foreground mb-2 font-semibold relative z-10">Total Feedback</p>
            <p className="text-4xl font-bold text-foreground relative z-10">156</p>
          </Card>
          <Card className="p-7 shadow-card hover-lift glass-card border-border/50 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <p className="text-sm text-muted-foreground mb-2 font-semibold relative z-10">Pending Review</p>
            <p className="text-4xl font-bold text-foreground relative z-10">23</p>
          </Card>
        </div>

        <div className="space-y-5">
          {feedbacks.map((feedback) => (
            <Card key={feedback.id} className="p-7 shadow-card hover-lift glass-card border-border/50 group">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-14 h-14 rounded-full bg-gradient-eco flex-shrink-0 flex items-center justify-center shadow-md group-hover:shadow-glow transition-all duration-300">
                    <MessageSquare className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="font-bold text-foreground text-lg">{feedback.user}</h3>
                      <Badge variant={feedback.status === "Resolved" ? "default" : "secondary"} className="font-semibold">
                        {feedback.status}
                      </Badge>
                      <span className="text-sm text-muted-foreground ml-auto font-medium">{feedback.date}</span>
                    </div>
                    <p className="text-muted-foreground font-medium leading-relaxed">{feedback.message}</p>
                  </div>
                </div>
                {feedback.status === "Pending" && (
                  <Button size="sm" className="bg-gradient-eco hover:opacity-90 shadow-md glow-effect font-semibold rounded-xl">
                    <Check className="w-4 h-4 mr-2" />
                    Mark Resolved
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Feedback;
