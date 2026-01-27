const express=require('express')

const router=express.Router()


const userSignUpController=require("../controller/userSignUp")
const userSignInController = require("../controller/userSignIn");
const authToken = require('../middleware/authToken');
const userLogout = require('../controller/userLogout');
const allUsers = require('../controller/allUsers');

router.post("/signup",userSignUpController)
router.post("/signin",userSignIn)
router.get("userdetais",authToken,userDetailsController)
router.get("/userLogout",userLogout)
router.get("/allUsers",authToken,allUsers)

module.exports=router