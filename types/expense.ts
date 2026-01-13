export interface Expense {
  id: string;
  personName: string;
  materialName: string;
  amount: number;
  description: string;
  date: string; // YYYY-MM-DD format
  createdAt: Date;
}

export interface PersonSummary {
  name: string;
  totalSpent: number;
  limit: number;
  difference: number;
  period: '15th' | '30th' | 'full-month';
}

export interface DailyExpenses {
  day: number;
  expenses: Expense[];
  totalAmount: number;
}

export interface PeriodSummary {
  period: '1-15' | '16-30' | 'full-month';
  totalSpent: number;
  limit: number;
  difference: number;
  status: 'under' | 'over' | 'exact';
}

export interface FirebaseExpenseData {
  personName: string;
  materialName: string;
  amount: number;
  description: string;
  date: string;
  createdAt: any; // Firebase timestamp
}