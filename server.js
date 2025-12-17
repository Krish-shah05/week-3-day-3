const express = require("express");
const cors = require("cors");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // IMPORTANT for POST data

// Dummy users data
let users = [
  { id: 1, name: "Rahul" },
  { id: 2, name: "Amit" }
];

// GET users
app.get("/api/users", (req, res) => {
  res.json(users);
});

// POST add user
app.post("/api/users", (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name
  };

  users.push(newUser);

  res.status(201).json({
    message: "User added successfully",
    user: newUser
  });
});

// Server start
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
