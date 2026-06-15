import ExpenseCard from "./ExpenseCard";
import ExpenseDate from "./ExpenseDate";
import { useState } from "react";

function ExpenseItem(props) {
  const [title, setTitle] = useState(props.title);

  const clickHandler = () => {
    setTitle("Updated!");
    console.log(title);
  };

  return (
    <ExpenseCard>
      <h2>Expense Items</h2>
      <div>
        <ExpenseDate date={props.date} />
      </div>
      <div>{title}</div>
      <div>{props.amount}</div>

      <button onClick={clickHandler}>
        Click Me to Change
      </button>
    </ExpenseCard>
  );
}

export default ExpenseItem;