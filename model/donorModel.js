const mongoose = require('mongoose');
const donorSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  bloodgroup: String,
  phone: String,
  email: String,
  address: String,
  place: String,
  lastDonated: String,
  available: String,
});
module.exports = mongoose.model('Donor', donorSchema);