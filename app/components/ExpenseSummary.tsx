import { Expense } from '@/types/expense';

interface ExpenseSummaryProps {
  expenses: Expense[];
  personName?: string; // Make optional
  showAllPersons?: boolean; // New prop
}

export default function ExpenseSummary({ 
  expenses, 
  personName, 
  showAllPersons = false 
}: ExpenseSummaryProps) {
  
  const getPersonLimit = (name: string) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('jitendra') || lowerName.includes('virendra')) {
      return 1500;
    } else if (lowerName.includes('rabindra')) {
      return 1000;
    }
    return 0;
  };

  const calculatePersonSummary = (personExpenses: Expense[], person: string) => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    // Filter expenses for current month
    const currentMonthExpenses = personExpenses.filter(expense => {
      try {
        const expenseDate = new Date(expense.date);
        return (
          expenseDate.getMonth() === currentMonth &&
          expenseDate.getFullYear() === currentYear
        );
      } catch (error) {
        return false;
      }
    });

    const limit = getPersonLimit(person);
    
    // 1st to 15th expenses
    const firstHalfExpenses = currentMonthExpenses.filter(expense => {
      try {
        const day = new Date(expense.date).getDate();
        return day >= 1 && day <= 15;
      } catch (error) {
        return false;
      }
    });
    
    const firstHalfTotal = firstHalfExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const firstHalfDifference = limit - firstHalfTotal;
    
    // 16th to 30th expenses
    const secondHalfExpenses = currentMonthExpenses.filter(expense => {
      try {
        const day = new Date(expense.date).getDate();
        return day >= 16 && day <= 30;
      } catch (error) {
        return false;
      }
    });
    
    const secondHalfTotal = secondHalfExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const secondHalfDifference = (limit + firstHalfDifference) - secondHalfTotal;
    
    // Full month
    const fullMonthTotal = firstHalfTotal + secondHalfTotal;
    const fullMonthDifference = (limit * 2) - fullMonthTotal;
    
    return {
      person,
      limit,
      firstHalf: {
        total: firstHalfTotal,
        difference: firstHalfDifference,
        status: firstHalfDifference >= 0 ? 'under' : 'over' as const,
      },
      secondHalf: {
        total: secondHalfTotal,
        difference: secondHalfDifference,
        status: secondHalfDifference >= 0 ? 'under' : 'over' as const,
      },
      fullMonth: {
        total: fullMonthTotal,
        difference: fullMonthDifference,
        status: fullMonthDifference >= 0 ? 'under' : 'over' as const,
      },
      totalExpenses: currentMonthExpenses.length,
    };
  };

  // Calculate summaries for all persons
  const getAllPersonsSummary = () => {
    const persons = ['Jitendra Singh', 'Virendra Singh', 'Rabindra Singh'];
    
    return persons.map(person => {
      const personExpenses = expenses.filter(exp => 
        exp.personName.toLowerCase().includes(person.toLowerCase().split(' ')[0])
      );
      return calculatePersonSummary(personExpenses, person);
    });
  };

  // Calculate single person summary
  const getSinglePersonSummary = () => {
    if (!personName) return null;
    const personExpenses = expenses.filter(exp => 
      exp.personName.toLowerCase().includes(personName.toLowerCase().split(' ')[0])
    );
    return calculatePersonSummary(personExpenses, personName);
  };

  if (showAllPersons) {
    const allSummaries = getAllPersonsSummary();
    
    return (
      <div className="space-y-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Monthly Expenses for All Persons ( सभी व्यक्तियों का मासिक खर्च ) </h3>
        
        {/* All Persons Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {allSummaries.map((summary, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md border p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-bold text-gray-800">
                  {summary.person}
                </h4>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  summary.person.includes('Rabindra') 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  Limit ( सीमा ): ₹{summary.limit.toLocaleString('en-IN')}
                </span>
              </div>
              
              {/* 1st-15th Summary */}
              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">1st - 15th </span>
                  <span className={`text-sm font-bold ${
                    summary.firstHalf.status === 'under' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {summary.firstHalf.status === 'under' ? '✓' : '✗'} 
                    ₹{Math.abs(summary.firstHalf.difference).toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="text-xs text-gray-500">
                  Spent ( खर्च ): ₹{summary.firstHalf.total.toLocaleString('en-IN')} / ₹{summary.limit.toLocaleString('en-IN')}
                </div>
              </div>
              
              {/* 16th-30th Summary */}
              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">16th - 30th </span>
                  <span className={`text-sm font-bold ${
                    summary.secondHalf.status === 'under' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {summary.secondHalf.status === 'under' ? '✓' : '✗'} 
                    ₹{Math.abs(summary.secondHalf.difference).toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="text-xs text-gray-500">
                  Spent ( खर्च ): ₹{summary.secondHalf.total.toLocaleString('en-IN')} / 
                  ₹{(summary.limit + summary.firstHalf.difference).toLocaleString('en-IN')}
                </div>
              </div>
              
              {/* Full Month Summary */}
              <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-gray-800">Full Month ( पूरा महीना खर्च )</span>
                  <span className={`text-lg font-bold ${
                    summary.fullMonth.status === 'under' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    ₹{Math.abs(summary.fullMonth.difference).toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="text-xs text-gray-600 mt-1">
                  Total ( कुल ): ₹{summary.fullMonth.total.toLocaleString('en-IN')} / ₹{(summary.limit * 2).toLocaleString('en-IN')}
                </div>
                <div className="mt-2 text-xs">
                  <span className="inline-flex items-center">
                    <div className={`w-2 h-2 rounded-full mr-1 ${
                      summary.fullMonth.status === 'under' ? 'bg-green-500' : 'bg-red-500'
                    }`}></div>
                    {summary.fullMonth.status === 'under' ? 'Under Budget' : 'Over Budget'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Combined Summary */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200 mb-10">
          <h4 className="text-xl font-bold text-gray-800 mb-4">Combined Family Expense ( परिवार का मिलाकर खर्च )</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['firstHalf', 'secondHalf', 'fullMonth'].map((period) => {
              const totalLimit = allSummaries.reduce((sum, s) => {
                if (period === 'firstHalf' || period === 'secondHalf') {
                  return sum + s.limit;
                } else {
                  return sum + (s.limit * 2);
                }
              }, 0);
              
              const totalSpent = allSummaries.reduce((sum, s) => {
                if (period === 'firstHalf') return sum + s.firstHalf.total;
                if (period === 'secondHalf') return sum + s.secondHalf.total;
                return sum + s.fullMonth.total;
              }, 0);
              
              const totalDifference = totalLimit - totalSpent;
              
              return (
                <div key={period} className="bg-white p-4 rounded-lg border">
                  <div className="text-sm font-medium text-gray-700 mb-2 capitalize">
                    {period === 'firstHalf' ? '1st - 15th' : 
                     period === 'secondHalf' ? '16th - 30th' : 'Full Month'}
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-gray-800">
                      ₹{totalSpent.toLocaleString('en-IN')}
                    </span>
                    <span className={`text-lg font-bold ${
                      totalDifference >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {totalDifference >= 0 ? '+' : '-'}₹{Math.abs(totalDifference).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Limit: ₹{totalLimit.toLocaleString('en-IN')}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Single person view (original functionality)
  const singleSummary = getSinglePersonSummary();
  if (!singleSummary) return null;

  const groupByDay = (expenses: Expense[]) => {
    const groups: { [key: number]: Expense[] } = {};
    
    expenses.forEach(expense => {
      try {
        const day = new Date(expense.date).getDate();
        if (!groups[day]) {
          groups[day] = [];
        }
        groups[day].push(expense);
      } catch (error) {
        console.error('Error parsing date:', expense.date);
      }
    });
    
    return Object.entries(groups)
      .map(([day, dayExpenses]) => ({
        day: parseInt(day),
        expenses: dayExpenses,
        totalAmount: dayExpenses.reduce((sum, exp) => sum + exp.amount, 0),
      }))
      .sort((a, b) => b.day - a.day);
  };

  const dailyGroups = groupByDay(
    expenses.filter(exp => 
      exp.personName.toLowerCase().includes((personName || "All Persons").toLowerCase().split(' ')[0])
    )
  );

  return (
    <div className="space-y-8">
      {/* Summary Cards for single person */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <h3 className="font-medium text-blue-800">1st - 15th Expense ( पहला - 15 तक खर्च )</h3>
          <div className="mt-2">
            <p className="text-sm text-gray-600">Total Spent ( कुल खर्च ): ₹{singleSummary.firstHalf.total.toLocaleString('en-IN')}</p>
            <p className="text-sm text-gray-600">Limit ( सीमा ): ₹{singleSummary.limit.toLocaleString('en-IN')}</p>
            <p className={`text-lg font-bold mt-2 ${singleSummary.firstHalf.difference >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {singleSummary.firstHalf.difference >= 0 ? 'Remaining ( बचा हुआ ): ' : 'Overspent ( अधिक खर्च ): '}
              ₹{Math.abs(singleSummary.firstHalf.difference).toLocaleString('en-IN')}
            </p>
          </div>
        </div>
        
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <h3 className="font-medium text-green-800">16th - 30th Expense ( 16 तक - 30 तक खर्च )</h3>
          <div className="mt-2">
            <p className="text-sm text-gray-600">Total Spent ( कुल खर्च ): ₹{singleSummary.secondHalf.total.toLocaleString('en-IN')}</p>
            <p className="text-sm text-gray-600">Adjusted Limit ( ठीक किया सीमा ): ₹{(singleSummary.limit + singleSummary.firstHalf.difference).toLocaleString('en-IN')}</p>
            <p className={`text-lg font-bold mt-2 ${singleSummary.secondHalf.difference >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {singleSummary.secondHalf.difference >= 0 ? 'Remaining ( बचा हुआ ): ' : 'Overspent ( अधिक खर्च ): '}
              ₹{Math.abs(singleSummary.secondHalf.difference).toLocaleString('en-IN')}
            </p>
          </div>
        </div>
        
        <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
          <h3 className="font-medium text-purple-800">Full Month Expense ( पूरा महीना खर्च )</h3>
          <div className="mt-2">
            <p className="text-sm text-gray-600">Total Spent ( कुल खर्च ): ₹{singleSummary.fullMonth.total.toLocaleString('en-IN')}</p>
            <p className="text-sm text-gray-600">Total Limit ( सीमा ): ₹{(singleSummary.limit * 2).toLocaleString('en-IN')}</p>
            <p className={`text-lg font-bold mt-2 ${singleSummary.fullMonth.difference >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {singleSummary.fullMonth.difference >= 0 ? 'Remaining ( बचा हुआ ): ' : 'Overspent ( अधिक खर्च ): '}
              ₹{Math.abs(singleSummary.fullMonth.difference).toLocaleString('en-IN')}
            </p>
          </div>
        </div>
      </div>

      {/* Daily Expenses View */}
      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-4">Daily Expenses ( रोज़ाना खर्च )</h3>
        {dailyGroups.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {dailyGroups.map(({ day, expenses, totalAmount }) => (
              <div key={day} className="bg-white rounded-lg border p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-lg text-gray-800">Day {day}</h4>
                  <span className="text-sm font-bold text-blue-600">
                    ₹{totalAmount.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                  {expenses.map(expense => (
                    <div key={expense.id} className="text-sm p-2 bg-gray-50 rounded border">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-medium">{expense.materialName}</div>
                          <div className="text-xs text-gray-500 mt-1 line-clamp-1">
                            {expense.description}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold">₹{expense.amount}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <p className="text-gray-500">No expenses recorded for this month</p>
          </div>
        )}
      </div>
    </div>
  );
}