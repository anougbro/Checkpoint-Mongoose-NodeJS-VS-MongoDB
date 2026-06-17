// Import required dependencies
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import routes
const personRoutes = require('./routes/personRoutes');

// Initialize Express application
const app = express();

// Middleware setup
// Enable CORS to allow requests from React frontend
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// Parse incoming URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

// ========================
// MONGODB CONNECTION
// ========================

// Get MongoDB URI from environment variables
// Make sure to create a .env file with MONGO_URI variable
// Example: MONGO_URI="mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/mongoose_db?retryWrites=true&w=majority"
const mongoUri = process.env.MONGO_URI;

if (!mongoUri) {
  console.error('ERROR: MONGO_URI not found in .env file');
  console.error('Please create a .env file and add your MongoDB Atlas URI');
  process.exit(1);
}

// Connect to MongoDB using Mongoose
// Using the recommended connection syntax with useNewUrlParser and useUnifiedTopology options
mongoose.connect(mongoUri, { 
  useNewUrlParser: true, 
  useUnifiedTopology: true 
});

// Get the connection object to listen for connection events
const connection = mongoose.connection;

// Listen for connection success
connection.once('open', () => {
  console.log('✓ MongoDB connection established successfully!');
  console.log('Database: Connected to MongoDB Atlas');
});

// Listen for connection errors
connection.on('error', (err) => {
  console.error('✗ MongoDB connection error:', err.message);
});

// Listen for disconnection
connection.on('disconnected', () => {
  console.log('MongoDB connection disconnected');
});

// ========================
// API ROUTES
// ========================

// Base API endpoint to check if server is running
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    message: 'Server is running',
    database: 'MongoDB connection active'
  });
});

// Mount person routes at /api/people
// All person-related endpoints will be prefixed with /api/people
app.use('/api/people', personRoutes);

// ========================
// ERROR HANDLING
// ========================

// 404 Not Found handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    message: `${req.method} ${req.path} is not a valid endpoint`
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message
  });
});

// ========================
// SERVER STARTUP
// ========================

// Get port from environment variables or use default 5000
const PORT = process.env.PORT || 5000;

// Start the Express server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════╗
║     Mongoose MongoDB Express Server            ║
║              Running on PORT ${PORT}              ║
╚════════════════════════════════════════════════╝

Available API Endpoints:
  GET    /api/health                    - Check server status
  POST   /api/people/create             - Create single person
  POST   /api/people/create-many        - Create multiple people
  GET    /api/people                    - Get all people
  GET    /api/people/:id                - Find person by ID
  GET    /api/people/find-by-name/:name - Find people by name
  GET    /api/people/find-by-food/:food - Find person by favorite food
  GET    /api/people/search/burritos/list - Chain query example
  PUT    /api/people/:id/add-food/:food - Add food to favorites
  PUT    /api/people/update-age/:name/:age - Update person's age
  DELETE /api/people/:id                - Delete person by ID
  DELETE /api/people/delete-by-name/:name - Delete by name

Frontend: http://localhost:3000
  `);
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Closing server gracefully...');
  connection.close(() => {
    console.log('MongoDB connection closed');
    process.exit(0);
  });
});
