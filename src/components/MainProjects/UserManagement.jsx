import React, { useState } from "react";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editingIndex, setEditingIndex] = useState(null);

  const addUser = () => {
    if (!form.name || !form.email) return;
    if (editingIndex !== null) {
      const newUsers = [...users];
      newUsers[editingIndex] = form;
      setUsers(newUsers);
      setEditingIndex(null);
    } else {
      setUsers([...users, form]);
    }
    setForm({ name: "", email: "" });
  };

  const editUser = (index) => {
    setForm(users[index]);
    setEditingIndex(index);
  };

  const deleteUser = (index) => {
    if (window.confirm("Delete this user?")) {
      setUsers(users.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="project">
      <h3>Main Project 4: User Management System</h3>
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
      <button onClick={addUser}>{editingIndex !== null ? "Update" : "Add"}</button>
      <ul>
        {users.map((u, i) => (
          <li key={i}>
            {u.name} ({u.email}){" "}
            <button onClick={() => editUser(i)}>Edit</button>
            <button onClick={() => deleteUser(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserManagement;
