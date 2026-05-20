const jsonwebtoken = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  const token = req.headers.authorization;

  if (!token) {
    return res.send("No token provided");
  }

  const decoded = jsonwebtoken.verify(token, "secretkey123");
  req.userId = decoded.id;
  next();
}

module.exports = authMiddleware;
