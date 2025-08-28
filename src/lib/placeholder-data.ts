import type { Transaction, Budget } from "@/types";

const today = new Date();
const getStaticDate = (year: number, month: number, day: number) => {
  return new Date(year, month, day);
};

const currentYear = today.getFullYear();
const currentMonth = today.getMonth();

export const placeholderTransactions: Transaction[] = [
  { id: "1", type: "income", amount: 4500, category: "salary", date: new Date(currentYear, currentMonth, 1), description: "Monthly Salary" },
  { id: "2", type: "expense", amount: 1200, category: "housing", date: getStaticDate(currentYear, currentMonth, 2), description: "Rent" },
  { id: "3", type: "expense", amount: 75.50, category: "food", date: getStaticDate(currentYear, currentMonth, 3), description: "Groceries" },
  { id: "4", type: "expense", amount: 50, category: "transportation", date: getStaticDate(currentYear, currentMonth, 5), description: "Gas" },
  { id: "5", type: "expense", amount: 120, category: "utilities", date: getStaticDate(currentYear, currentMonth, 7), description: "Electricity Bill" },
  { id: "6", type: "expense", amount: 45, category: "entertainment", date: getStaticDate(currentYear, currentMonth, 10), description: "Movie night" },
  { id: "7", type: "income", amount: 300, category: "freelance", date: getStaticDate(currentYear, currentMonth, 12), description: "Web design project" },
  { id: "8", type: "expense", amount: 200, category: "shopping", date: getStaticDate(currentYear, currentMonth, 15), description: "New clothes" },
  { id: "9", type: "expense", amount: 35.20, category: "food", date: getStaticDate(currentYear, currentMonth, 18), description: "Lunch with friends" },
  { id: "10", type: "expense", amount: 80, category: "health", date: getStaticDate(currentYear, currentMonth, 20), description: "Pharmacy" },
  { id: "11", type: "expense", amount: 15, category: "entertainment", date: getStaticDate(currentYear, currentMonth, 22), description: "Streaming service" },
  { id: "12", type: "expense", amount: 450, category: "food", date: getStaticDate(currentYear, currentMonth, 25), description: "Weekly groceries" },
];

export const placeholderBudgets: Budget[] = [
  { category: "food", limit: 500 },
  { category: "transportation", limit: 150 },
  { category: "housing", limit: 1200 },
  { category: "utilities", limit: 200 },
  { category: "entertainment", limit: 100 },
  { category: "health", limit: 150 },
  { category: "shopping", limit: 250 },
  { category: "other", limit: 100 },
];
