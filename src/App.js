import { useState } from "react";
import Expenses from "./components/Expenses";
import NewExpense from "./components/NewExpense";

function App() {

  const initialExpenses = [
    {
      id: "e1",
      title: "School Fees",
      amount: 35000,
      date: new Date(2026, 5, 11),
    },
    {
      id: "e2",
      title: "Travel Expenses",
      amount: 5000,
      date: new Date(2026, 5, 12),
    },
    {
      id: "e3",
      title: "Groceries",
      amount: 8000,
      date: new Date(2026, 5, 13),
    },
  ];

  const [expenses, setExpenses] = useState(initialExpenses);

  const addExpenseHandler = (expense) => {
    setExpenses((prevExpenses) => {
      return [expense, ...prevExpenses];
    });
  };

  return (
    <div>
      <NewExpense onAddExpense={addExpenseHandler} />
      <Expenses items={expenses} />
    </div>
  );
}

export default App;