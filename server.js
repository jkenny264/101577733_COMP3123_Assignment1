const express = require("express");
const userRoutes = require("./routes/user");
const employeeRoutes = require("./routes/employee");
const mongoose = require('mongoose')

const dotenv = require("dotenv");
dotenv.config();

const app = express();

const SERVER_PORT = 3000;
const CONNECTION_URL = process.env.MONGODB_URI || "mongodb+srv://johnkenny264_db_user:BmSdUo7lVrt9QiLJ@cluster0.gqkmmtp.mongodb.net/comp3123_assignment01"





app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect(CONNECTION_URL)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err))


// test
app.get("/", (req, res) => {
  res.send("<h1>COMP3123 Assignment 1</h1> \n<h2>John Kenny 101577733</h2>");
});


app.use("/api/v1/user", userRoutes);

app.use("/api/v1/emp", employeeRoutes);



app.listen(SERVER_PORT, () => {
    console.log(`Server is running on port http://localhost:${SERVER_PORT}/`);
});