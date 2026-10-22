const express = require("express");
const UserModel = require("../models/UserModel")
const jwt = require("jsonwebtoken");


const routes = express.Router();



routes.post("/signup", async (req, res) => {
    try {
        const user = new UserModel(req.body)
        const savedUser = await user.save()
        res.status(201).send(savedUser)
    } catch (err) {
        res.status(400).send({ message: err.message || "Some error occurred while creating the employee." })
    }
     


});


routes.post("/login", async (req, res) => {
    const email = req.body.email;
    const password = req.body.password;

    try {
        const email = req.body.email;
        const password = req.body.password;
        
        const user = await UserModel.findOne({ email }).select("+password")
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" })
        }
        
        // check password
        const isPasswordValid = user.password === password
        if (!isPasswordValid) {
            return res.status(400).json({ message: "Invalid email or password" })
        }
        
        
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN || "1h",
        })

        res.status(200).json({ token })
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Server error" })
    }
});



module.exports = routes;