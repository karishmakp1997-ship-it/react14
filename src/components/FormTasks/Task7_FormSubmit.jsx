import React, { useState } from "react";

const Task7_FormSubmit = () => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Submitted Value: " + input);
  };

  return (
    <div className="task">
      <h3>Task 7: Form Submission Alert</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type something"
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Task7_FormSubmit;
