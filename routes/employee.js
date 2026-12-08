const express = require("express");
const EmployeeModel = require("../models/EmployeeModel")
const mongoose = require('mongoose')
const authMiddleware = require("../middleware/auth")



const routes = express.Router();


// Get all employees
routes.get("/employees", authMiddleware, async (req, res) => {


    try {
        const employees = await EmployeeModel.find({
            user: req.user.id
        });
        res.status(200).send(employees)
    } catch (err) {
        res.status(500).send({ message: err.message || "Some error occurred while retrieving employees." })
    }
});

// Add employee
routes.post("/employees", authMiddleware, async (req, res) => {

    try {
        const employee = new EmployeeModel({
            ...req.body,
            user: req.user.id
        });
        const savedEmployee = await employee.save()
        res.status(201).send(savedEmployee)
    } catch (err) {
        res.status(400).send({ message: err.message || "Some error occurred while creating the employee." })
    }

});

// get one employee
routes.get("/employees/:eid", authMiddleware, async (req, res) => {
    const eid = req.params.eid;

    try {
        if (!mongoose.Types.ObjectId.isValid(eid)) {
            return res.status(400).send({ message: "Invalid employee ID" })
        }
        const employee = await EmployeeModel.findOne({
            _id: eid,
            user: req.user.id
        });
        if (!employee) {
            return res.status(404).send({ message: "Employee not found" })
        }
        res.status(200).send(employee)
    } catch (err) {
        res.status(500).send({ message: err.message || "Some error occurred while finding employee" })
    }

});

// update one employee
routes.put("/employees/:eid", authMiddleware, async (req, res) => {
    const eid = req.params.eid
    try {
        if (!mongoose.Types.ObjectId.isValid(eid)) {
            return res.status(400).send({ message: "Invalid Employee ID" })
        }

        const employee = await EmployeeModel.findOneAndUpdate(
            {
                _id: eid,
                user: req.user.id
            },
            req.body,
            { new: true }
        );

        // const employee = await EmployeeModel.findByIdAndUpdate(eid, req.body, { new: true })
        if (!employee) {
            return res.status(404).send({ message: "Employee not found" })
        }
        res.status(200).send(employee)
    } catch (err) {
        res.status(400).send({ message: err.message || "Some error occurred while updating the employee." })
    }
});


routes.delete("/employees", authMiddleware, async (req, res) => {
    const eid = req.query.eid;
    try {
        if (!mongoose.Types.ObjectId.isValid(eid)) {
            return res.status(400).send({ message: "Invalid employee ID" });
        }

        const employee = await EmployeeModel.findOneAndDelete({
            _id: eid,
            user: req.user.id
        })
        if (!employee) {
            return res.status(404).send({ message: "Employee not found" })
        }
        res.status(204).send()
    } catch (err) {
        res.status(500).send({ message: err.message || "Some error occurred while deleting the employee." })
    }
});




module.exports = routes;