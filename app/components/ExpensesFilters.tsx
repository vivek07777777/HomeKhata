'use client';

import { useState, useEffect } from 'react';

interface ExpenseFiltersProps {
  expenses: Array<{
    id: string;
    personName: string;
    materialName: string;
    amount: number;
    description: string;
    date: string;
  }>;
  onFilterChange: (filteredExpenses: Array<any>) => void;
  showPersonFilter?: boolean;
  searchName?: string;
}

export default function ExpenseFilters({ 
  expenses, 
  onFilterChange,
  showPersonFilter = false,
  searchName = '',
}: ExpenseFiltersProps) {
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [selectedPerson, setSelectedPerson] = useState(searchName || 'all');

  // Update selectedPerson when searchName changes
  useEffect(() => {
    if (searchName) {
      setSelectedPerson(searchName);
    } else {
      setSelectedPerson('all');
    }
  }, [searchName]);

  // Get unique months from expenses
  const getUniqueMonths = () => {
    const months = new Set<string>();
    expenses.forEach(expense => {
      try {
        const date = new Date(expense.date);
        const monthYear = `${date.getMonth() + 1}-${date.getFullYear()}`; // MM-YYYY format
        months.add(monthYear);
      } catch (error) {
        console.error('Error parsing date:', expense.date);
      }
    });
    
    // Convert to array and sort by newest first
    const monthsArray = Array.from(months).sort((a, b) => {
      const [monthA, yearA] = a.split('-').map(Number);
      const [monthB, yearB] = b.split('-').map(Number);
      if (yearB !== yearA) return yearB - yearA;
      return monthB - monthA;
    });
    
    return ['all', ...monthsArray];
  };

  // Get unique persons from expenses
  const getUniquePersons = () => {
    const persons = new Set<string>();
    expenses.forEach(expense => persons.add(expense.personName));
    return ['all', ...Array.from(persons)];
  };

  // Format month for display
  const formatMonth = (monthStr: string) => {
    if (monthStr === 'all') return 'All Months';
    const [month, year] = monthStr.split('-');
    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return `${monthNames[parseInt(month) - 1]} ${year}`;
  };

  // Apply filters whenever selections change
  useEffect(() => {
    const filtered = expenses.filter(expense => {
      // Filter by month
      if (selectedMonth !== 'all') {
        try {
          const date = new Date(expense.date);
          const expenseMonth = `${date.getMonth() + 1}-${date.getFullYear()}`;
          if (expenseMonth !== selectedMonth) return false;
        } catch (error) {
          return false;
        }
      }

      // Filter by person
      if (showPersonFilter || searchName) {
        if (selectedPerson !== 'all') {
          if (expense.personName !== selectedPerson) return false;
        }
      }

      return true;
    });

    onFilterChange(filtered);
  }, [selectedMonth, selectedPerson, expenses, showPersonFilter, searchName, onFilterChange]);

  const uniqueMonths = getUniqueMonths();
  const uniquePersons = getUniquePersons();

  return (
    <div className="bg-white p-4 rounded-lg shadow mb-6 border">
      <div className={`grid ${showPersonFilter || searchName ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'} gap-4`}>
        {/* Month Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Month ( महीना चुनें )
          </label>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {uniqueMonths.map(month => (
              <option key={month} value={month}>
                {formatMonth(month)}
              </option>
            ))}
          </select>
        </div>

        {/* Person Filter - shown when in all persons mode OR when searchName is provided */}
        {(showPersonFilter || searchName) && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {searchName ? 'Showing Person ( मौजूदा व्यक्ति ) ' : 'Select Person ( व्यक्ति चुनें )'}
            </label>
            <select
              value={selectedPerson}
              onChange={(e) => setSelectedPerson(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              disabled={!!searchName} // Disable if searchName is provided (showing specific person)
            >
              {uniquePersons.map(person => (
                <option key={person} value={person}>
                  {person === 'all' ? 'All Persons' : person}
                </option>
              ))}
            </select>
            {searchName && (
              <p className="text-xs text-gray-500 mt-1">
                Currently viewing: {searchName}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="mt-4 pt-4 border-t text-sm text-gray-600">
        Showing {expenses.length} expenses
        {selectedMonth !== 'all' && ` for ${formatMonth(selectedMonth)}  ( महीने के लिए )`}
        {selectedPerson !== 'all' && ` by ${selectedPerson} ( खर्च दिखाए जा रहे हैं )`}
      </div>
    </div>
  );
}