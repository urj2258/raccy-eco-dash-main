import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
}

export const StatCard = ({ title, value, icon: Icon, trend, trendUp }: StatCardProps) => {
  return (
    <Card className="p-6 shadow-card hover-lift glass-card border-border/50 relative overflow-hidden group">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="flex items-start justify-between relative z-10">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground font-semibold">{title}</p>
          <p className="text-4xl font-bold text-foreground">{value}</p>
          {trend && (
            <p className={`text-sm font-semibold ${trendUp ? 'text-primary' : 'text-destructive'}`}>
              {trend}
            </p>
          )}
        </div>
        <div className="w-14 h-14 rounded-2xl bg-gradient-eco flex items-center justify-center shadow-md glow-effect">
          <Icon className="w-7 h-7 text-white" />
        </div>
      </div>
    </Card>
  );
};
