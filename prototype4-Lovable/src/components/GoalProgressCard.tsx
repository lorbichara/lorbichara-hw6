import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Target, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface GoalProgressCardProps {
  name: string;
  currentAmount: number;
  targetAmount: number;
  monthlyContribution: number;
  type: "savings" | "debt_payoff";
}

export const GoalProgressCard = ({
  name,
  currentAmount,
  targetAmount,
  monthlyContribution,
  type,
}: GoalProgressCardProps) => {
  const progress =
    type === "debt_payoff"
      ? ((targetAmount - currentAmount) / targetAmount) * 100
      : (currentAmount / targetAmount) * 100;

  const displayCurrent =
    type === "debt_payoff" ? targetAmount - currentAmount : currentAmount;
  const displayProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <Card className="shadow-md">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-accent/10">
              <Target className="h-4 w-4 text-accent" />
            </div>
            <div>
              <CardTitle className="text-base">{name}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {type === "debt_payoff" ? "Paid off" : "Saved"}: $
                {displayCurrent.toFixed(2)} / ${targetAmount.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">{displayProgress.toFixed(0)}%</span>
          </div>
          <Progress value={displayProgress} className="h-2" />
        </div>
        <div className="flex items-center gap-2 text-sm">
          <TrendingUp className="h-4 w-4 text-success" />
          <span className="text-muted-foreground">
            ${monthlyContribution.toFixed(2)}/month
          </span>
        </div>
      </CardContent>
    </Card>
  );
};
