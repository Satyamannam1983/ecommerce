const mongoose = require('mongoose');

async function connectDB() {
    console.log('MONGODB_URI:', process.env.MONGODB_URI);
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mern-app');
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
}

module.exports = connectDB;
