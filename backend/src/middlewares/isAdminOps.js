export const isAdminOps = (req, res, next) => {
  if (!["ADMIN_OPS", "SUPER_ADMIN"].includes(req.user.role)) {
    return res.status(403).json({ message: "Akses Admin Ops" });
  }
  next();
};

export const isSuperAdmin = (req, res, next) => {
  if (req.user.role !== "SUPER_ADMIN") {
    return res.status(403).json({ message: "Akses Super Admin" });
  }
  next();
};
