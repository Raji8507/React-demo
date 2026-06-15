function ExpenseFilter(props) {
  const dropdownHandler = (event) => {
    props.onChangeFilter(event.target.value);
  };

  return (
    <div>
      <label>Filter by Year</label>

      <select
        value={props.selected}
        onChange={dropdownHandler}
      >
        <option value="2023">2023</option>
        <option value="2024">2024</option>
        <option value="2025">2025</option>
        <option value="2026">2026</option>
      </select>
    </div>
  );
}

export default ExpenseFilter;