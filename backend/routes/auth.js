const express = require('express');
const router = express.Router();
const userSignIn = require('../controller/signin');
const userSignUp = require('../controller/signup');
const userDetails = require('../controller/userDetails');
const authToken = require('../middleware/authToken');
const userLogout = require("../controller/userLogout");
const updateUser = require("../controller/updateUser");
const changeRole = require("../controller/changeRole");

// Authentication routes
router.post('/login', userSignIn);
router.post('/signup', userSignUp);
router.get('/user-details', authToken, userDetails);
router.get("/logout", userLogout);

// User management routes (admin only)
router.put("/update-user", authToken, updateUser);
router.put("/change-role", authToken, changeRole);

module.exports = router;
