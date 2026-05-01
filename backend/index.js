const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const User = require("./models/User");

const app = express();

// middleware
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
mongoose.connect("mongodb+srv://divyanshidubey2431941_db_user:RADHE_2121@cluster0.cbqw6p2.mongodb.net/team-task-manager")
.then(() => console.log("Database connected ✅"))
.catch((err) => console.log("Mongo Error:", err));

// Home route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// Signup API
app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const user = new User({ name, email, password });
    await user.save();

    res.send("User saved successfully ✅");
  } catch (err) {
    res.send(err.message);
  }
});

// Server start
app.listen(8000, () => {
  console.log("Server started on port 8000");
});