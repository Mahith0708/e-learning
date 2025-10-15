// import jwt from "jsonwebtoken";
// import { User } from "../models/User.js";

// export const isAuth = async (req, res, next) => {
//   try {
//     const token = req.headers.token;

//     if (!token)
//       return res.status(403).json({
//         message: "Please Login",
//       });

//     const decodedData = jwt.verify(token, process.env.JWT_SECRET);


//     req.user = await User.findById(decodedData._id);

//     next();
//   } catch (error) {
//     res.status(500).json({
//       message: "Login First",
//     });
//   }
// };

// export const isAdmin = (req, res, next) => {
//   try {
//     if (req.user.role !== "admin")
//       return res.status(403).json({
//         message: "You are not admin",
//       });

//     next();
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// };

import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import dotenv from "dotenv";

dotenv.config(); // ADD THIS LINE - CRITICAL!

export const isAuth = async (req, res, next) => {
  try {
    const token = req.headers.token;

    if (!token) {
      return res.status(403).json({
        message: "Please Login",
      });
    }

    // DEBUG: Check if JWT_SECRET is available
    if (!process.env.JWT_SECRET) {
      console.error("❌ JWT_SECRET is missing in isAuth middleware");
      return res.status(500).json({
        message: "Server configuration error - JWT secret missing",
      });
    }

    const decodedData = jwt.verify(token, process.env.JWT_SECRET);
    
    req.user = await User.findById(decodedData._id);

    next();
  } catch (error) {
    console.error("Auth error:", error.message);
    
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        message: "Invalid token",
      });
    }
    
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Token expired",
      });
    }

    res.status(500).json({
      message: "Authentication failed",
    });
  }
};

export const isAdmin = (req, res, next) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "You are not admin",
      });
    }

    next();
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
