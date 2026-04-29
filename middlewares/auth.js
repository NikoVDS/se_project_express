const token = authorization.replace("Bearer ", "");

payload = jwt.verify(token, process.env.JWT_SECRET);
