# 📖 Complete Setup Guide

## System Requirements

- **Node.js**: v14.0.0 or higher
- **npm**: v6.0.0 or higher (comes with Node.js)
- **MongoDB Atlas Account**: Free account at https://www.mongodb.com/cloud/atlas
- **Internet Connection**: Required for MongoDB Atlas

## Step-by-Step Setup Instructions

### Part 1: Download and Extract the Project

1. Download `mongoose-react-app.zip`
2. Extract the zip file to your desired location:
   - **Windows**: Right-click → Extract All
   - **Mac/Linux**: Double-click or use `unzip mongoose-react-app.zip`
3. Open the extracted folder in your terminal/command prompt

```bash
# Navigate to project folder
cd mongoose-react-app
```

### Part 2: Create MongoDB Atlas Database

#### 2.1 Create Account
1. Visit https://www.mongodb.com/cloud/atlas
2. Click "Sign Up" → Create your account
3. Verify your email

#### 2.2 Create Organization and Project
1. Create an organization (e.g., "MyProjects")
2. Create a project (e.g., "Mongoose App")

#### 2.3 Create Cluster
1. Click "Create a Deployment"
2. Choose **FREE (M0)** tier
3. Select your preferred cloud provider (AWS, Google Cloud, or Azure)
4. Select your region (choose closest to you)
5. Give it a name (e.g., "cluster0")
6. Click "Create Deployment"
7. Wait 1-3 minutes for cluster to be created

#### 2.4 Create Database User
1. Go to "Database Access" → "Add New Database User"
2. Choose "Password" as the authentication method
3. **Username**: `admin`
4. **Password**: Create a strong password (save it!)
5. Click "Add User"

#### 2.5 Setup Network Access
1. Go to "Network Access"
2. Click "Add IP Address"
3. For development, click "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"

#### 2.6 Get Connection String
1. Go back to your cluster
2. Click "Connect"
3. Choose "Connect your application"
4. Select "Node.js" and version
5. Copy the connection string
6. It looks like: `mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

### Part 3: Configure Environment Variables

1. In the project root folder, find `.env.example`
2. Create a new file named `.env` (copy of .env.example)
3. Open `.env` in a text editor
4. Replace the values:

**Before:**
```
MONGO_URI="mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/mongoose_db?retryWrites=true&w=majority"
PORT=5000
```

**After (Example):**
```
MONGO_URI="mongodb+srv://admin:MySecurePassword123@cluster0.abc123def.mongodb.net/mongoose_db?retryWrites=true&w=majority"
PORT=5000
```

**Important:**
- Replace `admin` with your MongoDB username
- Replace `MySecurePassword123` with your MongoDB password
- Replace `abc123def` with your actual cluster ID
- Keep the quotes
- No spaces around the `=` sign

### Part 4: Install Node Dependencies

#### 4.1 Install Backend Dependencies
```bash
npm install
```

Wait for all packages to install (may take 2-5 minutes)

#### 4.2 Install Frontend Dependencies
```bash
cd client
npm install
cd ..
```

### Part 5: Start the Application

You need **TWO terminal windows** open at the same time:

#### Terminal Window 1 - Backend Server
```bash
npm start
```

You should see:
```
╔════════════════════════════════════════════════╗
║     Mongoose MongoDB Express Server            ║
║              Running on PORT 5000              ║
╚════════════════════════════════════════════════╝

✓ MongoDB connection established successfully!
```

#### Terminal Window 2 - Frontend Application
```bash
npm run client
```

The browser will automatically open to `http://localhost:3000`

### Part 6: Test the Connection

1. In the browser (React app), you should see the MongoDB & Mongoose CRUD Manager
2. Try loading sample data:
   - Open `SAMPLE_DATA.json`
   - Copy all the JSON
   - Paste it in the "Create Multiple People" section
   - Click "Create Many"
3. Click "Refresh All People"
4. You should see 10 people displayed!

## Platform-Specific Instructions

### Windows Users

**Install Node.js:**
1. Download from https://nodejs.org/
2. Run the installer
3. Click "Next" through all prompts
4. Restart your computer

