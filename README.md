# 🗄️ MongoDB & Mongoose CRUD Manager

A complete full-stack application demonstrating all MongoDB and Mongoose operations with a modern React frontend.

## 📋 Project Overview

This project implements all the Mongoose checkpoint requirements:
- **Database Operations**: Create, Read, Update, Delete (CRUD)
- **MongoDB Atlas Integration**: Cloud database connectivity
- **React Frontend**: Interactive UI for all operations
- **Express Backend**: RESTful API for database operations
- **Fully Commented Code**: Every function and operation is documented

## 🏗️ Project Structure

```
mongoose-react-app/
├── server/                      # Backend Express server
│   ├── models/
│   │   └── Person.js           # Mongoose Person schema/model
│   ├── routes/
│   │   └── personRoutes.js      # All CRUD operation routes
│   └── server.js               # Express server setup & MongoDB connection
├── client/                      # React frontend
│   ├── public/
│   │   └── index.html          # HTML entry point
│   └── src/
│       ├── App.js              # Main React component
│       ├── App.css             # Styling
│       ├── index.js            # React root
│       └── index.css           # Base styles
├── package.json                # Backend dependencies
├── .env.example                # Environment variables template
└── README.md                   # This file
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (free at https://www.mongodb.com/cloud/atlas)

### Step 1: Create MongoDB Atlas Database

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new project and cluster
4. Create a database user with a strong password
5. Get your connection string (it will look like):
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/mongoose_db?retryWrites=true&w=majority
   ```

### Step 2: Setup Environment Variables

1. Rename `.env.example` to `.env`
2. Replace the MONGO_URI with your MongoDB Atlas connection string:
   ```
   MONGO_URI="mongodb+srv://your_username:your_password@cluster0.xxxxx.mongodb.net/mongoose_db?retryWrites=true&w=majority"
   PORT=5000
   ```

### Step 3: Install Dependencies

**Backend:**
```bash
npm install
```

**Frontend:**
```bash
cd client
npm install
cd ..
```

### Step 4: Start the Application

**Terminal 1 - Start Backend Server:**
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend will be available at: `http://localhost:5000`

**Terminal 2 - Start Frontend Server:**
```bash
npm run client
```

The frontend will be available at: `http://localhost:3000`

## 📚 MongoDB & Mongoose Operations Implemented

### ✅ CREATE Operations

1. **Create Single Person** - `POST /api/people/create`
   - Creates a person document using the Person constructor and save() method
   - Returns the created person with all fields

2. **Create Multiple People** - `POST /api/people/create-many`
   - Uses Model.create() to save multiple documents at once
   - Great for database seeding with initial data
   - Accepts an array of person objects

### 🔍 READ Operations

1. **Find All People by Name** - `GET /api/people/find-by-name/:name`
   - Uses Model.find() to search for all matching documents
   - Returns an array of people with the specified name

2. **Find One Person by Food** - `GET /api/people/find-by-food/:food`
   - Uses Model.findOne() to return the first matching document
   - Searches favoriteFoods array for the specified food
   - Returns a single person or null

3. **Find Person by ID** - `GET /api/people/:id`
   - Uses Model.findById() for optimized ID searches
   - MongoDB indexes _id by default for fast lookups
   - Returns the person with the specified _id

4. **Advanced Query: Find Burrito Lovers** - `GET /api/people/search/burritos/list`
   - Demonstrates chained query helpers:
     - `.find()` - Find all people who like burritos
     - `.sort()` - Sort by name in ascending order
     - `.limit()` - Limit results to 2 documents
     - `.select()` - Hide the age field
     - `.exec()` - Execute the query with callback

### ✏️ UPDATE Operations

1. **Find and Edit then Save** - `PUT /api/people/:id/add-food/:food`
   - Classic update pattern:
     1. Find the person by _id
     2. Edit: Add food to favoriteFoods array using Array.push()
     3. Save the updated document
   - Uses markModified() for array changes
   - Returns the updated person

2. **findOneAndUpdate** - `PUT /api/people/update-age/:name/:age`
   - Modern approach: Find and update in one operation
   - Uses { new: true } option to return the updated document
   - Finds by name and sets the age field

### 🗑️ DELETE Operations

1. **Delete One Person by ID** - `DELETE /api/people/:id`
   - Uses findByIdAndRemove() to delete by _id
   - Returns the deleted document
   - Verifies deletion with confirmation dialog

2. **Delete Many by Name** - `DELETE /api/people/delete-by-name/:name`
   - Uses Model.remove() to delete all documents matching the name
   - Returns JSON with operation result and deletedCount
   - Does NOT return the deleted documents

