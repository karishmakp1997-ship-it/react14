import React, { useState } from "react";

const Task8_PreventDefault = () => {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted with: " + value);
  };

  return (
    <div className="task">
      <h3>Task 8: Prevent Default Behavior</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type here"
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Task8_PreventDefault;
