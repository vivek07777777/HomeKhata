interface ExpenseCardProps {
  expense: {
    id: string;
    personName: string;
    materialName: string;
    amount: number;
    description: string;
    date: string;
  };
}

export default function ExpenseCard({ expense }: ExpenseCardProps) {
  const getPersonColor = (name: string) => {
    if (name.toLowerCase().includes('jitendra') || name.toLowerCase().includes('virendra')) {
      return 'bg-blue-50 border-blue-200';
    } else if (name.toLowerCase().includes('rabindra')) {
      return 'bg-green-50 border-green-200';
    }
    return 'bg-gray-50 border-gray-200';
  };

  return (
    <div className={`p-4 rounded-lg border ${getPersonColor(expense.personName)}`}>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-medium text-gray-800">{expense.materialName}</h3>
          <p className="text-sm text-gray-600 mt-1">{expense.description}</p>
          <div className="flex items-center mt-2 space-x-3">
            <span className="text-xs px-2 py-1 bg-white rounded-full border">
              👤 {expense.personName}
            </span>
            <span className="text-xs text-gray-500">
              📅 {new Date(expense.date).toLocaleDateString('en-IN')}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold text-gray-800">₹{expense.amount.toLocaleString('en-IN')}</div>
        </div>
      </div>
    </div>
  );
}