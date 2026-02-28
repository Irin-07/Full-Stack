const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  requiredGroup: String,
  location: String,
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Request", requestSchema);