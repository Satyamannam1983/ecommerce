const jwt = require("jsonwebtoken");

async function authToken(req, res, next) {
  try {
    
    const token =
      req.cookies?.token ||
      req.headers.authorization?.split(" ")[1];

    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication token missing",
      });
    }

    
    const decoded = jwt.verify(
      token,
      process.env.TOKEN_SECRET_KEY
    );

    
    req.user = decoded;

    
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
}

module.exports = authToken;
