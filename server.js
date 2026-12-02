
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/Studentroutes');

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Database connection
connectDB();

// Student routes
app.use('/api/students', studentRoutes);

// Home route
app.get('/', (req, res) => {
    res.send("Student API is Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
