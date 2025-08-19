const { log, error } = require("console");
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
app.use(express.urlencoded());
app.use(express.json()); // this is the parser and it convert data
// app.use(express.static(path.join(__dirname, "public")));
app.get("/", async (req, res) => {
  
  res.sendFile("<h1>Server Started<h1>");
});

app.get("/home", async (req, res) => {
  const newUser = await userModels.find({ _id: "68a464c654fddbfd499f7198" });
  console.log(newUser);
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/newUser", async (req, res) => {
  console.log(req.body);
  // res.send("server is running");

  const newUser = await userModels.create({ ...req.body });
  if (newUser) {
    console.log("new user created", newUser);
    res.send("user created");
  } else {
    console.log("user not created");
    res.send("user not created");
  }
});

async function dbconnections() {
  try {
    await mongoose
      .connect("mongodb://localhost:27017/my-database")
      .then(() => {
        console.log("database is connected sucessfully");
      })
      .catch((err) => {
        console.log("databse connection eror");
      });
  } catch (error) {
    console.log("database connection error");
  }
}

function userSchema() {
  const userSchema = mongoose.Schema({
    first_name: { type: String },
    id: { type: Number },
    last_name: { type: String },
  });

  return mongoose.model("userModels", userSchema);
}

var userModels = userSchema();

app.listen(8000, (err) => {
  if (err) {
    console.log("found err in running the server", err);
    process.exit();
  }
  dbconnections();

  console.log("your db is connected at port 8000");
});

mongoose.connection.close();

("1 import");

("2 converting");

("3 middilwere");

("3 router");

("4 litener");
