import jwt from "jsonwebtoken";

export const authUser = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "User belum login" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // pastikan role USER
    if (decoded.role !== "USER") {
      return res.status(403).json({ message: "Akses khusus user" });
    }

    req.user = decoded; // {id, role}
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token user tidak valid" });
  }
};
