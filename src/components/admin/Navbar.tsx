import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const Navbar = () => {
  return (
    <header className="fixed top-0 left-64 right-0 h-16 bg-card/80 backdrop-blur-lg border-b border-border/50 z-10 shadow-sm">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Gradient accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-eco" />
        
        <div className="flex items-center gap-4 flex-1">
          <h2 className="text-lg font-bold bg-gradient-eco bg-clip-text text-transparent">
            RACCY Admin
          </h2>
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search..."
                className="pl-10 bg-background/50 border-border/50 focus-visible:ring-primary h-10 rounded-xl"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="relative rounded-xl hover:bg-sidebar-accent transition-all duration-300">
            <Bell className="w-5 h-5 text-muted-foreground" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full animate-pulse" />
          </Button>

          <div className="w-10 h-10 rounded-full bg-gradient-eco shadow-md cursor-pointer glow-effect" />
        </div>
      </div>
    </header>
  );
};
