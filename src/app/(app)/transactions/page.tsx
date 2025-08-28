"use client";

import { DataTable } from "@/components/transactions/data-table";

export default function TransactionsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">All Transactions</h2>
                <p className="text-muted-foreground">
                    View, filter, and export your complete transaction history.
                </p>
            </div>
            <DataTable />
        </div>
    );
}