**Open Command Prompt:**
1. Press `Win + R`
2. Type `cmd`
3. Press Enter

**Navigate to folder:**
```cmd
cd C:\Users\YourName\Downloads\mongoose-react-app
```

### Mac Users

**Install Node.js:**
1. Download from https://nodejs.org/
2. Run the installer (.pkg file)
3. Follow installation prompts

**Open Terminal:**
1. Press `Cmd + Space`
2. Type `terminal`
3. Press Enter

**Navigate to folder:**
```bash
cd ~/Downloads/mongoose-react-app
```

### Linux Users

**Install Node.js:**
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install nodejs npm

# Fedora
sudo dnf install nodejs npm
```

**Navigate to folder:**
```bash
cd ~/Downloads/mongoose-react-app
```

## Troubleshooting

### Problem: "npm: command not found"
**Solution:** Node.js is not installed
- Install from https://nodejs.org/
- Restart terminal/command prompt
- Verify: `node --version`

### Problem: "MONGO_URI not found in .env file"
**Solution:**
- Check that `.env` file exists in root folder
- It should NOT be named `.env.example`
- Make sure all values are filled in correctly
- No quotes needed around the values in .env

### Problem: "MongoDB connection error"
**Solution:**
- Verify connection string is correct in `.env`
- Check MongoDB username/password
- Verify IP whitelist in MongoDB Atlas (should be 0.0.0.0/0)
- Check that cluster is running (M0 free tier has no auto-pause)

### Problem: "Port 5000 already in use"
**Solution:** Another app is using port 5000
```bash
# Change port in .env
PORT=5001
```
Then restart the backend server

### Problem: "Cannot GET /api/people"
**Solution:** Backend server is not running
- Make sure Terminal 1 shows "Running on PORT 5000"
- Check that MongoDB connection says "established successfully"

### Problem: Browser shows blank white page
**Solution:** Frontend failed to start
- Check Terminal 2 output for errors
- Kill the process: `Ctrl + C`
- Try again: `npm run client`

### Problem: Styles are not loading (unstyled page)
**Solution:** Clear browser cache
- Press `Ctrl + Shift + Delete` (Windows) or `Cmd + Shift + Delete` (Mac)
- Clear "All time"
- Refresh page

## API Testing with cURL

Once the backend is running, test endpoints:

```bash
# Test server health
curl http://localhost:5000/api/health

# Get all people
curl http://localhost:5000/api/people

# Create a person
curl -X POST http://localhost:5000/api/people/create \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","age":25,"favoriteFoods":["pizza"]}'
```

## File Structure After Setup

```
mongoose-react-app/
├── .env                          ← YOUR config (auto-created)
├── .env.example                  ← Template (don't edit)
├── .gitignore
├── package.json                  ← Backend dependencies
├── README.md                     ← Full documentation
├── QUICKSTART.md                 ← Quick guide
├── SAMPLE_DATA.json              ← Example data
├── server/                       ← Backend code
│   ├── models/
│   │   └── Person.js
│   ├── routes/
│   │   └── personRoutes.js
│   └── server.js
├── client/                       ← Frontend code
│   ├── package.json              ← Frontend dependencies
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js
│       ├── App.css
│       ├── index.js
│       └── index.css
└── node_modules/                 ← Don't edit (auto-created)
```

## Next Steps

1. ✅ Explore the React UI - try all CRUD operations
2. ✅ Read the code comments in `personRoutes.js`
3. ✅ Modify the Person schema to add more fields
4. ✅ Create new API endpoints
5. ✅ Customize the React component
6. ✅ Deploy to production (Heroku, Vercel, etc.)

## Getting Help

- **Mongoose Documentation**: https://mongoosejs.com/docs/
- **MongoDB Atlas Help**: https://docs.mongodb.com/atlas/
- **Express.js Guide**: https://expressjs.com/
- **React Documentation**: https://react.dev/

---

**Happy coding! 🚀**

If you need more help, check README.md for detailed API documentation and code explanations.
