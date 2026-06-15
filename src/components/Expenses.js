import { useState } from "react";
import ExpenseCard from "./ExpenseCard";
import ExpenseItem from "./ExpenseItem";
import ExpenseFilter from "./ExpenseFilter";

function Expenses(props) {

  const [filterYear, setFilterYear] = useState("2026");

  const filterChangeHandler = (selectedYear) => {
    setFilterYear(selectedYear);
  };

  const filteredExpenses = props.items.filter((expense) => {
    return (
      expense.date.getFullYear().toString() === filterYear
    );
  });

  let expenseContent = (
    <p style={{ color: "red" }}>
      No Expense Found!
    </p>
  );

  if (filteredExpenses.length > 0) {
    expenseContent = filteredExpenses.map((expense) => (
      <ExpenseItem
        key={expense.id}
        date={expense.date}
        title={expense.title}
        amount={expense.amount}
      />
    ));
  }

  return (
    <ExpenseCard>
      <ExpenseFilter
        selected={filterYear}
        onChangeFilter={filterChangeHandler}
      />

      {expenseContent}
    </ExpenseCard>
  );
}

export default Expenses;