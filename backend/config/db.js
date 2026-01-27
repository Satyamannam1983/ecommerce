const mongoose = require('mongoose');

// In-memory user storage for testing
const users = [];

async function connectDB() {
    console.log('Using in-memory database for testing');
    console.log('MongoDB connection skipped - using mock data');
    
    // Create mock users for testing
    const bcrypt = require('bcrypt');
    const testPassword = await bcrypt.hash('test123', 10);
    const adminPassword = await bcrypt.hash('admin123', 10);
    
    users.push({
        _id: '507f1f77bcf86cd799439011',
        name: 'Test User',
        email: 'satya@gmail.com',
        password: testPassword,
        role: 'GENERAL',
        createdAt: new Date(),
        updatedAt: new Date()
    });
    
    users.push({
        _id: '507f1f77bcf86cd799439012',
        name: 'Admin User',
        email: 'admin@gmail.com',
        password: adminPassword,
        role: 'ADMIN',
        createdAt: new Date(),
        updatedAt: new Date()
    });
    
    console.log('Mock users created:');
    console.log('- satya@gmail.com (password: test123, role: GENERAL)');
    console.log('- admin@gmail.com (password: admin123, role: ADMIN)');
}

// Mock user model functions
const mockUserModel = {
    findOne: async (query) => {
        return users.find(user => user.email === query.email);
    },
    create: async (userData) => {
        const newUser = {
            _id: Math.random().toString(36).substring(7),
            ...userData,
            createdAt: new Date(),
            updatedAt: new Date()
        };
        users.push(newUser);
        return newUser;
    },
    findById: async (id) => {
        return users.find(user => user._id === id);
    },
    // Add method to get all users for admin panel
    find: async (query) => {
        if (query && query.role) {
            return users.filter(user => user.role === query.role);
        }
        return users;
    }
};

// Make users accessible globally for role changes
global.mockUsers = users;

module.exports = { connectDB, mockUserModel };
