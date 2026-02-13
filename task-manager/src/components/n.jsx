import React, { useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);

  // CREATE
  const addUser = () => {
    if (name === "") return;

    const newUser = {
      id: Date.now(),
      name: name
    };

    setUsers([...users, newUser]);
    setName("");
  };

  // DELETE
  const deleteUser = (id) => {
    const filteredUsers = users.filter((user) => user.id !== id);
    setUsers(filteredUsers);
  };

  // EDIT (Load user data into input)
  const editUser = (user) => {
    setName(user.name);
    setEditingId(user.id);
  };

  // UPDATE
  const updateUser = () => {
    const updatedUsers = users.map((user) =>
      user.id === editingId ? { ...user, name: name } : user
    );

    setUsers(updatedUsers);
    setEditingId(null);
    setName("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Simple CRUD App</h2>

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {editingId ? (
        <button onClick={updateUser}>Update</button>
      ) : (
        <button onClick={addUser}>Add</button>
      )}

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name}
            <button onClick={() => editUser(user)}>Edit</button>
            <button onClick={() => deleteUser(user.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
