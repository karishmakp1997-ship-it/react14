import React, { useState } from "react";

const Task10_DynamicFields = () => {
  const [fields, setFields] = useState([""]);

  const handleAdd = () => setFields([...fields, ""]);
  const handleChange = (index, value) => {
    const newFields = [...fields];
    newFields[index] = value;
    setFields(newFields);
  };

  return (
    <div className="task">
      <h3>Task 10: Dynamic Form Fields</h3>
      {fields.map((val, index) => (
        <input
          key={index}
          value={val}
          onChange={(e) => handleChange(index, e.target.value)}
          placeholder={`Field ${index + 1}`}
          style={{ display: "block", marginBottom: "5px" }}
        />
      ))}
      <button onClick={handleAdd}>Add Field</button>
      <p>Values: {fields.join(", ")}</p>
    </div>
  );
};

export default Task10_DynamicFields;
