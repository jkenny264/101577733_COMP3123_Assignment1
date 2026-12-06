const express = require("express");
const EmployeeModel = require("../models/EmployeeModel")
const mongoose = require('mongoose')
const authMiddleware = require("../middleware/auth")



const routes = express.Router();


routes.get("/employees", async (req, res) => {

    console.log("Connection state:", mongoose.connection.readyState);
    console.log("URI exists:", !!process.env.MONGODB_URI);
    console.log("Database:", mongoose.connection.name);
    console.log("Collection:", EmployeeModel.collection.name);
    console.log("Valid prefix:", CONNECTION_URL.startsWith("mongodb+srv://"));

    try {
        const employees = await EmployeeModel.find()
        res.status(200).send(employees)
    } catch (err) {
        res.status(500).send({ message: err.message || "Some error occurred while retrieving employees." })
    }
});


routes.post("/employees", async (req, res) => {

    try {
        const employee = new EmployeeModel(req.body)
        const savedEmployee = await employee.save()
        res.status(201).send(savedEmployee)
    } catch (err) {
        res.status(400).send({ message: err.message || "Some error occurred while creating the employee." })
    }
 
});


routes.get("/employees/:eid", async (req, res) => {
    const eid = req.params.eid;

    try {
        if(!mongoose.Types.ObjectId.isValid(eid)) {
            return res.status(400).send({ message: "Invalid employee ID" })
        }
        const employee = await EmployeeModel.findById(eid)
        if (!employee) {
            return res.status(404).send({ message: "Employee not found" })
        }
        res.status(200).send(employee)
    } catch (err) {
        res.status(500).send({ message: err.message || "Some error occurred while finding employee" })
    }


    res.status(200).json();
});


routes.put("/employees/:eid", async (req, res) => {
    const eid = req.params.eid
    try {
        if(!mongoose.Types.ObjectId.isValid(eid)) {
            return res.status(400).send({ message: "Invalid Employee ID" })
        }

        const employee = await EmployeeModel.findByIdAndUpdate(eid, req.body, { new: true })
        if (!employee) {
            return res.status(404).send({ message: "Employee not found" })
        }
        res.status(200).send(employee)
    } catch (err) {
        res.status(400).send({ message: err.message || "Some error occurred while updating the employee." })
    }
});


routes.delete("/employees", async (req, res) => {
    const eid = req.query.eid;  
    try {
        if (!mongoose.Types.ObjectId.isValid(eid)) {
            return res.status(400).send({ message: "Invalid employee ID" });
        }

        const employee = await EmployeeModel.findByIdAndDelete(eid)
        if (!employee) {
            return res.status(404).send({ message: "Employee not found" })
        }
        res.status(204).send({ message: "Employee deleted successfully" })
    } catch (err) {
        res.status(500).send({ message: err.message || "Some error occurred while deleting the employee." })
    }
});




module.exports = routes;