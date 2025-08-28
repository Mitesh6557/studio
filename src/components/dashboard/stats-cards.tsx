"use client";

import { useApp } from "@/context/AppContext";
import { formatCurrency, cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";

export function StatsCards() {
  const { monthlyIncome, monthlyExpenses } = useApp();
  const balance = monthlyIncome - monthlyExpenses;

  const stats = [
    {
      title: "Monthly Income",
      amount: monthlyIncome,
      icon: ArrowUpRight,
      color: "text-primary",
    },
    {
      title: "Monthly Expenses",
      amount: monthlyExpenses,
      icon: ArrowDownLeft,
      color: "text-destructive",
    },
    {
      title: "Current Balance",
      amount: balance,
      icon: Wallet,
      color: "text-accent",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={cn("h-4 w-4 text-muted-foreground", stat.color)} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(stat.amount)}</div>
            <p className="text-xs text-muted-foreground">From start of the month</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
