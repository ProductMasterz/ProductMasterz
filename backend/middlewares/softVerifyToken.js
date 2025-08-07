const jwt = require("jsonwebtoken");

function softVerifyToken(req, res, next) {
  const authToken = req.headers.authorization;
  if (authToken) {
    const token = authToken.split(" ")[1];
    try {
      const decodedPayload = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decodedPayload;
    } catch (err) {
      // Invalid token, but we don't want to block the request
    }
  }
  next();
}

module.exports = {
  softVerifyToken,
};
