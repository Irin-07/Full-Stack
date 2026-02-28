const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  place: String,
  address: String,
  email: String,
  bloodgroup: String,
});

module.exports = mongoose.model('Student', studentSchema);