# 🚀 Quick Start Guide

Get the MongoDB & Mongoose CRUD Manager running in 5 minutes!

## Step 1: Setup MongoDB Atlas (2 minutes)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up or login
3. Create a new project
4. Create a free M0 cluster
5. Create a database user (e.g., username: admin, password: your_secure_password)
6. Click "Connect" and choose "Connect your application"
7. Copy the connection string that looks like:
   ```
   mongodb+srv://admin:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

## Step 2: Configure Environment (1 minute)

1. Open `.env.example`
2. Replace `MONGO_URI` with your connection string
3. Replace `username:password` with your actual MongoDB credentials
4. Save as `.env` file (important!)

Example `.env` file:
```
MONGO_URI="mongodb+srv://admin:MyPassword123@cluster0.abc123.mongodb.net/mongoose_db?retryWrites=true&w=majority"
PORT=5000
```

## Step 3: Install Dependencies (1 minute)

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

## Step 4: Run the Application (1 minute)

**Open Terminal 1:**
```bash
npm start
```
✓ Backend runs on http://localhost:5000

**Open Terminal 2:**
```bash
npm run client
```
✓ Frontend opens on http://localhost:3000

Done! 🎉

## First Steps in the Application

### 1. Load Sample Data
- Click the "Create Many" button under CREATE OPERATIONS
- Copy the data from `SAMPLE_DATA.json`
- Paste it in the textarea
- Click "Create Many"

### 2. Explore the Data
- Click "Refresh All People" to see the loaded data
- See all 10 people displayed in the grid

### 3. Try Each Operation
- **Create**: Add a new person
- **Search**: Find by name, food, or ID
- **Update**: Change age or add favorite foods
- **Delete**: Remove people

### 4. Read the Code
- Open `server/models/Person.js` - Understand the schema
- Open `server/routes/personRoutes.js` - See all operations commented
- Open `client/src/App.js` - View React component with API calls

## Common Issues & Fixes

### ❌ "MONGO_URI not found"
→ Make sure you renamed `.env.example` to `.env` and added your URI

### ❌ "Connection refused" 
→ Check that MongoDB Atlas whitelist includes your IP (use 0.0.0.0/0 for development)

### ❌ "Port 5000 already in use"
→ Change PORT in .env to 5001 or 5002

### ❌ "Cannot GET /api/people"
→ Make sure backend is running on Terminal 1 with `npm start`

## Project Structure at a Glance

```
Root (Backend)
├── server/
│   ├── models/Person.js          ← Database schema
│   ├── routes/personRoutes.js     ← All API operations
│   └── server.js                  ← Express server
└── package.json

client/ (Frontend)
├── src/
│   ├── App.js                     ← React UI
│   └── App.css                    ← Styling
└── package.json
```

## API Endpoints Quick Reference

```
CREATE:
  POST /api/people/create              - Single person
  POST /api/people/create-many         - Multiple people

READ:
  GET  /api/people                     - All people
  GET  /api/people/:id                 - By ID
  GET  /api/people/find-by-name/:name  - By name
  GET  /api/people/find-by-food/:food  - By food

UPDATE:
  PUT  /api/people/:id/add-food/:food  - Add food
  PUT  /api/people/update-age/:name/:age - Update age

DELETE:
  DELETE /api/people/:id               - By ID
  DELETE /api/people/delete-by-name/:name - By name
```

## Next Steps

1. ✅ Read the full README.md for detailed documentation
2. ✅ Explore the commented code in personRoutes.js
3. ✅ Try modifying the Person schema
4. ✅ Add new API endpoints
5. ✅ Customize the React UI

## Need Help?

- **Mongoose Docs**: https://mongoosejs.com/
- **MongoDB Atlas**: https://www.mongodb.com/cloud/atlas
- **Express Docs**: https://expressjs.com/
- **React Docs**: https://react.dev/

---

**You're all set! Enjoy exploring MongoDB & Mongoose! 🎊**
