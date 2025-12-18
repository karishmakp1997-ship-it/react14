import React, { useState } from "react";

const Task4_SelectDropdown = () => {
  const [option, setOption] = useState("");

  return (
    <div className="task">
      <h3>Task 4: Select Dropdown</h3>
      <select value={option} onChange={(e) => setOption(e.target.value)}>
        <option value="">--Select an option--</option>
        <option value="Option 1">Option 1</option>
        <option value="Option 2">Option 2</option>
        <option value="Option 3">Option 3</option>
      </select>
      <p>Selected: {option}</p>
    </div>
  );
};

export default Task4_SelectDropdown;
