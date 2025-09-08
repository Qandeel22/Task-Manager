const fs = require('fs');
const path = require('path');

const envContent = `# Database Configuration
# Choose one of the following options:

# Option 1: Local MongoDB (Recommended for development)
MONGO_URI=mongodb://localhost:27017/taskmanager

# Option 2: MongoDB Atlas (if you have access)
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskmanager?retryWrites=true&w=majority

# Server Configuration
PORT=5000

# Client URL for CORS
CLIENT_URL=http://localhost:5173

# JWT Secret
JWT_SECRET=your_jwt_secret_key_here_change_in_production

# Environment
NODE_ENV=development
`;

const envPath = path.join(__dirname, '.env');

try {
    // Check if .env already exists
    if (fs.existsSync(envPath)) {
        console.log('⚠️  .env file already exists!');
        console.log('📁 Current .env location:', envPath);
        console.log('🔍 Please check your current .env file for the correct MongoDB URI');
        console.log('');
        console.log('💡 If you want to use local MongoDB, update your .env file with:');
        console.log('   MONGO_URI=mongodb://localhost:27017/taskmanager');
        console.log('');
        console.log('💡 If you want to use MongoDB Atlas, make sure:');
        console.log('   1. Your IP is whitelisted in Atlas');
        console.log('   2. Your credentials are correct');
        console.log('   3. The cluster is running');
    } else {
        fs.writeFileSync(envPath, envContent);
        console.log('✅ .env file created successfully!');
        console.log('📁 Location:', envPath);
        console.log('');
        console.log('🔧 Please edit the .env file and choose your MongoDB configuration');
        console.log('🚀 Then run: npm run dev');
    }
} catch (error) {
    console.error('❌ Error creating .env file:', error.message);
    console.log('');
    console.log('📝 Please manually create a .env file with the following content:');
    console.log(envContent);
}

