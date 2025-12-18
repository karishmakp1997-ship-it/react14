import React, { useState } from "react";

const Task1_BasicInput = () => {
  const [value, setValue] = useState("");

  return (
    <div className="task">
      <h3>Task 1: Basic Controlled Input</h3>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Type something"
      />
      <p>Value: {value}</p>
    </div>
  );
};

export default Task1_BasicInput;
