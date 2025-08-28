"use client";

import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  SortingState,
  getSortedRowModel,
  ColumnFiltersState,
  getFilteredRowModel,
} from "@tanstack/react-table";
import { useApp } from "@/context/AppContext";
import { Transaction, expenseCategories, incomeCategories } from "@/types";
import { formatCurrency, exportToCsv, cn } from "@/lib/utils";
import { format } from "date-fns";
import { Button } from "../ui/button";
import { ArrowUpDown, FileDown } from "lucide-react";
import { Input } from "../ui/input";
import { CategoryIcons } from "../icons";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const getCategoryDetails = (category: string, type: "income" | "expense") => {
    const Icon =
      type === "income"
        ? CategoryIcons[category as keyof typeof incomeCategories]
        : CategoryIcons[category as keyof typeof expenseCategories];
    const label =
      type === "income"
        ? incomeCategories[category as keyof typeof incomeCategories]
        : expenseCategories[category as keyof typeof expenseCategories];
    return { Icon, label };
  };

export const columns: ColumnDef<Transaction>[] = [
  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row }) => {
        const { Icon, label } = getCategoryDetails(row.original.category, row.original.type);
        return (
            <div className="flex items-center gap-3">
                <div className="p-2 bg-muted rounded-full">
                    {Icon && <Icon className="h-5 w-5 text-muted-foreground" />}
                </div>
                <div>
                    <div className="font-medium">{row.original.description}</div>
                    <div className="text-sm text-muted-foreground">{label}</div>
                </div>
            </div>
        )
    },
  },
  {
    accessorKey: "amount",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="text-right w-full justify-end"
      >
        Amount
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => (
      <div
        className={cn(
          "text-right font-medium",
          row.original.type === "income" ? "text-primary" : "text-destructive"
        )}
      >
        {row.original.type === "income" ? "+" : "-"}
        {formatCurrency(row.original.amount)}
      </div>
    ),
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => (
      <div className="capitalize">{row.getValue("type")}</div>
    ),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    }
  },
  {
    accessorKey: "date",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Date
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => (
      <div>{format(new Date(row.getValue("date")), "MMM d, yyyy")}</div>
    ),
  },
];

export function DataTable() {
  const { transactions } = useApp();
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);

  const table = useReactTable({
    data: transactions,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
    },
  });

  const handleExport = () => {
    const dataToExport = transactions.map(t => ({
      Date: format(t.date, 'yyyy-MM-dd'),
      Description: t.description,
      Amount: t.amount,
      Type: t.type,
      Category: getCategoryDetails(t.category, t.type).label,
    }));
    exportToCsv("finflow_transactions.csv", dataToExport);
  };
  
  const typeFilterValue = (table.getColumn("type")?.getFilterValue() as string[]) || [];

  return (
    <div>
      <div className="flex items-center py-4 justify-between">
        <Input
          placeholder="Filter descriptions..."
          value={
            (table.getColumn("description")?.getFilterValue() as string) ?? ""
          }
          onChange={(event) =>
            table.getColumn("description")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
        <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">Filter by Type</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuCheckboxItem
                  checked={typeFilterValue.includes("income")}
                  onCheckedChange={(checked) => {
                    const currentFilter = typeFilterValue;
                    const newFilter = checked
                      ? [...currentFilter, "income"]
                      : currentFilter.filter((v) => v !== "income");
                    table.getColumn("type")?.setFilterValue(newFilter.length ? newFilter : undefined);
                  }}
                >
                  Income
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={typeFilterValue.includes("expense")}
                   onCheckedChange={(checked) => {
                    const currentFilter = typeFilterValue;
                    const newFilter = checked
                      ? [...currentFilter, "expense"]
                      : currentFilter.filter((v) => v !== "expense");
                    table.getColumn("type")?.setFilterValue(newFilter.length ? newFilter : undefined);
                  }}
                >
                  Expense
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="outline" onClick={handleExport}>
                <FileDown className="mr-2 h-4 w-4" />
                Export CSV
            </Button>
        </div>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
