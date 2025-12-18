import React, { useState } from "react";

const Task6_RadioButton = () => {
  const [selected, setSelected] = useState("");

  return (
    <div className="task">
      <h3>Task 6: Radio Button Group</h3>
      <label>
        <input
          type="radio"
          name="option"
          value="A"
          checked={selected === "A"}
          onChange={(e) => setSelected(e.target.value)}
        />{" "}
        A
      </label>
      <label>
        <input
          type="radio"
          name="option"
          value="B"
          checked={selected === "B"}
          onChange={(e) => setSelected(e.target.value)}
        />{" "}
        B
      </label>
      <label>
        <input
          type="radio"
          name="option"
          value="C"
          checked={selected === "C"}
          onChange={(e) => setSelected(e.target.value)}
        />{" "}
        C
      </label>
      <p>Selected: {selected}</p>
    </div>
  );
};

export default Task6_RadioButton;
