# Task Manager Backend

## Setup Instructions

### 1. Environment Variables
Create a `.env` file in the backend directory with the following variables:

```env
# Database Configuration
MONGO_URI=mongodb://localhost:27017/taskmanager

# Server Configuration
PORT=5000

# Client URL for CORS
CLIENT_URL=http://localhost:5173

# JWT Secret
JWT_SECRET=your_jwt_secret_key_here_change_in_production

# Environment
NODE_ENV=development
```

### 2. MongoDB Setup
Make sure MongoDB is running on your system:

**Windows:**
- Install MongoDB from [mongodb.com](https://www.mongodb.com/try/download/community)
- Start MongoDB service: `net start MongoDB`

**macOS:**
- Install with Homebrew: `brew install mongodb-community`
- Start MongoDB: `brew services start mongodb-community`

**Linux:**
- Install with package manager
- Start MongoDB: `sudo systemctl start mongod`

### 3. Install Dependencies
```bash
npm install
```

### 4. Run the Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## Default Configuration
If no `.env` file is found, the app will use these defaults:
- **Database**: `mongodb://localhost:27017/taskmanager`
- **Port**: `5000`
- **Client URL**: `http://localhost:5173`

## Troubleshooting

### Database Connection Issues
1. Make sure MongoDB is running
2. Check if the port 27017 is available
3. Verify your MONGO_URI format
4. Check the console for detailed error messages

### Port Issues
1. Make sure port 5000 is available
2. Change the PORT in your .env file if needed

## API Endpoints
- `/api/auth` - Authentication routes
- `/api/users` - User management routes
- `/api/tasks` - Task management routes
- `/api/reports` - Reporting routes

