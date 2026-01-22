const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Temporary Storage (No MongoDB Needed)
let temporaryGoals = [
    { _id: "1", task: "Master Vishal's First Goal", status: "Solid" }
];

// GET Route: Data dikhane ke liye
app.get('/api/goals', (req, res) => {
    console.log("Master, data screen par bhej raha hoon...");
    res.json(temporaryGoals);
});

// POST Route: Naya data add karne ke liye
app.post('/api/goals', (req, res) => {
    const newGoal = {
        _id: Math.random().toString(36).substr(2, 9), // Fake ID
        task: req.body.task,
        status: "Solid"
    };
    temporaryGoals.push(newGoal);
    console.log("Naya goal save ho gaya, Master:", newGoal.task);
    res.json(newGoal);
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`
    -------------------------------------------
    🚀 Server is running on Port ${PORT}
    🌴 SOLID PALM TREE: Temporary Mode Active
    ✅ No MongoDB Required!
    -------------------------------------------
    `);
});