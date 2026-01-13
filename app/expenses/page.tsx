"use client";

import { useState, useEffect } from "react";
import { getExpensesByPerson } from "@/lib/firebase";
import ExpenseCard from "@/app/components/ExpenseCard";
import ExpenseSummary from "@/app/components/ExpenseSummary";
import { Expense } from "@/types/expense";
import ExpenseFilters from "../components/ExpensesFilters";

export default function ExpensesPage() {
  const [searchName, setSearchName] = useState("");
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filteredExpenses, setFilteredExpenses] = useState<Expense[]>([]);

  // Function to handle search
  const performSearch = async (name: string) => {
    if (!name.trim()) return;

    setIsLoading(true);
    const data = await getExpensesByPerson(name.trim());
    setExpenses(data);
    setFilteredExpenses(data); // Reset filtered expenses when search changes
    setIsLoading(false);
  };

  // Handle form submission
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    await performSearch(searchName);
  };

  // Handle quick filter button clicks
  const handleQuickFilter = (name: string) => {
    setSearchName(name);
    performSearch(name);
  };

  // Clear previous expenses when searchName changes (before new search)
  useEffect(() => {
    // Clear expenses when user starts typing a new search
    if (searchName && expenses.length > 0) {
      // Keep showing old results until new search completes
      // Or clear them immediately for better UX:
      // setExpenses([]);
      // setFilteredExpenses([]);
    }
  }, [searchName]);

  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Expense Dashboard ( खर्च का डैशबोर्ड )
        </h1>
        <p className="text-gray-600">
          View and analyze all expenses in one place
        </p>
      </div>

      {/* Search Section */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <div className="flex flex-col gap-4">
          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row gap-3 w-full"
          >
            <input
              type="text"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              placeholder="Enter person's name (e.g., Jitendra Singh)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg
                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />

            <button
              type="submit"
              disabled={isLoading || !searchName.trim()}
              className="w-full sm:w-auto bg-blue-600 text-white px-6 py-3 rounded-lg
                 font-medium hover:bg-blue-700 disabled:opacity-50
                 disabled:cursor-not-allowed"
            >
              {isLoading ? "Searching..." : "Search"}
            </button>
          </form>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => handleQuickFilter("Jitendra Singh")}
            disabled={isLoading}
            className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200 disabled:opacity-50"
          >
            Jitendra Singh
          </button>
          <button
            onClick={() => { handleQuickFilter("Virendra Singh"); }}
            disabled={isLoading}
            className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200 disabled:opacity-50"
          >
            Virendra Singh
          </button>
          <button
            onClick={() => handleQuickFilter("Rabindra Singh")}
            disabled={isLoading}
            className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm hover:bg-green-200 disabled:opacity-50"
          >
            Rabindra Singh
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-8">
        {expenses.length > 0 && searchName && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                Expenses for <span className="text-blue-600">{searchName}</span>
              </h2>
              <span className="text-lg font-bold bg-blue-50 text-blue-700 px-4 py-2 rounded-lg">
                Total: ₹
                {filteredExpenses
                  .reduce((sum, exp) => sum + exp.amount, 0)
                  .toLocaleString("en-IN")}
              </span>
            </div>

            <ExpenseSummary expenses={expenses} personName={searchName} />

            <div className="mt-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                All Expense Items ( सभी खर्च की वस्तुएँ )
              </h3>
              <ExpenseFilters
                expenses={expenses}
                onFilterChange={setFilteredExpenses}
                showPersonFilter={false}
                searchName={searchName}
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredExpenses.map((expense) => (
                  <ExpenseCard key={expense.id} expense={expense} />
                ))}
              </div>
            </div>
          </div>
        )}

        {isLoading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">
              Loading expenses...
            </h3>
          </div>
        )}

        {!isLoading && expenses.length === 0 && searchName && (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm">
            <div className="text-5xl mb-4">📝</div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">
              No expenses found
            </h3>
            <p className="text-gray-600">
              No expenses recorded for {searchName} yet
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