## 🎨 Person Schema Structure

```javascript
{
  name: String (required),           // Person's name
  age: Number,                        // Person's age
  favoriteFoods: [String],            // Array of favorite foods
  createdAt: Date (auto),             // Timestamp on creation
  updatedAt: Date (auto)              // Timestamp on update
}
```

## 🌐 API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Check server status |
| POST | `/people/create` | Create single person |
| POST | `/people/create-many` | Create multiple people |
| GET | `/people` | Get all people |
| GET | `/people/:id` | Find person by ID |
| GET | `/people/find-by-name/:name` | Find by name |
| GET | `/people/find-by-food/:food` | Find by favorite food |
| GET | `/people/search/burritos/list` | Chain query example |
| PUT | `/people/:id/add-food/:food` | Add food to favorites |
| PUT | `/people/update-age/:name/:age` | Update age by name |
| DELETE | `/people/:id` | Delete person by ID |
| DELETE | `/people/delete-by-name/:name` | Delete by name |

## 💡 Example Usage

### Creating a Person via API

```bash
curl -X POST http://localhost:5000/api/people/create \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "age": 30,
    "favoriteFoods": ["pizza", "pasta"]
  }'
```

### Creating Multiple People

```bash
curl -X POST http://localhost:5000/api/people/create-many \
  -H "Content-Type: application/json" \
  -d '{
    "people": [
      {"name": "Alice", "age": 28, "favoriteFoods": ["sushi"]},
      {"name": "Bob", "age": 35, "favoriteFoods": ["burger"]}
    ]
  }'
```

### Finding by Name

```bash
curl http://localhost:5000/api/people/find-by-name/John
```

## 📖 Code Documentation

All code files are extensively commented, including:

- **server.js**: Server setup, MongoDB connection, routes configuration
- **Person.js**: Schema definition, field types, validators
- **personRoutes.js**: All CRUD operations with detailed explanations
- **App.js**: React component with state management and API calls
- **App.css**: Responsive styling with animations

Each function includes:
- Purpose and usage explanation
- Parameter descriptions
- Expected return values
- Error handling approach

## 🔧 Important Notes

### Mongoose Schema Type Declaration
```javascript
// Correct: Explicitly declare array element type
favoriteFoods: [String]  // Array of strings

// Avoid: No type specified defaults to Mixed
favoriteFoods: []        // Avoid - becomes Mixed type
```

When using Mixed types, call `document.markModified('fieldName')` before saving.

### Using { new: true } in Updates
```javascript
// Without { new: true } - returns original document
const person = await Person.findOneAndUpdate(query, update);

// With { new: true } - returns updated document (CORRECT)
const person = await Person.findOneAndUpdate(query, update, { new: true });
```

## 🛠️ Troubleshooting

### MongoDB Connection Error
- Verify MONGO_URI in .env file is correct
- Check MongoDB Atlas IP whitelist (allow 0.0.0.0/0 for development)
- Ensure database user credentials are correct

### CORS Errors
- Backend CORS is enabled for all origins
- Ensure proxy setting in client/package.json points to backend

### Port Already in Use
- Backend: Change PORT in .env (default 5000)
- Frontend: Kill process on port 3000 or use different port

## 📦 Dependencies

**Backend:**
- express: Web server framework
- mongoose: MongoDB ODM
- mongodb: Database driver
- cors: Cross-Origin Resource Sharing
- dotenv: Environment variables

**Frontend:**
- react: UI library
- axios: HTTP client
- react-scripts: Build tools

## 🎓 Learning Outcomes

After completing this project, you will understand:

- ✓ How to connect to MongoDB Atlas with Mongoose
- ✓ Creating schemas and models
- ✓ CRUD operations (Create, Read, Update, Delete)
- ✓ Query methods: find(), findOne(), findById()
- ✓ Update patterns: find-edit-save and findOneAndUpdate()
- ✓ Deletion methods: findByIdAndRemove(), remove()
- ✓ Query chaining with sort(), limit(), select(), exec()
- ✓ Building a REST API with Express
- ✓ Connecting a React frontend to a backend API
- ✓ State management with React hooks
- ✓ Making HTTP requests with Axios

## 📝 License

This project is provided as an educational resource.

## 🤝 Support

For MongoDB documentation: https://docs.mongodb.com/
For Mongoose documentation: https://mongoosejs.com/
For Express documentation: https://expressjs.com/

---

**Happy coding! 🎉**
#   C h e c k p o i n t - M o n g o o s e - N o d e J S - V S - M o n g o D B  
 