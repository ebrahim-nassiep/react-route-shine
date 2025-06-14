
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  className?: string;
}

export default function StatsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  className = "",
}: StatsCardProps) {
  return (
    <Card className={`dashboard-card flex flex-col justify-between h-full ${className} animate-fade-in`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="stat-label">{title}</CardTitle>
        <span className="bg-dashboard-primary/10 rounded-full p-2 flex items-center justify-center">
          <Icon className="h-6 w-6 text-dashboard-primary" />
        </span>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="stat-number">{value}</div>
        {subtitle && (
          <p className="text-xs font-medium text-muted-foreground mt-1">{subtitle}</p>
        )}
      </CardContent>
    </Card>
  );
}
