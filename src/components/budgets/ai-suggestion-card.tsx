"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Wand2, Loader2, CheckCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getBudgetSuggestion } from "@/app/(app)/budgets/actions";
import { useToast } from "@/hooks/use-toast";
import type { Budget, ExpenseCategory } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

export function AiSuggestionCard() {
  const { transactions, monthlyIncome, setBudgets } = useApp();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<Record<string, number> | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);

  const handleGetSuggestion = async () => {
    setIsLoading(true);
    setError(null);
    setSuggestion(null);

    const incomeToUse = monthlyIncome > 0 ? monthlyIncome : 4800;
    
    const result = await getBudgetSuggestion(incomeToUse, transactions);

    if (result.success) {
      setSuggestion(result.budget);
    } else {
      setError(result.error);
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error,
      });
    }
    setIsLoading(false);
  };

  const handleApplySuggestion = () => {
    if (!suggestion) return;
    
    const newBudgets: Budget[] = Object.entries(suggestion).map(([category, limit]) => ({
      category: category as ExpenseCategory,
      limit,
    }));

    setBudgets(newBudgets);
    toast({
      title: "Budgets Updated",
      description: "Your new AI-suggested budgets have been applied.",
    });
    setSuggestion(null);
  };

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="text-primary" />
          AI Budget Assistant
        </CardTitle>
        <CardDescription>
          Let our AI analyze your spending habits and income to suggest an
          optimal budget for you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="mr-2 h-8 w-8 animate-spin" />
            <p>Analyzing your finances...</p>
          </div>
        )}
        {error && (
            <Alert variant="destructive">
                <AlertTitle>Suggestion Failed</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {suggestion && (
          <div>
            <h3 className="font-semibold mb-2">Here is your suggested budget:</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 rounded-lg border p-4">
              {Object.entries(suggestion).map(([category, amount]) => (
                <div key={category}>
                  <p className="text-sm capitalize text-muted-foreground">{category}</p>
                  <p className="font-bold text-lg">{formatCurrency(amount)}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="border-t px-6 py-4">
        <div className="flex justify-between w-full items-center">
            {suggestion ? (
                <>
                <Button variant="ghost" onClick={() => setSuggestion(null)}>Cancel</Button>
                <Button onClick={handleApplySuggestion}>
                    <CheckCircle className="mr-2 h-4 w-4" /> Apply Suggestion
                </Button>
                </>
            ) : (
                <Button onClick={handleGetSuggestion} disabled={isLoading} className="w-full sm:w-auto">
                    {isLoading ? ( "Generating..." ) : ( "Get Suggestion" )}
                </Button>
            )}
        </div>
      </CardFooter>
    </Card>
  );
}
