// Import React hooks and components
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// Axios instance with base URL for API requests
const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// Main App Component
function App() {
  // State management for people list
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Form states for creating a single person
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    favoriteFoods: ''
  });

  // Form states for bulk creating people
  const [bulkCreateMode, setBulkCreateMode] = useState(false);
  const [bulkData, setBulkData] = useState('');

  // Form states for search operations
  const [searchName, setSearchName] = useState('');
  const [searchFood, setSearchFood] = useState('');
  const [searchId, setSearchId] = useState('');

  // Form states for updates
  const [updatePersonName, setUpdatePersonName] = useState('');
  const [updateAge, setUpdateAge] = useState('');
  const [addFoodPersonId, setAddFoodPersonId] = useState('');
  const [addFoodName, setAddFoodName] = useState('');

  // Form states for deletion
  const [deletePersonId, setDeletePersonId] = useState('');
  const [deletePersonName, setDeletePersonName] = useState('');

  // ========================
  // UTILITY FUNCTIONS
  // ========================

  // Fetch all people from database
  const fetchAllPeople = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/people');
      setPeople(response.data.data);
      showSuccess(`Loaded ${response.data.count} people`);
    } catch (err) {
      showError('Failed to fetch people: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Display success message that fades away
  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  // Display error message
  const showError = (message) => {
    setError(message);
    setTimeout(() => setError(null), 5000);
  };

  // Load people on component mount
  useEffect(() => {
    fetchAllPeople();
  }, []);

  // ========================
  // CREATE OPERATIONS
  // ========================

  // Handle create single person form input changes
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Create a single person
  const handleCreatePerson = async (e) => {
    e.preventDefault();
    try {
      // Parse favorite foods as array (comma-separated)
      const foods = formData.favoriteFoods
        .split(',')
        .map(food => food.trim())
        .filter(food => food);

      const response = await api.post('/people/create', {
        name: formData.name,
        age: formData.age ? parseInt(formData.age) : undefined,
        favoriteFoods: foods
      });

      // Reset form and refresh people list
      setFormData({ name: '', age: '', favoriteFoods: '' });
      fetchAllPeople();
      showSuccess(`Person "${response.data.data.name}" created successfully!`);
    } catch (err) {
      showError('Failed to create person: ' + err.response?.data?.error || err.message);
    }
  };

  // Create multiple people at once
  const handleCreateMany = async () => {
    try {
      // Parse JSON input
      const people = JSON.parse(bulkData);
      if (!Array.isArray(people)) {
        showError('Please provide a valid JSON array of people');
        return;
      }

      const response = await api.post('/people/create-many', { people });
      setBulkData('');
      fetchAllPeople();
      showSuccess(response.data.message);
    } catch (err) {
      showError('Failed to create people: ' + (err.response?.data?.error || err.message));
    }
  };

  // ========================
  // SEARCH/FIND OPERATIONS
  // ========================

  // Find all people with a given name
  const handleFindByName = async () => {
    if (!searchName.trim()) {
      showError('Please enter a name');
      return;
    }
    try {
      setLoading(true);
      const response = await api.get(`/people/find-by-name/${searchName}`);
      setPeople(response.data.data);
      showSuccess(`Found ${response.data.data.length} person(s) named "${searchName}"`);
    } catch (err) {
      showError('Search failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Find one person by favorite food
  const handleFindByFood = async () => {
    if (!searchFood.trim()) {
      showError('Please enter a food name');
      return;
    }
    try {
      setLoading(true);
      const response = await api.get(`/people/find-by-food/${searchFood}`);
      setPeople(response.data.data ? [response.data.data] : []);
      showSuccess(response.data.message);
    } catch (err) {
      showError('Search failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Find person by ID
  const handleFindById = async () => {
    if (!searchId.trim()) {
      showError('Please enter a person ID');
      return;
    }
    try {
      setLoading(true);
      const response = await api.get(`/people/${searchId}`);
      setPeople([response.data.data]);
      showSuccess('Person found');
    } catch (err) {
      showError('Search failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Get people who like burritos with chained queries
  const handleFindBurritos = async () => {
    try {
      setLoading(true);
      const response = await api.get('/people/search/burritos/list');
      setPeople(response.data.data);
      showSuccess(response.data.message);
    } catch (err) {
      showError('Search failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // ========================
  // UPDATE OPERATIONS
  // ========================

  // Update person's age using findOneAndUpdate
  const handleUpdateAge = async () => {
    if (!updatePersonName.trim() || !updateAge.trim()) {
      showError('Please enter both name and age');
      return;
    }
    try {
      const response = await api.put(`/people/update-age/${updatePersonName}/${updateAge}`);
      setUpdatePersonName('');
      setUpdateAge('');
      fetchAllPeople();
      showSuccess(response.data.message);
    } catch (err) {
      showError('Update failed: ' + err.response?.data?.message || err.message);
    }
  };

  // Add food to person's favorites using find-edit-save pattern
  const handleAddFood = async () => {
    if (!addFoodPersonId.trim() || !addFoodName.trim()) {
      showError('Please enter person ID and food name');
      return;
    }
    try {
      const response = await api.put(`/people/${addFoodPersonId}/add-food/${addFoodName}`);
      setAddFoodPersonId('');
      setAddFoodName('');
      fetchAllPeople();
      showSuccess(response.data.message);
    } catch (err) {
      showError('Update failed: ' + err.response?.data?.message || err.message);
    }
  };

  // ========================
  // DELETE OPERATIONS
  // ========================

  // Delete person by ID
  const handleDeleteById = async () => {
    if (!deletePersonId.trim()) {
      showError('Please enter a person ID');
      return;
    }
    if (!window.confirm('Are you sure you want to delete this person?')) {
      return;
    }
    try {
      const response = await api.delete(`/people/${deletePersonId}`);
      setDeletePersonId('');
      fetchAllPeople();
      showSuccess(response.data.message);
    } catch (err) {
      showError('Delete failed: ' + err.response?.data?.message || err.message);
    }
  };

  // Delete all people with a given name
  const handleDeleteByName = async () => {
    if (!deletePersonName.trim()) {
      showError('Please enter a person name');
      return;
    }
    if (!window.confirm(`Are you sure you want to delete all people named "${deletePersonName}"?`)) {
      return;
    }
    try {
      const response = await api.delete(`/people/delete-by-name/${deletePersonName}`);
      setDeletePersonName('');
      fetchAllPeople();
      showSuccess(`${response.data.deletedCount} person(s) deleted`);
    } catch (err) {
      showError('Delete failed: ' + err.response?.data?.message || err.message);
    }
  };

  // ========================
  // RENDER
  // ========================

  return (
    <div className="App">
      <header className="header">
        <h1>🗄️ MongoDB & Mongoose CRUD Manager</h1>
        <p>Complete database operations with React frontend</p>
      </header>

      {/* Messages Display */}
      {error && <div className="alert alert-error">{error}</div>}
      {successMessage && <div className="alert alert-success">{successMessage}</div>}

      <div className="container">
        {/* CREATE SECTION */}
        <section className="section create-section">
          <h2>📝 CREATE OPERATIONS</h2>
          
          {/* Single Person Creation */}
          <div className="subsection">
            <h3>Create Single Person</h3>
            <form onSubmit={handleCreatePerson} className="form">
              <input
                type="text"
                name="name"
                placeholder="Name (required)"
                value={formData.name}
                onChange={handleFormChange}
                required
              />
              <input
                type="number"
                name="age"
                placeholder="Age"
                value={formData.age}
                onChange={handleFormChange}
              />
              <input
                type="text"
                name="favoriteFoods"
                placeholder="Favorite foods (comma-separated)"
                value={formData.favoriteFoods}
                onChange={handleFormChange}
              />
              <button type="submit" className="btn btn-primary">Create Person</button>
            </form>
          </div>

          {/* Bulk People Creation */}
          <div className="subsection">
            <h3>Create Multiple People</h3>
            <textarea
              placeholder='[{"name":"John","age":30,"favoriteFoods":["pizza"]},{"name":"Jane","age":28,"favoriteFoods":["salad"]}]'
              value={bulkData}
              onChange={(e) => setBulkData(e.target.value)}
              className="textarea"
            />
            <button onClick={handleCreateMany} className="btn btn-primary">Create Many</button>
          </div>
        </section>

        {/* SEARCH SECTION */}
        <section className="section search-section">
          <h2>🔍 SEARCH & FIND OPERATIONS</h2>
          
          <div className="subsection">
            <h3>Find by Name</h3>
            <div className="input-group">
              <input
                type="text"
                placeholder="Enter name"
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
              />
              <button onClick={handleFindByName} className="btn btn-secondary">Find by Name</button>
            </div>
          </div>

          <div className="subsection">
            <h3>Find by Favorite Food</h3>
            <div className="input-group">
              <input
                type="text"
                placeholder="Enter food name"
                value={searchFood}
                onChange={(e) => setSearchFood(e.target.value)}
              />
              <button onClick={handleFindByFood} className="btn btn-secondary">Find by Food</button>
            </div>
          </div>

          <div className="subsection">
            <h3>Find by ID</h3>
            <div className="input-group">
              <input
                type="text"
                placeholder="Enter person ID"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
              />
              <button onClick={handleFindById} className="btn btn-secondary">Find by ID</button>
            </div>
          </div>

          <div className="subsection">
            <h3>Advanced: Find Burrito Lovers</h3>
            <p className="info-text">Demonstrates chained queries: find().sort().limit().select().exec()</p>
            <button onClick={handleFindBurritos} className="btn btn-secondary">Find Burrito Lovers</button>
          </div>
        </section>

        {/* UPDATE SECTION */}
        <section className="section update-section">
          <h2>✏️ UPDATE OPERATIONS</h2>

          <div className="subsection">
            <h3>Update Age by Name (findOneAndUpdate)</h3>
            <div className="input-group">
              <input
                type="text"
                placeholder="Name"
                value={updatePersonName}
                onChange={(e) => setUpdatePersonName(e.target.value)}
              />
              <input
                type="number"
                placeholder="New age"
                value={updateAge}
                onChange={(e) => setUpdateAge(e.target.value)}
              />
              <button onClick={handleUpdateAge} className="btn btn-warning">Update Age</button>
            </div>
          </div>

          <div className="subsection">
            <h3>Add Food to Favorites (Find-Edit-Save)</h3>
            <div className="input-group">
              <input
                type="text"
                placeholder="Person ID"
                value={addFoodPersonId}
                onChange={(e) => setAddFoodPersonId(e.target.value)}
              />
              <input
                type="text"
                placeholder="Food name"
                value={addFoodName}
                onChange={(e) => setAddFoodName(e.target.value)}
              />
              <button onClick={handleAddFood} className="btn btn-warning">Add Food</button>
            </div>
          </div>
        </section>

        {/* DELETE SECTION */}
        <section className="section delete-section">
          <h2>🗑️ DELETE OPERATIONS</h2>

          <div className="subsection">
            <h3>Delete by ID (findByIdAndRemove)</h3>
            <div className="input-group">
              <input
                type="text"
                placeholder="Person ID"
                value={deletePersonId}
                onChange={(e) => setDeletePersonId(e.target.value)}
              />
              <button onClick={handleDeleteById} className="btn btn-danger">Delete by ID</button>
            </div>
          </div>

          <div className="subsection">
            <h3>Delete by Name (remove)</h3>
            <div className="input-group">
              <input
                type="text"
                placeholder="Person name"
                value={deletePersonName}
                onChange={(e) => setDeletePersonName(e.target.value)}
              />
              <button onClick={handleDeleteByName} className="btn btn-danger">Delete by Name</button>
            </div>
          </div>

          <div className="subsection">
            <button onClick={fetchAllPeople} className="btn btn-info">Refresh All People</button>
          </div>
        </section>

        {/* PEOPLE LIST SECTION */}
        <section className="section list-section">
          <h2>👥 People in Database ({people.length})</h2>
          
          {loading && <p className="loading">Loading...</p>}
          
          {people.length === 0 && !loading && (
            <p className="no-data">No people found. Create some to get started!</p>
          )}

          <div className="people-grid">
            {people.map(person => (
              <div key={person._id} className="person-card">
                <h4>{person.name}</h4>
                <p><strong>Age:</strong> {person.age || 'Not set'}</p>
                <p><strong>ID:</strong> <code>{person._id}</code></p>
                <p>
                  <strong>Favorite Foods:</strong>
                  {person.favoriteFoods && person.favoriteFoods.length > 0 ? (
                    <ul>
                      {person.favoriteFoods.map((food, idx) => (
                        <li key={idx}>{food}</li>
                      ))}
                    </ul>
                  ) : (
                    <em>None</em>
                  )}
                </p>
                {person.createdAt && (
                  <p className="timestamp">Created: {new Date(person.createdAt).toLocaleDateString()}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
