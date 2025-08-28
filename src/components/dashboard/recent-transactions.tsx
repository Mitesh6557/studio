"use client";

import { useApp } from "@/context/AppContext";
import { formatCurrency, cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "../ui/badge";
import { format } from "date-fns";
import { CategoryIcons } from "../icons";
import { expenseCategories, incomeCategories } from "@/types";

export function RecentTransactions() {
  const { transactions } = useApp();
  const recentTransactions = transactions.slice(0, 5);

  const getCategoryDetails = (category: string, type: 'income' | 'expense') => {
    if (type === 'income') {
      const Icon = CategoryIcons[category as keyof typeof incomeCategories];
      const label = incomeCategories[category as keyof typeof incomeCategories];
      return { Icon, label };
    }
    const Icon = CategoryIcons[category as keyof typeof expenseCategories];
    const label = expenseCategories[category as keyof typeof expenseCategories];
    return { Icon, label };
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
        <CardDescription>Your last 5 transactions.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentTransactions.length > 0 ? (
              recentTransactions.map((t) => {
                const { Icon, label } = getCategoryDetails(t.category, t.type);
                return (
                <TableRow key={t.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-muted rounded-full">
                        {Icon && <Icon className="h-5 w-5 text-muted-foreground" />}
                      </div>
                      <div>
                        <div className="font-medium">{t.description}</div>
                        <div className="text-sm text-muted-foreground">
                          {format(t.date, "MMM d, yyyy")} &bull; {label}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell
                    className={cn(
                      "text-right font-medium",
                      t.type === "income" ? "text-primary" : "text-destructive"
                    )}
                  >
                    {t.type === "income" ? "+" : "-"}
                    {formatCurrency(t.amount)}
                  </TableCell>
                </TableRow>
              )})
            ) : (
              <TableRow>
                <TableCell colSpan={2} className="h-24 text-center">
                  No transactions yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
