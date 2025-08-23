const express = require("express");
const mongoose = require("mongoose");

// Connecting databases
const { UserModel, AdminModel, CourseModel } = require("./db");

// user admin course routes
const { userRoute } = require("./routes/user");
const { adminRoute } = require("./routes/admin");
const { courseRoute } = require("./routes/courses");

const app = express();
app.use(express.json());

//
app.use("/api/v1/user", userRoute);
app.use("/api/v1/admin", adminRoute);
app.use("/api/v1/course", courseRoute);

async function main() {
  try {
    const connection = await mongoose.connect( 
      "mongodb+srv://admin:K8xlMrbLD6mYXnt2@cluster0.h4j9y7g.mongodb.net/CourseSellingApp"
    );
    console.log("connected to the database");
  } catch (e) {
    console.log("failed to connect", e);
  }
  app.listen(3000, () => {
    console.log("Server is listening on port 3000");
  });
}

main()