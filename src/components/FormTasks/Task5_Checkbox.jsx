import React, { useState } from "react";

const Task5_Checkbox = () => {
  const [checked, setChecked] = useState(false);

  return (
    <div className="task">
      <h3>Task 5: Checkbox Input</h3>
      <label>
        <input
          type="checkbox"
          checked={checked}
          onChange={() => setChecked(!checked)}
        />{" "}
        Check me
      </label>
      <p>Checked: {checked ? "True" : "False"}</p>
    </div>
  );
};

export default Task5_Checkbox;
