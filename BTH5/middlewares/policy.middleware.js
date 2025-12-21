export const authorizePolicy = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized: User not identified" });
    }

    const userRole = req.user.role;

    console.log(`Checking Role: User has '${userRole}', Required one of [${allowedRoles}]`);

    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({ message: "Forbidden - Policy denied" });
    }

    next();
  };
};