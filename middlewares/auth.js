const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  const { authorization } = req.headers;
  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res
      .status(401)
      .send({ message: "Authorization header is missing or malformed" });
  }
};

const token = authorization.replace("Bearer ", "");

const payload = jwt.verify(token, process.env.JWT_SECRET);
