
const express = require('express');

const router = express.Router();

const {
    getStudents,
    getStudentById,
    addStudent,
    updateStudent,
    deleteStudent
} = require('../controller/studentcontroller');

// GET all students
router.get('/', getStudents);

// GET student by ID
router.get('/:id', getStudentById);

// POST new student
router.post('/', addStudent);

// PUT update student
router.put('/:id', updateStudent);

// DELETE student
router.delete('/:id', deleteStudent);

module.exports = router;
