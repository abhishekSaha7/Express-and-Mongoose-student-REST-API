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
    const { isDeleted, deletedAt, ...updates } = req.body;
    const student = await Student.findByIdAndUpdate(req.params.id, updates, {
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
// const deleteStudent = async (req, res) => {
//   try {
//     const student = await Student.findByIdAndDelete(req.params.id);
//     if (!student) {
//       return res
//         .status(404)
//         .json({ status: "fail", message: "Student not found" });
//     }
//     res.status(204).send();
//   } catch (err) {
//     res.status(400).json({ status: "fail", message: "Invalid student ID" });
//   }
// };

// Soft delete by ID

const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findOneAndUpdate(
      {
        _id: req.params.id,
        isDeleted: false,
      },

      { isDeleted: true, deletedAt: new Date() },
      { new: true },
    );
    if (!student) {
      return res.status(404).json({
        status: "fail",
        message: "No student found with this id",
      });
    }
    res.status(200).json({
      status: "success",
      message: "Student soft-deleted successfully!",
      data: { student },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};
// Student by name
const getStudentsByname = async (req, res) => {
  try {
    const rawName = (req.query.name || req.params.name || "").trim();
    if (!rawName) {
      return res.status(404).json({
        status: "fail",
        message: "No students with that name",
      });
    }

    const escapeName = rawName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const students = await Student.find({
      name: { $regex: escapeName, $options: "i" },
    });
    res.status(200).json({
      status: "success",
      message: "Student found",
      results: (await students).length,
      data: { students },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

// Student by isActive status:

const getStudentsByisActiveStatus = async (req, res) => {
  try {
    const rawActive = req.query.isActive;
    if (rawActive !== "true" && rawActive !== "false") {
      return res.status(400).json({
        status: "fail",
        message: "Status must be true or false",
      });
    }
    const isActive = rawActive === "true";
    const students = await Student.find({ isActive });
    res.status(200).json({
      status: "success",
      results: students.length,
      data: { students },
    });
  } catch (err) {
    res.status(500).json({
      status: "fail",
      message: err.message,
    });
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  getStudentsByname,
  getStudentsByisActiveStatus,
};
