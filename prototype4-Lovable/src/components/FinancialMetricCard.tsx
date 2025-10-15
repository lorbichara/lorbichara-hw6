import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FinancialMetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  trend?: "positive" | "negative" | "neutral";
  className?: string;
}

export const FinancialMetricCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend = "neutral",
  className,
}: FinancialMetricCardProps) => {
  const trendColors = {
    positive: "text-success",
    negative: "text-destructive",
    neutral: "text-muted-foreground",
  };

  const iconBgColors = {
    positive: "bg-success-light",
    negative: "bg-destructive-light",
    neutral: "bg-secondary",
  };

  return (
    <Card className={cn("shadow-md hover:shadow-lg transition-shadow", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className={cn("p-2 rounded-lg", iconBgColors[trend])}>
          <Icon className={cn("h-4 w-4", trendColors[trend])} />
        </div>
      </CardHeader>
      <CardContent>
        <div className={cn("text-3xl font-bold", trendColors[trend])}>
          {value}
        </div>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
        )}
      </CardContent>
    </Card>
  );
};
