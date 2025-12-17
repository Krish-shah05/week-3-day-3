import { useEffect, useState } from "react";

function App() {
  // store users from backend
  const [users, setUsers] = useState([]);

  // input value
  const [name, setName] = useState("");

  // message (success / error)
  const [message, setMessage] = useState("");

  // 🔹 FETCH DATA WHEN PAGE LOADS
  useEffect(() => {
    fetchUsers();
  }, []);

  // GET API
  const fetchUsers = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/users");
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      setMessage("Error fetching users");
    }
  };

  // POST API
  const addUser = async (e) => {
    e.preventDefault();

    // VALIDATION
    if (name.trim() === "") {
      setMessage("Name cannot be empty");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name }),
      });

      if (response.ok) {
        setMessage("User added successfully");
        setName("");
        fetchUsers(); // refresh list without page reload
      } else {
        setMessage("Failed to add user");
      }
    } catch (error) {
      setMessage("Server error");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User List</h2>

      {/* DISPLAY USERS */}
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.id} - {user.name}
          </li>
        ))}
      </ul>

      <hr />

      <h3>Add New User</h3>

      {/* FORM */}
      <form onSubmit={addUser}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Add User</button>
      </form>

      {/* MESSAGE */}
      {message && <p>{message}</p>}
    </div>
  );
}

export default App;

