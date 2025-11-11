import { NavLink } from "react-router-dom";
import { 
  LayoutDashboard, 
  Users, 
  Truck, 
  FileBarChart, 
  Gift, 
  MessageSquare, 
  Settings,
  Recycle
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Users", href: "/users", icon: Users },
  { title: "Collectors", href: "/collectors", icon: Truck },
  { title: "Reports", href: "/reports", icon: FileBarChart },
  { title: "Rewards", href: "/rewards", icon: Gift },
  { title: "Feedback", href: "/feedback", icon: MessageSquare },
  { title: "Settings", href: "/settings", icon: Settings },
];

export const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-card border-r border-border/50 flex flex-col shadow-lg">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-eco flex items-center justify-center shadow-md glow-effect">
            <Recycle className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-eco bg-clip-text text-transparent">RACCY</h1>
            <p className="text-xs text-muted-foreground font-medium">Admin Portal</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 hover-lift",
                isActive
                  ? "bg-gradient-eco text-white shadow-md"
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-primary"
              )
            }
          >
            <item.icon className="w-5 h-5" />
            {item.title}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border/50">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-sidebar-accent transition-all duration-300 cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-gradient-eco shadow-md" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">Admin User</p>
            <p className="text-xs text-muted-foreground">admin@raccy.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
