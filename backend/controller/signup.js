const userModel = require("../models/userModel")
const bcrypt = require("bcryptjs")

const signupController = async (req, res) => {
  try {
    const { email, password, name } = req.body

    console.log("req.body",req.body)
    if (!email) {
      throw new Error("Please provide email")
    }
    if (!password) {
      throw new Error("Please provide password")
    }
    if (!name) {
      throw new Error("Please provide name")
    }


    const existingUser = await userModel.findOne({ email })
    if (existingUser) {
      throw new Error("User already exists")
    }


    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)
    
    if(!hashedPassword){
        throw new Error("something is wrong")
    }

    const payload={
        ...req.body,
        password:hashedPassword
    }

    const user = new userModel({
      name,
      email,
      password: hashedPassword
    })

    await user.save()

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
