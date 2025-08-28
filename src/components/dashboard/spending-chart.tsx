"use client";

import * as React from "react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell } from "recharts";
import { useApp } from "@/context/AppContext";
import { expenseCategories, ExpenseCategory } from "@/types";
import { formatCurrency } from "@/lib/utils";

const chartConfig = {
  amount: {
    label: "Amount",
  },
  ...Object.keys(expenseCategories).reduce((acc, key) => {
    acc[key as ExpenseCategory] = { label: expenseCategories[key as ExpenseCategory] };
    return acc;
  }, {} as Record<ExpenseCategory, { label: string }>),
};

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
  "hsl(20, 80%, 55%)",
  "hsl(100, 60%, 45%)",
  "hsl(300, 75%, 55%)",
];

export function SpendingChart() {
  const { transactions } = useApp();

  const chartData = React.useMemo(() => {
    const today = new Date();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const expenseData = transactions
      .filter((t) => t.type === "expense" && new Date(t.date) >= firstDayOfMonth)
      .reduce((acc, t) => {
        if (!acc[t.category as ExpenseCategory]) {
          acc[t.category as ExpenseCategory] = 0;
        }
        acc[t.category as ExpenseCategory] += t.amount;
        return acc;
      }, {} as Record<ExpenseCategory, number>);

    return Object.entries(expenseData)
      .map(([category, amount]) => ({
        category: expenseCategories[category as ExpenseCategory] || "Other",
        amount,
        fill: COLORS[Object.keys(expenseCategories).indexOf(category) % COLORS.length],
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [transactions]);

  const totalSpent = React.useMemo(() => {
    return chartData.reduce((sum, item) => sum + item.amount, 0);
  }, [chartData]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending by Category</CardTitle>
        <CardDescription>A breakdown of your expenses this month.</CardDescription>
      </CardHeader>
      <CardContent>
        {chartData.length > 0 ? (
          <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[300px]">
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={chartData}
                dataKey="amount"
                nameKey="category"
                innerRadius={60}
                strokeWidth={5}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <ChartLegend content={<ChartLegendContent nameKey="category" />} />
            </PieChart>
          </ChartContainer>
        ) : (
          <div className="flex h-[300px] flex-col items-center justify-center text-center">
            <p className="text-lg font-medium">No expenses logged this month.</p>
            <p className="text-sm text-muted-foreground">
              Start by logging a new transaction.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
