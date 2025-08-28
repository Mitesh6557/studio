"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import type { Transaction, Budget, ExpenseCategory } from "@/types";
import { placeholderTransactions, placeholderBudgets } from "@/lib/placeholder-data";

interface AppContextType {
  transactions: Transaction[];
  budgets: Budget[];
  addTransaction: (transaction: Omit<Transaction, "id">) => void;
  setBudgets: (newBudgets: Budget[]) => void;
  getSpentAmount: (category: ExpenseCategory) => number;
  monthlyIncome: number;
  monthlyExpenses: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>(placeholderTransactions);
  const [budgets, setBudgets] = useState<Budget[]>(placeholderBudgets);

  const addTransaction = (transaction: Omit<Transaction, "id">) => {
    const newTransaction = { ...transaction, id: new Date().toISOString() };
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  const getSpentAmount = (category: ExpenseCategory) => {
    const today = new Date();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    
    return transactions
      .filter(
        (t) =>
          t.type === "expense" &&
          t.category === category &&
          new Date(t.date) >= firstDayOfMonth
      )
      .reduce((acc, t) => acc + t.amount, 0);
  };
  
  const calculateMonthlyTotals = () => {
    const today = new Date();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const monthlyTransactions = transactions.filter(t => new Date(t.date) >= firstDayOfMonth);

    const income = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return { income, expenses };
  }

  const { income: monthlyIncome, expenses: monthlyExpenses } = calculateMonthlyTotals();


  const value = {
    transactions,
    budgets,
    addTransaction,
    setBudgets,
    getSpentAmount,
    monthlyIncome,
    monthlyExpenses,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
