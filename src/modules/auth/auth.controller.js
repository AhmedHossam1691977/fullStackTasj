import jwt from "jsonwebtoken";
import { User } from "../../../db/models/user.js";
import { AppError } from "../../utils/appError.js";

const protectedRoutes = async (req, res, next) => {
  try {
    const { token } = req.headers;
    if (!token) return res.status(401).json({ success: false, message: "Please login first" });

    const decoded = jwt.verify(token, "task");


    const user = await User.findByPk(decoded.id); 
    if (!user) return next(new AppError("The User not found", 401));


    if (user.passwordChangedAt) {
      const time = parseInt(user.passwordChangedAt.getTime() / 1000);
      if (time > decoded.iat) {
        return next(new AppError("Token is expired, please log in again", 400));
      }
    }

    req.user = user;
    next();
  } catch (err) {
    return next(new AppError(err.message, 401));
  }
};


const allowedTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role))
      return next(new AppError("You are not allowed to perform this action on this resource", 403));
    next();
  };
};

export { protectedRoutes, allowedTo };
