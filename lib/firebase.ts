import { Expense } from '@/types/expense';
import { initializeApp } from 'firebase/app';
import { 
  getDatabase, 
  ref, 
  push, 
  get, 
  query, 
  orderByChild, 
  equalTo,
  serverTimestamp 
} from 'firebase/database';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const EXPENSES_PATH = 'expenses';

/* --------------------------------
   Add Expense
--------------------------------- */
export const addExpense = async (
  expense: Omit<Expense, 'id' | 'createdAt'>
) => {
  try {
    const expensesRef = ref(db, EXPENSES_PATH);
    const newRef = await push(expensesRef, {
      ...expense,
      createdAt: serverTimestamp(),
    });

    return { success: true, id: newRef.key };
  } catch (error) {
    console.error('Error adding expense:', error);
    return { success: false, error };
  }
};

/* --------------------------------
   Get All Expenses (Sorted by date)
--------------------------------- */
export const getAllExpenses = async (): Promise<Expense[]> => {
  try {
    const expensesRef = ref(db, EXPENSES_PATH);
    const q = query(expensesRef, orderByChild('date'));
    const snapshot = await get(q);

    if (!snapshot.exists()) return [];

    const data = snapshot.val();
    const expenses: Expense[] = [];

    Object.entries(data).forEach(([id, value]: [string, any]) => {
      expenses.push({
        id,
        personName: value.personName,
        materialName: value.materialName,
        amount: value.amount,
        description: value.description,
        date: value.date,
        createdAt: value.createdAt ? new Date(value.createdAt) : new Date(),
      });
    });

    // Sort by date descending (newest first)
    return expenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch (error) {
    console.error('Error fetching all expenses:', error);
    return [];
  }
};

/* --------------------------------
   Get Expenses by Person
--------------------------------- */
export const getExpensesByPerson = async (
  personName: string
): Promise<Expense[]> => {
  try {
    const expensesRef = ref(db, EXPENSES_PATH);
    const q = query(
      expensesRef,
      orderByChild('personName'),
      equalTo(personName)
    );

    const snapshot = await get(q);

    if (!snapshot.exists()) return [];

    const data = snapshot.val();
    const expenses: Expense[] = [];

    Object.entries(data).forEach(([id, value]: [string, any]) => {
      expenses.push({
        id,
        personName: value.personName,
        materialName: value.materialName,
        amount: value.amount,
        description: value.description,
        date: value.date,
        createdAt: value.createdAt ? new Date(value.createdAt) : new Date(),
      });
    });

    // Sort by date descending (newest first)
    return expenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch (error) {
    console.error('Error fetching expenses by person:', error);
    return [];
  }
};

/* --------------------------------
   Get Expenses by Date Range
--------------------------------- */
export const getExpensesByDateRange = async (
  startDate: string,
  endDate: string
): Promise<Expense[]> => {
  try {
    const allExpenses = await getAllExpenses();
    
    return allExpenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      const start = new Date(startDate);
      const end = new Date(endDate);
      
      return expenseDate >= start && expenseDate <= end;
    });
  } catch (error) {
    console.error('Error fetching expenses by date range:', error);
    return [];
  }
};

/* --------------------------------
   Get Recent Expenses (Last N)
--------------------------------- */
export const getRecentExpenses = async (limit: number = 10): Promise<Expense[]> => {
  try {
    const allExpenses = await getAllExpenses();
    return allExpenses.slice(0, limit);
  } catch (error) {
    console.error('Error fetching recent expenses:', error);
    return [];
  }
};