"use client";

import { useState, useEffect } from "react";
import { getAllExpenses } from "@/lib/firebase";
import ExpenseCard from "@/app/components/ExpenseCard";
import { Expense } from "@/types/expense";
import ExpenseSummary from "../components/ExpenseSummary";
import ExpenseFilters from "../components/ExpensesFilters";

export default function AllFamilyExpenses() {
  const [allExpenses, setAllExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filteredExpenses, setFilteredExpenses] = useState<Expense[]>([]);
  const MonthlyExpensesSum = filteredExpenses.reduce((sum, expense) => {
    return sum + expense.amount;
  }, 0);
  useEffect(() => {
    loadAllExpenses();
  }, []);

  const loadAllExpenses = async () => {
    setIsLoading(true);
    const data = await getAllExpenses();
    setAllExpenses(data);
    setIsLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          All Family Expenses Dashboard
        </h1>
        <p className="text-gray-600">
          View and analyze all expenses in one place
        </p>
      </div>
      {isLoading && <div className="text-center my-8">Loading expenses...</div>}
      {/* Results */}
      {!isLoading && (
        <div className="space-y-8">
          <div>
            <ExpenseSummary expenses={allExpenses} showAllPersons={true} />

            {/* Filters + Total */}
            <div className="relative">
              <ExpenseFilters
                expenses={allExpenses}
                onFilterChange={setFilteredExpenses}
                showPersonFilter={true}
              />

              {/* Total aligned bottom-right */}
              <div className="flex justify-end mt-3">
                <span className="text-lg font-bold bg-blue-50 text-blue-700 px-4 py-2 rounded-lg mb-5">
                  Total: ₹
                  {filteredExpenses
                    .reduce((sum, exp) => sum + exp.amount, 0)
                    .toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredExpenses.map((expense) => (
                <ExpenseCard key={expense.id} expense={expense} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
