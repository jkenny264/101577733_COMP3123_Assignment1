const express = require("express");

const routes = express.Router();




routes.post("/signup", (req, res) => {
    res.status(201);
});


routes.post("/login", (req, res) => {
    res.status(200);
});








module.exports = routes;