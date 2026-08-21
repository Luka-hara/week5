const express = require('express');
const cors = require('cors');
const User = require('./user');

const app = express();
const PORT = 3000;

// allow the Angular dev server (localhost:4200) to call this API
app.use(cors());
// parse JSON request bodies
app.use(express.json());

// hardcoded array of users - stands in for a database for now
const users = [
  new User('alice', '1998-04-12', 27, 'alice@example.com', 'password1', false),
  new User('bob', '1995-11-02', 30, 'bob@example.com', 'password2', false),
  new User('carol', '2000-07-23', 25, 'carol@example.com', 'password3', false),
];

// POST /api/auth - checks submitted email/password against the users array
app.post('/api/auth', (req, res) => {
  const { email, password } = req.body;

  const match = users.find(
    (u) => u.email === email && u.password === password
  );

  if (match) {
    // send back everything except the password, with valid = true
    res.json({
      username: match.username,
      birthdate: match.birthdate,
      age: match.age,
      email: match.email,
      valid: true,
    });
  } else {
    // no match - send back valid = false
    res.json({
      valid: false,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
