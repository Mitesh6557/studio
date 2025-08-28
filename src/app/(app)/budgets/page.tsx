"use client";

import { BudgetList } from "@/components/budgets/budget-list";
import { AiSuggestionCard } from "@/components/budgets/ai-suggestion-card";

export default function BudgetsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Your Budgets</h2>
        <p className="text-muted-foreground">
          Monitor your spending against your set limits for this month.
        </p>
      </div>
      <BudgetList />
      <AiSuggestionCard />
    </div>
  );
}
