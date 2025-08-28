"use client";

import { useApp } from "@/context/AppContext";
import { formatCurrency, cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CategoryIcons } from "@/components/icons";
import { ExpenseCategory, expenseCategories } from "@/types";

export function BudgetList() {
  const { budgets, getSpentAmount } = useApp();

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {budgets.map((budget) => {
        const spent = getSpentAmount(budget.category as ExpenseCategory);
        const progress = (spent / budget.limit) * 100;
        const remaining = budget.limit - spent;
        const Icon = CategoryIcons[budget.category];

        return (
          <Card key={budget.category}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                 <div className="flex items-center gap-3">
                    {Icon && <Icon className="h-6 w-6 text-muted-foreground" />}
                    <span className="font-semibold text-lg">{expenseCategories[budget.category]}</span>
                </div>
                <div className="text-lg font-bold">{formatCurrency(spent)}</div>
              </div>
              <Progress value={progress} className="mb-2 h-3" />
              <div className="text-sm text-muted-foreground flex justify-between">
                <span>{formatCurrency(budget.limit)} Budgeted</span>
                <span className={cn(
                    "font-medium",
                    remaining < 0 ? "text-destructive" : "text-success"
                )}>
                    {formatCurrency(Math.abs(remaining))} {remaining >=0 ? 'left' : 'over'}
                </span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
