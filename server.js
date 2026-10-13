const express = require("express");
const userRoutes = require("./routes/user");
const employeeRoutes = require("./routes/employee");

const SERVER_PORT = 3000;

const app = express();


app.use(express.json());


app.use(express.urlencoded({ extended: true }));


// test
app.get("/", (req, res) => {
  res.send("hello home");
});


app.use("/api/v1/user", userRoutes);

app.use("/api/v1/emp", employeeRoutes);



app.listen(SERVER_PORT, () => {
    console.log(`Server is running on port http://localhost:${SERVER_PORT}/`);
});