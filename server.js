const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

// local in-memory data (mock-data)
let users = [
    { id: 1, name: "Patel Jivan", age: 19, email: "patel.jivan@example.com" },
    { id: 2, name: "Rohit Sharma", age: 38, email: "rohit.sharma@example.com" },
    { id: 3, name: "M.S. Dhoni", age: 40, email: "m.s.dhoni@example.com" },
    { id: 4, name: "Virat Kohli", age: 37, email: "virat.kohli@example.com" },    
];

// 1. GET Route: Retrieve all users
app.get('/users', (req, res) => {
    res.status(200).json({
        message: "Successfully retrieved all user's details",
        users: users,
    });
});





// Start the local server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});