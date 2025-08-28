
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
import { CategoryIcons } from "@/components/icons";

const chartConfig = {
  amount: {
    label: "Amount",
  },
  ...Object.keys(expenseCategories).reduce((acc, key) => {
    const categoryKey = key as ExpenseCategory;
    acc[categoryKey] = { 
      label: expenseCategories[categoryKey],
      icon: CategoryIcons[categoryKey]
    };
    return acc;
  }, {} as Record<ExpenseCategory, { label: string; icon: React.ComponentType<any> }>),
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

const CustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, payload }: any) => {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  const Icon = payload.icon;

  return (
    <foreignObject x={x - 12} y={y - 12} width={24} height={24}>
      {Icon && <Icon className="w-6 h-6 text-background" />}
    </foreignObject>
  );
};


export function SpendingChart() {
  const { transactions } = useApp();

  const chartData = React.useMemo(() => {
    const today = new Date();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const expenseData = transactions
      .filter((t) => t.type === "expense" && new Date(t.date) >= firstDayOfMonth)
      .reduce((acc, t) => {
        const categoryKey = t.category as ExpenseCategory;
        if (!acc[categoryKey]) {
          acc[categoryKey] = 0;
        }
        acc[categoryKey] += t.amount;
        return acc;
      }, {} as Record<ExpenseCategory, number>);

    return Object.entries(expenseData)
      .map(([category, amount]) => {
        const categoryKey = category as ExpenseCategory;
        return {
        name: categoryKey,
        category: expenseCategories[categoryKey] || "Other",
        amount,
        icon: CategoryIcons[categoryKey],
        fill: COLORS[Object.keys(expenseCategories).indexOf(category) % COLORS.length],
      }})
      .sort((a, b) => b.amount - a.amount);
  }, [transactions]);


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
                strokeWidth={2}
                labelLine={false}
                label={<CustomLabel />}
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
