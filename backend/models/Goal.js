const mongoose = require('mongoose');
const GoalSchema = new mongoose.Schema({
    task: String,
    category: { type: String, default: 'Solid' },
    createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Goal', GoalSchema);