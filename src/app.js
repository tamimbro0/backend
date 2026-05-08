const express = require('express');
const noteModel = require("./models/note.model");

const app = express();
app.use(express.json());

// POST Note Create 
app.post("/notes", async (req, res) => {
  try {
    const { title, description } = req.body;
    
    const newNote = await noteModel.create({
      title: title,
      description: description,
    });
    
    res.status(201).json({
      success: true,
      message: "Note created successfully",
      data: newNote
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create note",
      error: error.message
    });
  }
});

// get all notes
app.get("/notes", async (req, res) => {
  try {
    const notes = await noteModel.find();
    res.status(200).json({
      success: true,
      data: notes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch notes",
      error: error.message
    });
  }
});

module.exports = app;