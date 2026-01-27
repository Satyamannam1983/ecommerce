const { mockUserModel } = require("../config/db")

async function userDetails(req, res) {
  try {
    console.log("User details called for user ID:", req.user?.userId);
    
    const user = await mockUserModel.findById(req.user.userId);
    console.log("Found user:", user ? user.email : "Not found");
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Remove password from response
    const { password, ...userWithoutPassword } = user;

    console.log("Returning user data:", { ...userWithoutPassword });

    res.json({
      success: true,
      data: userWithoutPassword,
    });
  } catch (error) {
    console.error("User details error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
}

module.exports = userDetails;
