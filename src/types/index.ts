export const expenseCategories = {
  food: "Food",
  transportation: "Transportation",
  housing: "Housing",
  utilities: "Utilities",
  entertainment: "Entertainment",
  health: "Health",
  shopping: "Shopping",
  other: "Other",
} as const;

export const incomeCategories = {
  salary: "Salary",
  freelance: "Freelance",
  investment: "Investment",
  other: "Other",
} as const;

export type ExpenseCategory = keyof typeof expenseCategories;
export type IncomeCategory = keyof typeof incomeCategories;
export type Category = ExpenseCategory | IncomeCategory;

export type Transaction = {
  id: string;
  type: "income" | "expense";
  amount: number;
  category: Category;
  date: Date;
  description: string;
};

export type Budget = {
  category: ExpenseCategory;
  limit: number;
};
