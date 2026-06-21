const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

// Start the local server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});