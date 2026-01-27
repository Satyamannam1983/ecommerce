const { mockUserModel } = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function userSignIn(req, res) {
  try {
    const { email, password } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Please provide email",
      });
    }

    if (!password) {
      return res.status(400).json({
        success: false,
        message: "Please provide password",
      });
    }

    const user = await mockUserModel.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User does not exist",
      });
    }

    // ✅ CORRECT bcrypt comparison
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(400).json({
        success: false,
        message: "Invalid password",
      });
    }

    // ✅ Generate token
    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
      },
      process.env.TOKEN_SECRET_KEY,
      { expiresIn: "8h" }
    );

    res.cookie("token", token, {
  httpOnly: true,
  secure: false,        // true ONLY in production (HTTPS)
  sameSite: "lax",      // important for localhost
  maxAge: 8 * 60 * 60 * 1000 // 8 hours
});


  

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        email: user.email,
      },
    });

  } catch (err) {
    console.error("Signin error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
}

module.exports = userSignIn;
