import { useState } from "react";

function ExpenseForm(props) {

  const [userInput, setUserInput] = useState({
    iDate: "",
    iTitle: "",
    iAmt: ""
  });

  const inputHandler = (field, value) => {
    setUserInput((prevState) => {
      return {
        ...prevState,
        [field]: value
      };
    });
  };

  const submitHandler = (event) => {
    event.preventDefault();

    const expenseData = {
      title: userInput.iTitle,
      amount: +userInput.iAmt,
      date: new Date(userInput.iDate),
    };

    console.log(expenseData);

    props.onSaveExpenseData(expenseData);

    setUserInput({
      iDate: "",
      iTitle: "",
      iAmt: ""
    });
  };

  return (
    <form onSubmit={submitHandler}>

      <div>
        <label>Date</label>
        <input
          type="date"
          value={userInput.iDate}
          onChange={(event) =>
            inputHandler("iDate", event.target.value)
          }
        />
      </div>

      <div>
        <label>Title</label>
        <input
          type="text"
          value={userInput.iTitle}
          onChange={(event) =>
            inputHandler("iTitle", event.target.value)
          }
        />
      </div>

      <div>
        <label>Amount</label>
        <input
          type="number"
          min="1"
          step="1"
          value={userInput.iAmt}
          onChange={(event) =>
            inputHandler("iAmt", event.target.value)
          }
        />
      </div>

      <button type="submit">
        Add Expense
      </button>

    </form>
  );
}

export default ExpenseForm;