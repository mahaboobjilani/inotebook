
const jwt = require("jsonwebtoken");

// JWT secret (⚠️ use .env in production)
const JWT_SECRET = "myjwtsecret";


// ✅ Middleware to verify JWT
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Expect "Bearer <token>"

  if (!token) return res.sendStatus(401);

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403); // invalid token
    req.user = user;
    next();
  });
}
module.exports=authenticateToken;
