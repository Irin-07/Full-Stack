const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const studentroutes = require('./routes/studentroutes');
const requestroutes = require('./routes/requestroutes');
const donorRoutes = require('./routes/donorRoutes');
const app = express();
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/school', {
  useNewUrlParser: true,
  useUnifiedTopology: true, 
}).then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));
app.use(cors());
app.use('/api/students', studentroutes);
app.use('/api/requests', requestroutes);
app.use('/api/donors', donorRoutes);
module.exports = app;