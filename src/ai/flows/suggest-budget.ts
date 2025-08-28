// This file uses server-side code.
'use server';

/**
 * @fileOverview AI-powered budget suggestion flow.
 *
 * This file defines a Genkit flow that analyzes user spending and income
 * to suggest an optimal monthly budget across various categories.
 *
 * @fileOverview
 * - `suggestBudget`: Asynchronously suggests an optimal monthly budget based on user data.
 * - `SuggestBudgetInput`: The input type for the `suggestBudget` function.
 * - `SuggestBudgetOutput`: The return type for the `suggestBudget` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestBudgetInputSchema = z.object({
  income: z
    .number()
    .describe('The user monthly income.'),
  spendingHistory: z
    .string()
    .describe(
      'A record of past spending, as a JSON array of {category: string, amount: number, date: string} objects.'
    ),
});
export type SuggestBudgetInput = z.infer<typeof SuggestBudgetInputSchema>;

const SuggestBudgetOutputSchema = z.object({
  suggestedBudget: z
    .string()
    .describe(
      'A JSON object containing suggested monthly budget for each category.'
    ),
});
export type SuggestBudgetOutput = z.infer<typeof SuggestBudgetOutputSchema>;

export async function suggestBudget(input: SuggestBudgetInput): Promise<SuggestBudgetOutput> {
  return suggestBudgetFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestBudgetPrompt',
  input: {schema: SuggestBudgetInputSchema},
  output: {schema: SuggestBudgetOutputSchema},
  prompt: `You are a personal finance expert. Analyze the user's income and spending history to suggest an optimal monthly budget for various categories.

  Income: {{income}}
  Spending History: {{spendingHistory}}

  Based on this information, provide a JSON object containing suggested monthly budget for each category. Consider common budget categories such as housing, food, transportation, utilities, entertainment, etc. Ensure that the total suggested budget does not exceed the user's income.
  Return a json object.
  {
    "category1": amount,
    "category2": amount,
    ...
  }
  `,
});

const suggestBudgetFlow = ai.defineFlow(
  {
    name: 'suggestBudgetFlow',
    inputSchema: SuggestBudgetInputSchema,
    outputSchema: SuggestBudgetOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
