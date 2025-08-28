"use server";

import { suggestBudget } from "@/ai/flows/suggest-budget";
import { Transaction } from "@/types";

export async function getBudgetSuggestion(
  income: number,
  transactions: Transaction[]
) {
  const spendingHistory = JSON.stringify(
    transactions
      .filter((t) => t.type === "expense")
      .map((t) => ({
        category: t.category,
        amount: t.amount,
        date: t.date.toISOString(),
      }))
  );

  try {
    const result = await suggestBudget({ income, spendingHistory });
    const parsedBudget = JSON.parse(result.suggestedBudget);
    return { success: true, budget: parsedBudget };
  } catch (error) {
    console.error("AI suggestion failed:", error);
    return {
      success: false,
      error: "Failed to generate suggestion. The AI model may be temporarily unavailable.",
    };
  }
}
