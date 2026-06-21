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

// 2. GET Route: Retrieve a specific user by ID
app.get('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);

    if (!user) {
        // 404 Not Found: Resource doesn't exist
        return res.status(404).json({ 
            error: "User does not exist with the provided ID, kindly check the ID and try again" 
        });
    }

    res.status(200).json({
        message: "Successfully retrieved user details of the provided ID",
        user: user
    });
});


// 3. POST Route: Create a new user
app.post('/users', (req, res) => {
    const { name, age, email } = req.body;

    // Input Validation
    if (!name || typeof name !== 'string' || name.trim() === '' ) {
        // 400 Bad Request: Invalid payload structure
        return res.status(400).json({ 
            error: "Invalid payload. 'name' is required and must be a string." 
        });
    }
    if (!age || typeof age !== 'number' || age <= 0 ) {
        // 400 Bad Request: Invalid payload structure
        return res.status(400).json({ 
            error: "Invalid payload. 'age' is required and must be a positive number." 
        });
    }
    if (!email || typeof email !== 'string' || !email.includes('@') || !email.includes('.')) {
        // 400 Bad Request: Invalid payload structure
        return res.status(400).json({ 
            error: "Invalid payload. 'email' is required and must be a valid email address." 
        });
    }

    const newUser = {
        id: users.length + 1, // Auto-increment logic
        name: name,
        age: age,
        email: email
    };

    users.push(newUser);

    // 201 Created: Successful POST resource creation
    res.status(201).json({
        message: "Successfully created user",
        user: newUser
    });
});


// Start the local server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});