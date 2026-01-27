async function userLogout(req, res) {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: false,     
      sameSite: "lax",
    });

    res.json({
      success: true,
      error: false,
      message: "Logged out successfully",
      data: [],
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: true,
      message: err.message || "Logout failed",
    });
  }
}

module.exports = userLogout;
