import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface IncomeExpenseChartProps {
  income: number;
  expenses: number;
}

export const IncomeExpenseChart = ({
  income,
  expenses,
}: IncomeExpenseChartProps) => {
  const data = [
    {
      name: "This Month",
      Income: income,
      Expenses: expenses,
    },
  ];

  return (
    <Card className="shadow-md col-span-full">
      <CardHeader>
        <CardTitle>Monthly Overview</CardTitle>
        <p className="text-sm text-muted-foreground">
          Income vs. Expenses comparison
        </p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} barGap={20}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis
              dataKey="name"
              tick={{ fill: "hsl(var(--muted-foreground))" }}
            />
            <YAxis
              tick={{ fill: "hsl(var(--muted-foreground))" }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "var(--radius)",
              }}
              formatter={(value) => `$${value}`}
            />
            <Legend />
            <Bar
              dataKey="Income"
              fill="hsl(var(--success))"
              radius={[8, 8, 0, 0]}
            />
            <Bar
              dataKey="Expenses"
              fill="hsl(var(--warning))"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
