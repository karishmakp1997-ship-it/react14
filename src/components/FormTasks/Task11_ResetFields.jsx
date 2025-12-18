import React, { useState } from "react";

const Task11_ResetFields = () => {
  const [form, setForm] = useState({ name: "", email: "" });

  const handleReset = () => setForm({ name: "", email: "" });

  return (
    <div className="task">
      <h3>Task 11: Reset Form Fields</h3>
      <input
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <button onClick={handleReset}>Reset</button>
      <p>
        Name: {form.name}, Email: {form.email}
      </p>
    </div>
  );
};

export default Task11_ResetFields;
