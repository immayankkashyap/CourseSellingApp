const express = require("express");
const mongoose = require("mongoose");
require('dotenv').config();

// Connecting databases
const { UserModel, AdminModel, CourseModel } = require("./db");

// user admin course routes
const { userRouter } = require("./routes/user");
const { adminRouter } = require("./routes/admin");
const { courseRouter } = require("./routes/courses");

const app = express();
app.use(express.json());

//
app.use("/api/v1/user", userRouter);
app.use("/api/v1/admin", adminRouter);
app.use("/api/v1/course", courseRouter);

async function main() {
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URI);
    console.log("connected to the database");
  } catch (e) {
    console.log("failed to connect", e);
  }
  app.listen(3000, () => {
    console.log("Server is listening on port 3000");
  });
}

main()