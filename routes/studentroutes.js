const express = require('express');
const router = express.Router();
const {
  createStudent,
  getStudents,
  updateStudent,
  deleteStudent,
} = require('../controller/studentcontroller');

router.post('/add', createStudent);       // Add
router.get('/g', getStudents);          // Get all
router.put('/u/:id', updateStudent);    // Update
router.delete('/d/:id', deleteStudent); // Delete

module.exports = router;
