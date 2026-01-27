const userModel = require("../models/userModel")
const bcrypt = require("bcryptjs")

const signupController = async (req, res) => {
  try {
    const { email, password, name } = req.body

  
    if (!email) throw new Error("Please provide email")
    if (!password) throw new Error("Please provide password")
    if (!name) throw new Error("Please provide name")

    
    const existingUser = await userModel.findOne({ email })
    if (existingUser) {
      throw new Error("User already exists")
    }

    
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    if (!hashedPassword) {
      throw new Error("Password hashing failed")
    }

  
    const payload = {
      ...req.body,
      role:"GENERAL",
      password: hashedPassword
    }

  
    const newUser = new userModel(payload)
    const saveUser = await newUser.save()

    res.status(201).json({
      message: "User created successfully",
      success: true,
      error: false
    })

  } catch (err) {
    res.status(400).json({
      message: err.message,
      success: false,
      error: true
    })
  }
}

module.exports = signupController
