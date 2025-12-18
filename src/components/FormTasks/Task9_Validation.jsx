import React, { useState } from "react";

const Task9_Validation = () => {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) {
      setError("Input cannot be empty");
    } else {
      setError("");
      alert("Submitted: " + value);
    }
  };

  return (
    <div className="task">
      <h3>Task 9: Validation Message</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter something"
        />
        <button type="submit">Submit</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default Task9_Validation;
