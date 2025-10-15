// console.log("JWT_SECRET =", process.env.JWT_SECRET);
// console.log("RAZORPAY_KEY_ID =", process.env.RAZORPAY_KEY_ID);
// console.log("MONGO_URI =", process.env.MONGO_URI);

// import dotenv from "dotenv";
// dotenv.config();  // MUST be first


// import express from "express";
// // import dotenv from "dotenv";
// import { connectDb } from "./database/db.js";
// import Razorpay from "razorpay";
// import cors from "cors";

// // dotenv.config();

// // export const instance = new Razorpay({
// //   key_id: process.env.Razorpay_Key,
// //   key_secret: process.env.Razorpay_Secret,
// // });

// export const instance = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET,
// });


// const app = express();

// // using middlewares
// app.use(express.json());
// app.use(cors());

// const port = process.env.PORT;

// app.get("/", (req, res) => {
//   res.send("Server is working");
// });

// app.use("/uploads", express.static("uploads"));

// // importing routes
// import userRoutes from "./routes/user.js";
// import courseRoutes from "./routes/course.js";
// import adminRoutes from "./routes/admin.js";

// // using routes
// app.use("/api", userRoutes);
// app.use("/api", courseRoutes);
// app.use("/api", adminRoutes);

// app.listen(port, () => {
//   console.log(`Server is running on http://localhost:${port}`);
//   connectDb();
// });


import dotenv from "dotenv";
dotenv.config();  // MUST be first

import express from "express";
import { connectDb } from "./database/db.js";
import Razorpay from "razorpay";
import cors from "cors";

// DEBUG: check environment variables
console.log("JWT_SECRET =", process.env.JWT_SECRET);
console.log("RAZORPAY_KEY_ID =", process.env.RAZORPAY_KEY_ID);
console.log("MONGO_URI =", process.env.MONGO_URI);

// Initialize Razorpay
export const instance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

const app = express();
app.use(express.json());
app.use(cors());

const port = process.env.PORT;

app.get("/", (req, res) => {
  res.send("Server is working");
});

app.use("/uploads", express.static("uploads"));

// Import and use routes
import userRoutes from "./routes/user.js";
import courseRoutes from "./routes/course.js";
import adminRoutes from "./routes/admin.js";

app.use("/api", userRoutes);
app.use("/api", courseRoutes);
app.use("/api", adminRoutes);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  connectDb();
});
