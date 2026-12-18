const Student = require("../models/Student");

// Create a student
const createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ status: "success", data: { student } });
  } catch (err) {
    res.status(400).json({ status: "fail", message: err.message });
  }
};

// Get all students
const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json({
      status: "success",
      results: students.length,
      data: { students },
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

// Get a single student by ID
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res
        .status(404)
        .json({ status: "fail", message: "Student not found" });
    }
    res.status(200).json({ status: "success", data: { student } });
  } catch (err) {
    res.status(400).json({ status: "fail", message: "Invalid student ID" });
  }
};

// Update a student by ID
const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!student) {
      return res
        .status(404)
        .json({ status: "fail", message: "Student not found" });
    }

    res.status(200).json({ status: "success", data: { student } });
  } catch (err) {
    res.status(400).json({ status: "fail", message: err.message });
  }
};

// Delete a student by ID
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res
        .status(404)
        .json({ status: "fail", message: "Student not found" });
    }
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ status: "fail", message: "Invalid student ID" });
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
