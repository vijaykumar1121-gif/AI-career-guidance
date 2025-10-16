import React, { useState } from "react";

// Dummy users for demonstration
const initialUsers = [
  { id: 1, name: "Alice Johnson", role: "User", email: "alice@example.com" },
  { id: 2, name: "Bob Smith", role: "Admin", email: "bob@example.com" },
  { id: 3, name: "Chitra Patel", role: "User", email: "chitra@example.com" },
];

export default function AdminPanel() {
  const [users, setUsers] = useState(initialUsers);
  const [name, setName] = useState("");
  const [role, setRole] = useState("User");
  const [email, setEmail] = useState("");

  // Add user handler
  const handleAddUser = (e) => {
    e.preventDefault();
    if (name && email) {
      setUsers([
        ...users,
        {
          id: Date.now(),
          name,
          role,
          email,
        },
      ]);
      setName("");
      setEmail("");
      setRole("User");
    }
  };

  // Delete user handler
  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <h2>Admin Panel</h2>
      <h4>Add User</h4>
      <form onSubmit={handleAddUser} style={{ display: "flex", gap: 10 }}>
        <input
          type="text"
          value={name}
          placeholder="Full Name"
          onChange={e => setName(e.target.value)}
          required
        />
        <input
          type="email"
          value={email}
          placeholder="Email"
          onChange={e => setEmail(e.target.value)}
          required
        />
        <select value={role} onChange={e => setRole(e.target.value)}>
          <option>User</option>
          <option>Admin</option>
        </select>
        <button type="submit">Add</button>
      </form>
      <h4 style={{ marginTop: 30 }}>User List</h4>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Role</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>
                <button onClick={() => handleDelete(u.id)} style={{ color: "red" }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {users.length === 0 && (
            <tr><td colSpan="4" style={{ textAlign: "center" }}>No users</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
