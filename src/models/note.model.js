const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  title: String,
  description: String,
},{
  timeseries: true
});

const noteModel = mongoose.model("note", noteSchema);

module.exports = noteModel;

/* 

CRUD Operations
Create - POST 
Read - GET
Update - PUT / PATCH , 
Delete - DELETE

*/
