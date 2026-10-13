const express = require("express");

const routes = express.Router();


routes.get("/employees", (req, res) => {
    res.status(200).send("hello employees");
});


routes.post("/employees", (req, res) => {
    res.status(201);
});


routes.get("/employees/:eid", (req, res) => {
    const eid = req.params.eid;

    res.status(200).json();
});


routes.put("/employees/:eid", (req, res) => {
    const eid = req.params.eid;

    res.status(200).json();
});


routes.delete("/employees", (req, res) => {
    const eid = req.params.eid;

    res.status(200).json();
});




module.exports = routes;