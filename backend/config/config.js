// Configuration file for environment variables
const config = {
    // Database
    mongoURI: process.env.MONGO_URI || "mongodb://localhost:27017/taskmanager",
    
    // Server
    port: process.env.PORT || 5000,
    
    // Client
    clientURL: process.env.CLIENT_URL || "http://localhost:5173",
    
    // JWT
    jwtSecret: process.env.JWT_SECRET || "your_jwt_secret_key_here_change_in_production",
    
    // Environment
    nodeEnv: process.env.NODE_ENV || "development"
};

module.exports = config;

