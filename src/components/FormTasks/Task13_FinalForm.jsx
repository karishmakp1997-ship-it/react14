import React, { useState } from "react";

const Task13_FinalForm = () => {
  const [form, setForm] = useState({ name: "", email: "", agree: false });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.agree) {
      alert("Please fill all fields and agree to terms.");
    } else {
      alert(`Submitted: ${form.name}, ${form.email}`);
    }
  };

  return (
    <div className="task">
      <h3>Task 13: Final Form</h3>
      <form onSubmit={handleSubmit}>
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
        <label>
          <input
            type="checkbox"
            checked={form.agree}
            onChange={() => setForm({ ...form, agree: !form.agree })}
          />{" "}
          Agree to terms
        </label>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Task13_FinalForm;
