import React, { useState } from "react";

function AddUser({ onAdd }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    city: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      name: form.name,
      email: form.email,
      address: { city: form.city }
    });
    setForm({ name: "", email: "", city: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
      />
      <input
        placeholder="City"
        value={form.city}
        onChange={(e) => setForm({ ...form, city: e.target.value })}
        required
      />
      <button type="submit">Add User</button>
    </form>
  );
}

export default AddUser;