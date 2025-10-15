import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface ExpenseCategory {
  name: string;
  amount: number;
  percentage: number;
}

interface ExpenseBreakdownChartProps {
  categories: ExpenseCategory[];
}

const COLORS = [
  "hsl(210 80% 42%)",
  "hsl(195 85% 45%)",
  "hsl(38 92% 50%)",
  "hsl(142 76% 36%)",
  "hsl(0 72% 51%)",
  "hsl(270 50% 50%)",
];

export const ExpenseBreakdownChart = ({
  categories,
}: ExpenseBreakdownChartProps) => {
  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle>Expense Breakdown</CardTitle>
        <p className="text-sm text-muted-foreground">
          Where your money goes each month
        </p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={categories}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percentage }) => `${name} ${percentage.toFixed(1)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="amount"
            >
              {categories.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "var(--radius)",
              }}
              formatter={(value) => `$${value}`}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
