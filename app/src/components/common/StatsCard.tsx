import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  iconColor?: string;
}

export default function StatsCard({
  title,
  value,
  icon: Icon,
  iconColor = "text-blue-600 dark:text-blue-400",
}: StatsCardProps) {
  return (
    <Card
      className="bg-white/80 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-700 shadow-lg backdrop-blur-sm"
      data-oid="eg_dka8"
    >
      <CardHeader
        className="flex flex-row items-center justify-between space-y-0 pb-2"
        data-oid="1es.2qh"
      >
        <CardTitle
          className="text-sm font-medium text-slate-700 dark:text-gray-300"
          data-oid=":unr70e"
        >
          {title}
        </CardTitle>
        <Icon className={`h-4 w-4 ${iconColor}`} data-oid="8jmqpdm" />
      </CardHeader>
      <CardContent data-oid="54sq-st">
        <div
          className="text-2xl font-bold text-slate-900 dark:text-white"
          data-oid="ht_.3ub"
        >
          {value}
        </div>
      </CardContent>
    </Card>
  );
}
