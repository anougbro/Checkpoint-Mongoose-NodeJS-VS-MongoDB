// Import Express and Person model
const express = require('express');
const router = express.Router();
const Person = require('../models/Person');

// ========================
// CREATE OPERATIONS
// ========================

// Create and Save a Single Record
// POST /api/people/create
// This creates a new person document and saves it to the database
router.post('/create', async (req, res) => {
  try {
    // Extract person data from request body
    const { name, age, favoriteFoods } = req.body;
    
    // Create a new Person instance using the constructor
    const person = new Person({
      name,
      age,
      favoriteFoods: favoriteFoods || []
    });
    
    // Save the person document to the database using save() method
    // Using callback: person.save(function(err, data) { ... })
    person.save(function(err, data) {
      if (err) {
        // If error occurs during save, return error response
        return res.status(400).json({ error: err.message });
      }
      // On success, return the saved person data
      res.status(201).json({
        message: 'Person created successfully',
        data: data
      });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create Many Records at Once
// POST /api/people/create-many
// This uses Model.create() to save multiple person documents in one operation
// Great for seeding the database with initial data
router.post('/create-many', async (req, res) => {
  try {
    // Extract array of people from request body
    // Expected format: { people: [{name: 'John', age: 30, favoriteFoods: [...]}, {...}] }
    const arrayOfPeople = req.body.people;
    
    // Validate that arrayOfPeople is provided
    if (!arrayOfPeople || !Array.isArray(arrayOfPeople)) {
      return res.status(400).json({ error: 'Please provide an array of people' });
    }
    
    // Use Model.create() to create and save all documents at once
    // This is more efficient than saving documents individually
    const createdPeople = await Person.create(arrayOfPeople);
    
    res.status(201).json({
      message: `${createdPeople.length} people created successfully`,
      data: createdPeople
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========================
// READ/FIND OPERATIONS
// ========================

// Find All People with a Given Name
// GET /api/people/find-by-name/:name
// Uses Model.find() to search for all documents matching the name
// Returns an array of Person documents
router.get('/find-by-name/:name', async (req, res) => {
  try {
    // Extract name from URL parameters
    const name = req.params.name;
    
    // Use Model.find() to find all people with the specified name
    // find() returns an array (empty if no matches found)
    const people = await Person.find({ name });
    
    res.status(200).json({
      message: `Found ${people.length} person(s) with name "${name}"`,
      data: people
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Find One Person by Favorite Food
// GET /api/people/find-by-food/:food
// Uses Model.findOne() to return only the first matching document
// Returns a single Person document or null if not found
router.get('/find-by-food/:food', async (req, res) => {
  try {
    // Extract food from URL parameters
    const food = req.params.food;
    
    // Use Model.findOne() to find the first person who has the specified food in favorites
    // findOne() returns a single document or null (not an array)
    // We search using $in operator to check if food exists in favoriteFoods array
    const person = await Person.findOne({ 
      favoriteFoods: { $in: [food] } 
    });
    
    if (!person) {
      return res.status(404).json({ 
        message: `No person found with ${food} in favorites` 
      });
    }
    
    res.status(200).json({
      message: `Found person with ${food} in favorites`,
      data: person
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Find Person by ID
// GET /api/people/:id
// Uses Model.findById() to search by MongoDB _id field
// This is the most efficient way to search by ID as MongoDB indexes _id by default
router.get('/:id', async (req, res) => {
  try {
    // Extract person ID from URL parameters
    const personId = req.params.id;
    
    // Use Model.findById() to find the only person with the given _id
    // This is optimized for ID searches and returns a single document or null
    const person = await Person.findById(personId);
    
    if (!person) {
      return res.status(404).json({ 
        message: `Person with ID ${personId} not found` 
      });
    }
    
    res.status(200).json({
      message: 'Person found',
      data: person
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get All People with Query Chains
// GET /api/people/search/burritos
// Chains multiple query helpers: find(), sort(), limit(), select(), exec()
// This demonstrates building complex queries with method chaining
router.get('/search/burritos/list', async (req, res) => {
  try {
    // Chain search query helpers to narrow results:
    // 1. find() - Find all people who like burritos
    // 2. sort() - Sort results by name (1 = ascending, -1 = descending)
    // 3. limit() - Limit to 2 documents max
    // 4. select() - Hide the age field from results (use '-age' to exclude)
    // 5. exec() - Execute the query and pass callback with done(err, data)
    
    Person.find({ favoriteFoods: { $in: ['burritos'] } })
      .sort({ name: 1 })          // Sort by name in ascending order
      .limit(2)                    // Limit to 2 results
      .select('-age')              // Hide age field from results
      .exec(function(err, data) {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        
        res.status(200).json({
          message: 'Found people who like burritos (sorted, limited to 2, age hidden)',
          count: data.length,
          data: data
        });
      });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========================
// UPDATE OPERATIONS
// ========================

// Update by Finding, Editing, and Saving
// PUT /api/people/:id/add-food/:food
// Classic update pattern: Find -> Edit -> Save
// This demonstrates the traditional approach to updating documents
router.put('/:id/add-food/:food', async (req, res) => {
  try {
    const personId = req.params.id;
    const food = req.params.food;
    
    // Step 1: Find the person by _id using findById()
    const person = await Person.findById(personId);
    
    if (!person) {
      return res.status(404).json({ 
        message: `Person with ID ${personId} not found` 
      });
    }
    
    // Step 2: Edit the document - Add food to favoriteFoods array using Array.push()
    // Check if food already exists to avoid duplicates
    if (!person.favoriteFoods.includes(food)) {
      person.favoriteFoods.push(food);
    }
    
    // IMPORTANT: If favoriteFoods is declared as an Array without specifying type,
    // it defaults to Mixed type. In that case, you must call markModified() before save()
    // For clarity and best practice, we include it here:
    person.markModified('favoriteFoods');
    
    // Step 3: Save the updated person back to the database using save() method
    person.save(function(err, data) {
      if (err) {
        return res.status(400).json({ error: err.message });
      }
      
      res.status(200).json({
        message: `${food} added to ${data.name}'s favorite foods`,
        data: data
      });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update Using findOneAndUpdate()
// PUT /api/people/update-age/:name/:age
// Modern update approach that finds and updates in one operation
// Must pass { new: true } option to return the updated document
router.put('/update-age/:name/:age', async (req, res) => {
  try {
    const personName = req.params.name;
    const newAge = parseInt(req.params.age);
    
    // Use Model.findOneAndUpdate() to find by name and set age to 20
    // Syntax: findOneAndUpdate(query, update, options)
    // IMPORTANT: Pass { new: true } option to return the updated document
    // Without this option, it returns the unmodified document before update
    const person = await Person.findOneAndUpdate(
      { name: personName },              // Query: find person with this name
      { age: newAge },                   // Update: set age to new value
      { new: true }                      // Options: return updated document
    );
    
    if (!person) {
      return res.status(404).json({ 
        message: `Person with name "${personName}" not found` 
      });
    }
    
    res.status(200).json({
      message: `${personName}'s age updated to ${newAge}`,
      data: person
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========================
// DELETE OPERATIONS
// ========================

// Delete One Person by ID
// DELETE /api/people/:id
// Uses findByIdAndRemove() or findOneAndRemove()
// These methods delete the document and pass it to the callback
router.delete('/:id', async (req, res) => {
  try {
    const personId = req.params.id;
    
    // Use findByIdAndRemove() to delete a person by _id
    // This method:
    // 1. Finds the document with the given ID
    // 2. Removes it from the database
    // 3. Returns the removed document
    // Note: Some newer versions of Mongoose recommend findByIdAndDelete()
    const removedPerson = await Person.findByIdAndRemove(personId);
    
    if (!removedPerson) {
      return res.status(404).json({ 
        message: `Person with ID ${personId} not found` 
      });
    }
    
    res.status(200).json({
      message: `Person "${removedPerson.name}" deleted successfully`,
      data: removedPerson
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete Many People by Name
// DELETE /api/people/delete-by-name/:name
// Uses Model.remove() to delete multiple documents matching a query
// The result is NOT the deleted documents, but a JSON object with operation info
router.delete('/delete-by-name/:name', async (req, res) => {
  try {
    const personName = req.params.name;
    
    // Use Model.remove() to delete all people with the specified name
    // Pass a query document with the name field set
    // IMPORTANT: Model.remove() does NOT return the deleted documents
    // Instead it returns a JSON object containing operation outcome and number of deleted items
    Person.remove({ name: personName }, function(err, result) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      
      // result object contains info about the operation
      // result.deletedCount tells how many documents were deleted
      res.status(200).json({
        message: `Deleted all people named "${personName}"`,
        deletedCount: result.deletedCount || 0,
        result: result
      });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get All People
// GET /api/people
// Simple endpoint to retrieve all people from database
router.get('/', async (req, res) => {
  try {
    const people = await Person.find({});
    res.status(200).json({
      count: people.length,
      data: people
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
