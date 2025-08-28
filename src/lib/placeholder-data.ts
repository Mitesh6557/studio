import type { Transaction, Budget } from "@/types";

const today = new Date();
const randomDate = (daysAgo: number) => {
  const date = new Date();
  date.setDate(today.getDate() - Math.floor(Math.random() * daysAgo));
  return date;
};

export const placeholderTransactions: Transaction[] = [
  { id: "1", type: "income", amount: 4500, category: "salary", date: new Date(today.getFullYear(), today.getMonth(), 1), description: "Monthly Salary" },
  { id: "2", type: "expense", amount: 1200, category: "housing", date: randomDate(30), description: "Rent" },
  { id: "3", type: "expense", amount: 75.50, category: "food", date: randomDate(30), description: "Groceries" },
  { id: "4", type: "expense", amount: 50, category: "transportation", date: randomDate(30), description: "Gas" },
  { id: "5", type: "expense", amount: 120, category: "utilities", date: randomDate(30), description: "Electricity Bill" },
  { id: "6", type: "expense", amount: 45, category: "entertainment", date: randomDate(30), description: "Movie night" },
  { id: "7", type: "income", amount: 300, category: "freelance", date: randomDate(30), description: "Web design project" },
  { id: "8", type: "expense", amount: 200, category: "shopping", date: randomDate(30), description: "New clothes" },
  { id: "9", type: "expense", amount: 35.20, category: "food", date: randomDate(30), description: "Lunch with friends" },
  { id: "10", type: "expense", amount: 80, category: "health", date: randomDate(30), description: "Pharmacy" },
  { id: "11", type: "expense", amount: 15, category: "entertainment", date: randomDate(30), description: "Streaming service" },
  { id: "12", type: "expense", amount: 450, category: "food", date: randomDate(30), description: "Weekly groceries" },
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
