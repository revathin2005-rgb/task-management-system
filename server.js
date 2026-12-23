
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const errorMiddleware = require('./middleware/errorMiddleware');

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

const frontendOrigins = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(',').map((origin) => origin.trim()).filter(Boolean)
  : true;

app.use(cors({
  origin: frontendOrigins,
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS']
}));

// MongoDB Connection
connectDB();

// Home Route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Task Management API is running!'
  });
});
// Health Check Route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is healthy',
    timestamp: new Date()
  });
});

// Task Routes
app.use('/api/tasks', taskRoutes);
// Route Not Found Middleware
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error Middleware (must be last)
app.use(errorMiddleware);

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
