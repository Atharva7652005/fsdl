

const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const app = express();
app.use(cors());
app.use(express.json());

// Serve static files (index.html, script.js, style.css)
app.use(express.static(__dirname));

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/studentDB");

// Schema
const Student = mongoose.model("Student", {
    name: String,
    roll: String,
    branch: String
});


// Home route (optional, static middleware already serves index.html)
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// CREATE
app.post("/add", async (req, res) => {
    await new Student(req.body).save();
    res.send("Added");
});

// READ
app.get("/all", async (req, res) => {
    res.json(await Student.find());
});

// UPDATE
app.put("/update/:id", async (req, res) => {
    await Student.findByIdAndUpdate(req.params.id, req.body);
    res.send("Updated");
});

// DELETE
app.delete("/delete/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});

app.listen(5000, () => console.log("Server running"));