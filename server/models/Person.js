// Import mongoose library for database operations
const mongoose = require('mongoose');

// Define the Person Schema with required fields and validators
// This schema defines the structure of Person documents in MongoDB
const personSchema = new mongoose.Schema({
  // Name field - required string, must be provided for each person
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  
  // Age field - optional number to store person's age
  age: {
    type: Number,
    min: 0,
    max: 150
  },
  
  // FavoriteFoods field - array of strings to store multiple food preferences
  // Important: Explicitly define as array of strings to avoid Mixed type issues
  favoriteFoods: [String],
  
  // Optional: Added timestamps to track when documents are created/updated
  createdAt: {
    type: Date,
    default: Date.now
  },
  
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
personSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Create and export the Person model based on the schema
// The model is used to interact with the 'people' collection in MongoDB
const Person = mongoose.model('Person', personSchema);

module.exports = Person;
